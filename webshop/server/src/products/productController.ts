import { Request, Response } from "express";
import { 
    getProducts, 
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
} from "./productService.js";
import { CreateProductInput, updateProductInput } from "./types.js";


export async function getProductByIdController(
    req: Request<{ id:string }>,
    res: Response
) {
   try {
    const id = Number(req.params.id);
    const product = await getProductById(id);

    res.json(product);
   } catch (error) {
    console.error('Failed to fetch product: ', error);

    res.json(500).json({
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
};

export async function updateProductController(
    req: Request<{ id: string }, {}, updateProductInput>,
    res: Response
) {
    try {
        const id = Number(req.params.id);
        const product = await updateProduct(id, req.body);

        res.json(product)
    } catch (error) {
        console.error('Failed to update product: ', error);

        res.status(500).json({
            error: 'Failed to update product'
        })
    }
}

export async function deleteProductController(
    req: Request<{ id:string }>,
    res: Response
) {
    try {
        const id = Number(req.params.id);

        await deleteProduct(id);

        res.status(204).send();
    } catch (error) {
        console.error('Failed to delete product: ', error);

        res.json(500).json({
            error: 'Failed to delet product'
        });
    }
}