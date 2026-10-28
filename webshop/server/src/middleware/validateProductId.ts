import type { Request, Response, NextFunction } from "express";

export function validateProductId(
    req: Request<{ id: string}>,
    res: Response,
    next: NextFunction
) {
    const id = Number(req.params.id);

    if(!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
            error: 'Invalid product ID'
        });
        return;
    }

    next();
}
