import { Request, Response } from "express";
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from "./categoryService.js";
import { type CreateCategoryInput, UpdateCategoryInput } from "./types.js";
import { handleDatabaseError } from "../utils/handleDatabaseError.js";

export async function getCategoryByIdController(
    req: Request<{ id: string }>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        const category = await getCategoryById(id);

        if (!category) {
            res.status(404).json({
                error: 'Category not found'
            });
        return;
        }

        res.json(category);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to fetch category'
        });
    }
}

export async function getCategoriesController(
    _req: Request,
    res: Response
) {
    try {
        const categories = await getCategories();
        res.json(categories);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to fetch categories'
        });
    }
}

export async function createCategoryController(
    req: Request<{}, {}, CreateCategoryInput>,
    res: Response
) {
    try {
        const category = await createCategory(req.body);
        res.status(201).json(category);
    } catch (error) {
        console.error(error)
        res.status(500).json({
            error: 'Failed to create category'
        });
    }
}

export async function updateCategoryController(
    req: Request<{ id: string }, {}, UpdateCategoryInput>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        const category = await updateCategory(id, req.body);

        if(!category) {
            res.status(404).json({
                error: 'Category not found'
            });
            return;
        }

        res.json(category);
    } catch (error) {
        if (handleDatabaseError(
                error,
                res,
                '23505',
                409,
                'Category name already exists'
            )
        ) {
            return;
        }
        console.error(error);
        res.status(500).json({
            error: 'Failed to update category'
        });
    }
}

export async function deleteCategoryController(
    req: Request<{ id: string }>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        await deleteCategory(id);
        res.status(204).send();
    } catch (error) {
        if (handleDatabaseError(
                error,
                res,
                '23503',
                409,
                'Category is in use'
            )
        ) {
            return;
        }

        console.error(error);
        res.status(500).json({
            error: 'Failed to delete category'
        });
    }
}