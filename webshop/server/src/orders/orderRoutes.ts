import { Router } from "express";
import {
  createOrderController,
  getOrdersController,
  updateOrderStatusController,
} from "./orderController.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

export const orderRouter = Router();

orderRouter.post("/", createOrderController);
orderRouter.get("/", requireAdmin, getOrdersController);
orderRouter.patch("/:id/status", requireAdmin, updateOrderStatusController);
