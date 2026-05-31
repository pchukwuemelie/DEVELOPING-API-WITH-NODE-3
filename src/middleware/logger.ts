import {
    Request,
    Response,
    NextFunction,
} from "express";

interface LogEntry {
    method: string;
    url: string;
    ip: string;
    timestamp: string;
}

export const logger = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const log: LogEntry = {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip || "unknown",
        timestamp: new Date().toISOString(),
    }
    console.log(log);
    next();
}