import { AuthenticatedRequest } from "../types/request.types";

export function hasAuthenticatedUser(
    req: AuthenticatedRequest
): req is AuthenticatedRequest & {
    user: {
        id: string;
        email: string;
    };
} {
    return req.user !== undefined;
}