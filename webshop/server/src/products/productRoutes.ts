import { Router } from "express";
import { 
    createProductController, 
    deleteProductController, 
    getProductByIdController, 
    getProductsController, 
    updateProductController
} from "./productController.js";
import { validateId } from "../middleware/validateId.js";

export const productRouter = Router();

productRouter.get('/:id', validateId, getProductByIdController)
productRouter.get('/', getProductsController);
productRouter.post('/', createProductController);
productRouter.patch('/:id', validateId, updateProductController);
productRouter.delete('/:id', validateId, deleteProductController);