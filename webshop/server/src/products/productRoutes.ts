import { Router } from "express";
import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getProductsController,
  updateProductController,
} from "./productController.js";
import { validateId } from "../middleware/validateId.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

export const productRouter = Router();

productRouter.get("/:id", validateId, getProductByIdController);
productRouter.get("/", getProductsController);
productRouter.post("/", requireAdmin, createProductController);
productRouter.patch("/:id", requireAdmin, validateId, updateProductController);
productRouter.delete("/:id", requireAdmin, validateId, deleteProductController);
