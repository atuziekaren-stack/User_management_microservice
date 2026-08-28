import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from '../utils/validation';
import { authInterface } from '../interfaces/auth.interface';

export class AuthController implements authInterface {
  register = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { error, value } = registerSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      const user = await AuthService.register(value);
      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: user,
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  login = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { error, value } = loginSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      const result = await AuthService.login(value);
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  refreshToken = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { error, value } = refreshTokenSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      const tokens = await AuthService.refreshToken(value.refreshToken);
      return res.status(200).json({
        success: true,
        message: 'Tokens refreshed successfully',
        data: tokens,
      });
    } catch (err: any) {
      return res.status(401).json({ success: false, message: err.message });
    }
  }

  logout = async (req: Request, res: Response): Promise<Response> => {
    try {
      const userId = (req as any).user?.id;
      const refreshToken = req.body?.refreshToken;

      if (userId) {
        await AuthService.logout(userId, refreshToken);
      }

      return res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: err.message || 'Internal server error',
      });
    }
  }

  forgotPassword = async (req: Request, res: Response): Promise<Response> =>   {
    try {
      const { error, value } = forgotPasswordSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      await AuthService.forgotPassword(value.email);

      // Generic response to prevent user enumeration
      return res.status(200).json({
        success: true,
        message: 'If an account with that email exists, a password reset token has been sent.',
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: err.message || 'Internal server error',
      });
    }
  }

  resetPassword = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { error, value } = resetPasswordSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      await AuthService.resetPassword(value.token, value.newPassword);
      return res.status(200).json({
        success: true,
        message: 'Password reset successfully',
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Internal server error',
      });
    }
  }

  changePassword = async (req: Request, res: Response): Promise<Response> => {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }

      const { error, value } = changePasswordSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      await AuthService.changePassword(userId, value);
      return res.status(200).json({
        success: true,
        message: 'Password changed successfully',
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }
}