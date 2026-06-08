import { Response, NextFunction } from "express";

import jwt from "jsonwebtoken";
import { AuthenticatedRequest } from "../types/request.types";
import { JwtPayload } from "../types/auth.types";

export const authenticate = (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as JwtPayload;

        req.user = {
            id: payload.userId,
            email: payload.email,
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

}