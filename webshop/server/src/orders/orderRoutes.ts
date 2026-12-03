import { Router } from "express";
import {
  createOrderController,
  getOrdersController,
} from "./orderController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

export const orderRouter = Router();

orderRouter.post("/", createOrderController);
orderRouter.get("/", requireAdmin, getOrdersController);
