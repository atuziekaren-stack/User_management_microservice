import { Request, Response } from 'express';
import { authInterface } from '../interfaces/auth.interface';
export declare class AuthController implements authInterface {
    register: (req: Request, res: Response) => Promise<Response>;
    login: (req: Request, res: Response) => Promise<Response>;
    refreshToken: (req: Request, res: Response) => Promise<Response>;
    logout: (req: Request, res: Response) => Promise<Response>;
    forgotPassword: (req: Request, res: Response) => Promise<Response>;
    resetPassword: (req: Request, res: Response) => Promise<Response>;
    changePassword: (req: Request, res: Response) => Promise<Response>;
}
//# sourceMappingURL=auth.controller.d.ts.map