import { Router } from "express";
import {
  loginController,
  logoutController,
  checkIfLoggedInController,
} from "./authController.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const authRouter = Router();

authRouter.post("/login", loginController);
authRouter.post("/logout", logoutController);
authRouter.get("/checkLoggedIn", requireAuth, checkIfLoggedInController);
