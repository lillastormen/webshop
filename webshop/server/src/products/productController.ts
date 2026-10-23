import { Request, Response } from "express";
import { getProducts, createProduct } from "./productService.js";
import { CreateProductInput } from "./types.js";

export async function getProductsController(
    _req: Request,
    res: Response
) {
    try {
        const products = await getProducts();

        res.json(products);
    } catch (error) {
        console.error('Failed to fetch products: ', error);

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
        console.log('Failed to create product: ', error);
    }   
    res.status(500).json({
        error: 'Failed to create product',
    });
}