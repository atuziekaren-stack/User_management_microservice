import { Request, Response } from 'express';
export interface UpdateUserDTO {
    firstName?: string;
    lastName?: string;
}
export interface UserResponse {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface userInterface {
    getProfile(req: Request, res: Response): Promise<Response>;
    updateProfile(req: Request, res: Response): Promise<Response>;
    deleteAccount(req: Request, res: Response): Promise<Response>;
    getAllUsers(req: Request, res: Response): Promise<Response>;
}
//# sourceMappingURL=user.interface.d.ts.map