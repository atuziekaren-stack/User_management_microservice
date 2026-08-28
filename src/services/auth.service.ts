import { generateSixDigitToken } from '../helpers/token.helper';
import { sendPasswordResetEmail } from '../helpers/email.helper';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma';
import {
  RegisterDTO,
  LoginDTO,
  JWTPayload,
  AuthTokens,
  ChangePasswordDTO,
} from '../interfaces/auth.interface';

export class AuthService {
  private static generateTokens(payload: JWTPayload): AuthTokens {
    const accessToken = jwt.sign(
      payload,
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret',
      { expiresIn: '7d' }
    );

    return { accessToken, refreshToken };
  }

  static async register(data: RegisterDTO) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
      },
    });

    const { password, ...userWithoutSecrets } = user;
    return userWithoutSecrets;
  }

  static async login(data: LoginDTO) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const payload: JWTPayload = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const tokens = this.generateTokens(payload);

    // Save refresh token into the Token relational table
    await prisma.token.create({
      data: {
        userId: user.id,
        token: tokens.refreshToken,
        type: 'REFRESH',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    const { password, ...userWithoutSecrets } = user;
    return { user: userWithoutSecrets, tokens };
  }

  static async refreshToken(token: string) {
    // 1. Check if token exists in Token table and is not revoked
    const storedToken = await prisma.token.findUnique({
      where: { token },
    });

    if (!storedToken || storedToken.type !== 'REFRESH' || storedToken.revoked) {
      throw new Error('Invalid or expired refresh token');
    }

    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret'
      ) as JWTPayload;

      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Revoke old refresh token
      await prisma.token.update({
        where: { token },
        data: { revoked: true },
      });

      // Issue new token pair
      const payload: JWTPayload = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
      };

      const newTokens = this.generateTokens(payload);

      // Save new refresh token in DB
      await prisma.token.create({
        data: {
          userId: user.id,
          token: newTokens.refreshToken,
          type: 'REFRESH',
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });

      return newTokens;
    } catch (err) {
      throw new Error('Invalid or expired refresh token');
    }
  }

  static async logout(userId: string, refreshToken?: string) {
    if (refreshToken) {
      // Invalidate the specific active token session
      await prisma.token.updateMany({
        where: { userId, token: refreshToken },
        data: { revoked: true },
      });
    } else {
      // Revoke all tokens for the user
      await prisma.token.updateMany({
        where: { userId, type: 'REFRESH' },
        data: { revoked: true },
      });
    }
    return true;
  }

  static async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Return early for security so attackers cannot discover valid emails
      return;
    }

    // Generate 6-digit alphanumeric token
    const resetToken = generateSixDigitToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour validity

    // Store reset token in the database
    await prisma.token.create({
      data: {
        userId: user.id,
        token: resetToken,
        type: 'RESET',
        expiresAt,
      },
    });

    // Send email with user's full name, token, and expiration notice
    const fullName = `${user.firstName} ${user.lastName}`;
    await sendPasswordResetEmail(user.email, fullName, resetToken);
  }

  static async changePassword(userId: string, data: ChangePasswordDTO) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(data.currentPassword, user.password);
    if (!isMatch) throw new Error('Current password is incorrect');

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }

  static async resetPassword(token: string, newPassword: string) {
    // Check if 6-digit token exists in DB and is active
    const storedToken = await prisma.token.findUnique({ where: { token } });
    
    if (
      !storedToken ||
      storedToken.type !== 'RESET' ||
      storedToken.revoked ||
      (storedToken.expiresAt && storedToken.expiresAt < new Date())
    ) {
      throw new Error('Invalid or expired reset token');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password on the user associated with storedToken.userId
    await prisma.user.update({
      where: { id: storedToken.userId },
      data: { password: hashedPassword },
    });

    // Mark reset token as used/revoked
    await prisma.token.update({
      where: { token },
      data: { revoked: true },
    });

    return true;
  }
}