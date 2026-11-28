import { Router } from "express";
import {
  createOrderController,
  getOrdersController,
} from "./orderController.js";

export const orderRouter = Router();

orderRouter.post("/", createOrderController);
orderRouter.get("/", getOrdersController);
