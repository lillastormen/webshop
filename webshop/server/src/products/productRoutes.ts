import { Router } from "express";
import { createProductController, getProductsController } from "./productController.js";

export const productRouter = Router();

productRouter.get('/', getProductsController);
productRouter.post('/', createProductController);