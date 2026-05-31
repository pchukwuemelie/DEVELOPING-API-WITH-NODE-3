import{
    Request,
    Response,
    NextFunction,
} from "express";

type validator<T> = (
    body: T
) => string[];

export const validateBody = <T>(
    validator: validator<T>
) => {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const errors = validator(req.body);

        if (errors.length > 0) {
            return res.status(400).json({
                errors
            });
        }
        next();
    };
};