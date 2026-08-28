"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const validation_1 = require("../utils/validation");
class AuthController {
    register = async (req, res) => {
        try {
            const { error, value } = validation_1.registerSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            const user = await auth_service_1.AuthService.register(value);
            return res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: user,
            });
        }
        catch (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
    };
    login = async (req, res) => {
        try {
            const { error, value } = validation_1.loginSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            const result = await auth_service_1.AuthService.login(value);
            return res.status(200).json({
                success: true,
                message: 'Login successful',
                data: result,
            });
        }
        catch (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
    };
    refreshToken = async (req, res) => {
        try {
            const { error, value } = validation_1.refreshTokenSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            const tokens = await auth_service_1.AuthService.refreshToken(value.refreshToken);
            return res.status(200).json({
                success: true,
                message: 'Tokens refreshed successfully',
                data: tokens,
            });
        }
        catch (err) {
            return res.status(401).json({ success: false, message: err.message });
        }
    };
    logout = async (req, res) => {
        try {
            const userId = req.user?.id;
            const refreshToken = req.body?.refreshToken;
            if (userId) {
                await auth_service_1.AuthService.logout(userId, refreshToken);
            }
            return res.status(200).json({
                success: true,
                message: 'Logged out successfully',
            });
        }
        catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message || 'Internal server error',
            });
        }
    };
    forgotPassword = async (req, res) => {
        try {
            const { error, value } = validation_1.forgotPasswordSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            await auth_service_1.AuthService.forgotPassword(value.email);
            // Generic response to prevent user enumeration
            return res.status(200).json({
                success: true,
                message: 'If an account with that email exists, a password reset token has been sent.',
            });
        }
        catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message || 'Internal server error',
            });
        }
    };
    resetPassword = async (req, res) => {
        try {
            const { error, value } = validation_1.resetPasswordSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            await auth_service_1.AuthService.resetPassword(value.token, value.newPassword);
            return res.status(200).json({
                success: true,
                message: 'Password reset successfully',
            });
        }
        catch (err) {
            return res.status(400).json({
                success: false,
                message: err.message || 'Internal server error',
            });
        }
    };
    changePassword = async (req, res) => {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ success: false, message: 'Unauthorized' });
            }
            const { error, value } = validation_1.changePasswordSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            await auth_service_1.AuthService.changePassword(userId, value);
            return res.status(200).json({
                success: true,
                message: 'Password changed successfully',
            });
        }
        catch (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
    };
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map