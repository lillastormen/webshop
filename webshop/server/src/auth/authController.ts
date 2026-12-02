import type { Request, Response } from "express";
import { verifyCredentials, type AuthUser } from "./authService.js";
import {
  AUTH_COOKIE,
  TOKEN_LIFETIME_MS,
  cookieOptions,
  createToken,
} from "./token.js";
import { error } from "node:console";

export async function loginController(req: Request, res: Response) {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const user = await verifyCredentials(email, password);

    if (!user) {
      res.status(401).json({ error: "Invalid login credentials" });
    }

    res.cookie(AUTH_COOKIE, createToken(), {
      ...cookieOptions,
      maxAge: TOKEN_LIFETIME_MS,
    });

    res.json({ user });
  } catch (error) {
    console.error(error);

    res.status(500).json({ error: "Something went wrong" });
  }
}

export async function logoutController(req: Request, res: Response) {
  res.clearCookie(AUTH_COOKIE, cookieOptions);
  res.status(204).end();
}

export function checkIfLoggedInController(_req: Request, res: Response) {
  res.json({ user: res.locals.user as AuthUser });
}
