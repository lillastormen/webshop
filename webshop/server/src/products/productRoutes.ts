import { Router } from "express";
import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getProductsController,
  updateProductController,
} from "./productController.js";
import { validateId } from "../middleware/validateId.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const productRouter = Router();

productRouter.get("/:id", validateId, getProductByIdController);
productRouter.get("/", getProductsController);
productRouter.post("/", requireAuth, createProductController);
productRouter.patch("/:id", requireAuth, validateId, updateProductController);
productRouter.delete("/:id", requireAuth, validateId, deleteProductController);
