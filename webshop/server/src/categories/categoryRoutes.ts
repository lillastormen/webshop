import { Router } from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
} from "./categoryController.js";
import { validateId } from "../middleware/validateId.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const categoryRouter = Router();

categoryRouter.get("/:id", validateId, getCategoryByIdController);
categoryRouter.get("/", getCategoriesController);
categoryRouter.post("/", requireAuth, createCategoryController);
categoryRouter.patch("/:id", requireAuth, validateId, updateCategoryController);
categoryRouter.delete(
  "/:id",
  requireAuth,
  validateId,
  deleteCategoryController,
);
