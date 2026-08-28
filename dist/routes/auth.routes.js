"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const authController = new auth_controller_1.AuthController();
const router = (0, express_1.Router)();
/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - confirmPassword
 *               - firstName
 *               - lastName
 *             properties:
 *               email:
 *                 type: string
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 example: SecureP@ss123
 *               confirmPassword:
 *                 type: string
 *                 example: SecureP@ss123
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *     responses:
 *       201:
 *         description: User successfully created
 *       400:
 *         description: Validation error or passwords do not match
 */
router.post('/register', authController.register);
/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Login and obtain JWT token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 example: SecureP@ss123
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', authController.login);
/**
 * @openapi
 * /api/auth/refresh-token:
 *   post:
 *     summary: Issue a new access token using a valid refresh token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsIn...
 *     responses:
 *       200:
 *         description: Access token refreshed successfully
 *       401:
 *         description: Invalid or expired refresh token
 */
router.post('/refresh-token', authController.refreshToken);
/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     summary: Invalidate current session / refresh tokens
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIsIn...
 *     responses:
 *       200:
 *         description: Successfully logged out
 *       401:
 *         description: Unauthorized
 */
router.post('/logout', auth_middleware_1.authenticateJWT, authController.logout);
/**
 * @openapi
 * /api/auth/forgot-password:
 *   post:
 *     summary: Initiate password reset process
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: john.doe@example.com
 *     responses:
 *       200:
 *         description: Generic success response (prevents account enumeration)
 *       400:
 *         description: Validation error
 */
router.post('/forgot-password', authController.forgotPassword);
/**
 * @openapi
 * /api/auth/reset-password:
 *   post:
 *     summary: Complete password reset using provided token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - newPassword
 *               - confirmPassword
 *             properties:
 *               token:
 *                 type: string
 *                 example: A9X2K7
 *               newPassword:
 *                 type: string
 *                 example: NewSecureP@ss123
 *               confirmPassword:
 *                 type: string
 *                 example: NewSecureP@ss123
 *     responses:
 *       200:
 *         description: Password reset successful
 *       400:
 *         description: Passwords do not match or invalid/expired token
 */
router.post('/reset-password', authController.resetPassword);
/**
 * @openapi
 * /api/auth/change-password:
 *   post:
 *     summary: Change current user password
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *               - confirmPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *                 example: SecureP@ss123
 *               newPassword:
 *                 type: string
 *                 example: NewSecureP@ss123
 *               confirmPassword:
 *                 type: string
 *                 example: NewSecureP@ss123
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       400:
 *         description: Validation error or incorrect current password
 *       401:
 *         description: Unauthorized
 */
router.post('/change-password', auth_middleware_1.authenticateJWT, authController.changePassword);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map