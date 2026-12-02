import jwt from "jsonwebtoken";
import type { CookieOptions } from "express";
import type { AuthUser } from "./authService.js";

export const AUTH_COOKIE = "token";
export const TOKEN_LIFETIME_MS = 8 * 60 * 60 * 1000;

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: "lax",
};

function getSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing in server/.env");
  }

  return secret;
}

export function createToken(user: AuthUser) {
  return jwt.sign({ sub: String(user.id), email: user.email }, getSecret(), {
    expiresIn: "8h",
  });
}

export function verifyToken(token: string): AuthUser | null {
  try {
    const payload = jwt.verify(token, getSecret());

    if (typeof payload === "string") {
      return null;
    }

    return { id: Number(payload.sub), email: String(payload.email) };
  } catch {
    return null;
  }
}
