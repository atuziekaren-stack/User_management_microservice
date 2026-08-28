"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const token_helper_1 = require("../helpers/token.helper");
const email_helper_1 = require("../helpers/email.helper");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = __importDefault(require("../config/prisma"));
class AuthService {
    static generateTokens(payload) {
        const accessToken = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '15m' });
        const refreshToken = jsonwebtoken_1.default.sign(payload, process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret', { expiresIn: '7d' });
        return { accessToken, refreshToken };
    }
    static async register(data) {
        const existingUser = await prisma_1.default.user.findUnique({
            where: { email: data.email },
        });
        if (existingUser) {
            throw new Error('Email is already registered');
        }
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        const user = await prisma_1.default.user.create({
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
    static async login(data) {
        const user = await prisma_1.default.user.findUnique({
            where: { email: data.email },
        });
        if (!user) {
            throw new Error('Invalid email or password');
        }
        const isPasswordValid = await bcryptjs_1.default.compare(data.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }
        const payload = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
        };
        const tokens = this.generateTokens(payload);
        // Save refresh token into the Token relational table
        await prisma_1.default.token.create({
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
    static async refreshToken(token) {
        // 1. Check if token exists in Token table and is not revoked
        const storedToken = await prisma_1.default.token.findUnique({
            where: { token },
        });
        if (!storedToken || storedToken.type !== 'REFRESH' || storedToken.revoked) {
            throw new Error('Invalid or expired refresh token');
        }
        try {
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret');
            const user = await prisma_1.default.user.findUnique({
                where: { id: decoded.id },
            });
            if (!user) {
                throw new Error('User not found');
            }
            // Revoke old refresh token
            await prisma_1.default.token.update({
                where: { token },
                data: { revoked: true },
            });
            // Issue new token pair
            const payload = {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
            };
            const newTokens = this.generateTokens(payload);
            // Save new refresh token in DB
            await prisma_1.default.token.create({
                data: {
                    userId: user.id,
                    token: newTokens.refreshToken,
                    type: 'REFRESH',
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                },
            });
            return newTokens;
        }
        catch (err) {
            throw new Error('Invalid or expired refresh token');
        }
    }
    static async logout(userId, refreshToken) {
        if (refreshToken) {
            // Invalidate the specific active token session
            await prisma_1.default.token.updateMany({
                where: { userId, token: refreshToken },
                data: { revoked: true },
            });
        }
        else {
            // Revoke all tokens for the user
            await prisma_1.default.token.updateMany({
                where: { userId, type: 'REFRESH' },
                data: { revoked: true },
            });
        }
        return true;
    }
    static async forgotPassword(email) {
        const user = await prisma_1.default.user.findUnique({ where: { email } });
        if (!user) {
            // Return early for security so attackers cannot discover valid emails
            return;
        }
        // Generate 6-digit alphanumeric token
        const resetToken = (0, token_helper_1.generateSixDigitToken)();
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour validity
        // Store reset token in the database
        await prisma_1.default.token.create({
            data: {
                userId: user.id,
                token: resetToken,
                type: 'RESET',
                expiresAt,
            },
        });
        // Send email with user's full name, token, and expiration notice
        const fullName = `${user.firstName} ${user.lastName}`;
        await (0, email_helper_1.sendPasswordResetEmail)(user.email, fullName, resetToken);
    }
    static async changePassword(userId, data) {
        const user = await prisma_1.default.user.findUnique({ where: { id: userId } });
        if (!user)
            throw new Error('User not found');
        const isMatch = await bcryptjs_1.default.compare(data.currentPassword, user.password);
        if (!isMatch)
            throw new Error('Current password is incorrect');
        const hashedPassword = await bcryptjs_1.default.hash(data.newPassword, 10);
        await prisma_1.default.user.update({
            where: { id: userId },
            data: { password: hashedPassword },
        });
    }
    static async resetPassword(token, newPassword) {
        // Check if 6-digit token exists in DB and is active
        const storedToken = await prisma_1.default.token.findUnique({ where: { token } });
        if (!storedToken ||
            storedToken.type !== 'RESET' ||
            storedToken.revoked ||
            (storedToken.expiresAt && storedToken.expiresAt < new Date())) {
            throw new Error('Invalid or expired reset token');
        }
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, 10);
        // Update password on the user associated with storedToken.userId
        await prisma_1.default.user.update({
            where: { id: storedToken.userId },
            data: { password: hashedPassword },
        });
        // Mark reset token as used/revoked
        await prisma_1.default.token.update({
            where: { token },
            data: { revoked: true },
        });
        return true;
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map