import { IAuthTokenResult } from "src/security-access/auth/interface/auth-token-result.interface";
import { IUseToken } from "src/security-access/auth/interface/user-token.interface";

export const useToken = (token: string): IUseToken | string => {
    try {
        const decode = null; // jwt.decode(token) as IAuthTokenResult
    } catch (error) {
        return 'Toekn invalido';
    }
}