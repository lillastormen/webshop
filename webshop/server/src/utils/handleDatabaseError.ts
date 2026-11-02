import { type Response } from 'express';

export function handleDatabaseError(
    error: unknown,
    res: Response,
    errorCode: string,
    statusCode: number,
    message: string
): boolean {
    if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === errorCode
    ) {
        res.status(statusCode).json({
            error: message
        });
    }
    
    return false;
}