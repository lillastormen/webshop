import { Router } from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
} from "./categoryController.js";
import { validateId } from "../middleware/validateId.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

export const categoryRouter = Router();

categoryRouter.get("/:id", validateId, getCategoryByIdController);
categoryRouter.get("/", getCategoriesController);
categoryRouter.post("/", requireAdmin, createCategoryController);
categoryRouter.patch(
  "/:id",
  requireAdmin,
  validateId,
  updateCategoryController,
);
categoryRouter.delete(
  "/:id",
  requireAdmin,
  validateId,
  deleteCategoryController,
);
