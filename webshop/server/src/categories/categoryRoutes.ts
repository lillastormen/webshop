import { Router } from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
} from "./categoryController.js";
import { validateId } from "../middleware/validateId.js";

export const categoryRouter = Router();

categoryRouter.get("/:id", validateId, getCategoryByIdController);
categoryRouter.get("/", getCategoriesController);
categoryRouter.post("/", createCategoryController);
categoryRouter.patch("/:id", validateId, updateCategoryController);
categoryRouter.delete("/:id", validateId, deleteCategoryController);
