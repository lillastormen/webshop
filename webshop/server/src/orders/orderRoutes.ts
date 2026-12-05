import { Router } from "express";
import {
  createOrderController,
  getOrdersController,
  updateOrderStatusController,
} from "./orderController.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const orderRouter = Router();

orderRouter.post("/", createOrderController);
orderRouter.get("/", requireAuth, getOrdersController);
orderRouter.patch("/:id/status", requireAuth, updateOrderStatusController);
