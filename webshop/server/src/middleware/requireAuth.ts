import type { Request, Response, NextFunction } from "express";
import { AUTH_COOKIE, verifyToken } from "../auth/token.js";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[AUTH_COOKIE];
  const user = typeof token === "string" ? verifyToken(token) : null;

  if (!user) {
    res.status(401).json({ error: "Not logged in" });
    return;
  }

  res.locals.user = user;

  next();
}
