import { RegisterDTO, LoginDTO, AuthTokens, ChangePasswordDTO } from '../interfaces/auth.interface';
export declare class AuthService {
    private static generateTokens;
    static register(data: RegisterDTO): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    static login(data: LoginDTO): Promise<{
        user: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
        };
        tokens: AuthTokens;
    }>;
    static refreshToken(token: string): Promise<AuthTokens>;
    static logout(userId: string, refreshToken?: string): Promise<boolean>;
    static forgotPassword(email: string): Promise<void>;
    static changePassword(userId: string, data: ChangePasswordDTO): Promise<void>;
    static resetPassword(token: string, newPassword: string): Promise<boolean>;
}
//# sourceMappingURL=auth.service.d.ts.map