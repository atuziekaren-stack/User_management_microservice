"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("../services/user.service");
const validation_1 = require("../utils/validation");
class UserController {
    getProfile = async (req, res) => {
        try {
            const userId = req.user?.id;
            const user = await user_service_1.UserService.getUserById(userId);
            return res.status(200).json({
                success: true,
                message: 'Profile fetched successfully',
                data: user,
            });
        }
        catch (err) {
            return res.status(404).json({ success: false, message: err.message });
        }
    };
    updateProfile = async (req, res) => {
        try {
            const userId = req.user?.id;
            const { error, value } = validation_1.updateUserSchema.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0]?.message || 'Validation error',
                });
            }
            const updatedUser = await user_service_1.UserService.updateUser(userId, value);
            return res.status(200).json({
                success: true,
                message: 'Profile updated successfully',
                data: updatedUser,
            });
        }
        catch (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
    };
    deleteAccount = async (req, res) => {
        try {
            const userId = req.user?.id;
            await user_service_1.UserService.deleteUser(userId);
            return res.status(200).json({
                success: true,
                message: 'Account deleted successfully',
            });
        }
        catch (err) {
            return res.status(400).json({ success: false, message: err.message });
        }
    };
    getAllUsers = async (req, res) => {
        try {
            const users = await user_service_1.UserService.getAllUsers();
            return res.status(200).json({
                success: true,
                message: 'Users retrieved successfully',
                data: users,
            });
        }
        catch (err) {
            return res.status(500).json({ success: false, message: err.message });
        }
    };
}
exports.UserController = UserController;
exports.default = new UserController();
//# sourceMappingURL=user.controller.js.map