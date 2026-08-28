import { Request, Response } from 'express';
export interface JWTPayload {
    id: string;
    firstName: string;
    lastName: string;
}
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
export interface RegisterDTO {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
}
export interface LoginDTO {
    email: string;
    password: string;
}
export interface ForgotPasswordDTO {
    email: string;
}
export interface ResetPasswordDTO {
    token: string;
    newPassword: string;
    confirmPassword: string;
}
export interface ChangePasswordDTO {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}
export interface authInterface {
    register(req: Request, res: Response): Promise<Response>;
    login(req: Request, res: Response): Promise<Response>;
    logout(req: Request, res: Response): Promise<Response>;
    refreshToken(req: Request, res: Response): Promise<Response>;
    forgotPassword(req: Request, res: Response): Promise<Response>;
    resetPassword(req: Request, res: Response): Promise<Response>;
    changePassword(req: Request, res: Response): Promise<Response>;
}
//# sourceMappingURL=auth.interface.d.ts.map