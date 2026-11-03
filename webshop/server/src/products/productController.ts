import { Request, Response } from "express";
import { 
    getProducts, 
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
} from "./productService.js";
import type { CreateProductInput, UpdateProductInput } from "./types.js";
import { handleDatabaseError } from "../utils/handleDatabaseError.js";


export async function getProductByIdController(
    req: Request<{ id:string }>,
    res: Response
) {
   try {
    const id = Number(req.params.id);
    const product = await getProductById(id);

    if (!product) {
        res.status(404).json({
            error: 'Product not found'
        });
        return;
    }

    res.json(product);
   } catch (error) {
    console.error(error);
    res.status(500).json({
        error: 'Failed to fetch product'
    });
   }
}

export async function getProductsController(
    _req: Request,
    res: Response
) {
    try {
        const products = await getProducts();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to fetch products'
        });
    }
};

export async function createProductController(
    req: Request<{}, {}, CreateProductInput>,
    res: Response
) {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to create product',
        });
    }   
};

export async function updateProductController(
    req: Request<{ id: string }, {}, UpdateProductInput>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        const product = await updateProduct(id, req.body);

        if (!product) {
            res.status(404).json({
                error: 'Product not found'
            });
            return;
        }

        res.json(product);
    } catch (error) {
        if (handleDatabaseError(
                error,
                res,
                '23503',
                409,
                'Selected category does not exist'
            )
        ) {
            return;
        }
        console.error(error);
        res.status(500).json({
            error: 'Failed to update product'
        });
    }
}

export async function deleteProductController(
    req: Request<{ id: string }>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        await deleteProduct(id);
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to delete product'
        });
    }
}