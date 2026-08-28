import { Router } from 'express';
// 1. Fixed Default Import (no curly braces)
import UserController from '../controllers/user.controller'; 
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

// Protect all /api/users routes with JWT authentication
router.use(authenticateJWT);

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Retrieve a list of all users
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/', UserController.getAllUsers);

/**
 * @openapi
 * /api/users/profile:
 *   get:
 *     summary: Retrieve current authenticated user profile
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 */
router.get('/profile', UserController.getProfile);

/**
 * @openapi
 * /api/users/profile:
 *   put:
 *     summary: Update user details
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Johnny
 *               lastName:
 *                 type: string
 *                 example: Doe
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.put('/profile', UserController.updateProfile);

/**
 * @openapi
 * /api/users/profile:
 *   delete:
 *     summary: Delete user account
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Account deleted successfully
 *       401:
 *         description: Unauthorized
 */
router.delete('/profile', UserController.deleteAccount);

export default router;