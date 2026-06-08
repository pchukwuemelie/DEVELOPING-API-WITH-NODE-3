import jwt from "jsonwebtoken";
import { JwtPayload }  from "../types/auth.types"

export const generateToken = (
    payload: JwtPayload
): string => {
    return jwt.sign(
        payload,
        process.env.JWT_SECRET!,
        {
            expiresIn:
            process.env.JWT_EXPIRES_IN || "7d",
        }
    );
};