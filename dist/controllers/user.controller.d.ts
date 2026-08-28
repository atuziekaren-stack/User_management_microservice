import { Request, Response } from 'express';
import { userInterface } from '../interfaces/user.interface';
export declare class UserController implements userInterface {
    getProfile: (req: Request, res: Response) => Promise<Response>;
    updateProfile: (req: Request, res: Response) => Promise<Response>;
    deleteAccount: (req: Request, res: Response) => Promise<Response>;
    getAllUsers: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: UserController;
export default _default;
//# sourceMappingURL=user.controller.d.ts.map