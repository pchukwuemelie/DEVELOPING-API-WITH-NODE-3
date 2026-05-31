import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: false,
            message: err.message,
        });
    }

return res.status(500).json({
    status: false,
    message: 'Internal Server Error',
    });
};