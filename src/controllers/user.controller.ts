import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { updateUserSchema } from '../utils/validation';
import { userInterface } from '../interfaces/user.interface';

export class UserController implements userInterface {
  getProfile = async (req: Request, res: Response): Promise<Response> => {
    try {
      const userId = (req as any).user?.id;
      const user = await UserService.getUserById(userId);

      return res.status(200).json({
        success: true,
        message: 'Profile fetched successfully',
        data: user,
      });
    } catch (err: any) {
      return res.status(404).json({ success: false, message: err.message });
    }
  };

  updateProfile = async (req: Request, res: Response): Promise<Response> => {
    try {
      const userId = (req as any).user?.id;
      const { error, value } = updateUserSchema.validate(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: error.details[0]?.message || 'Validation error',
        });
      }

      const updatedUser = await UserService.updateUser(userId, value);
      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedUser,
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  };

  deleteAccount = async (req: Request, res: Response): Promise<Response> => {
    try {
      const userId = (req as any).user?.id;
      await UserService.deleteUser(userId);

      return res.status(200).json({
        success: true,
        message: 'Account deleted successfully',
      });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  };

  getAllUsers = async (req: Request, res: Response): Promise<Response> => {
    try {
      const users = await UserService.getAllUsers();
      return res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: users,
      });
    } catch (err: any) {
      return res.status(500).json({ success: false, message: err.message });
    }
  };
}

export default new UserController();