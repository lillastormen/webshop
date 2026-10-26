import { Router } from "express";
import { 
    createProductController, 
    deleteProductController, 
    getProductByIdController, 
    getProductsController, 
    updateProductController
} from "./productController.js";
import { validateProductId } from "../middleware/validateProductId.js";

export const productRouter = Router();

productRouter.get('/:id', validateProductId, getProductByIdController)
productRouter.get('/', getProductsController);
productRouter.post('/', createProductController);
productRouter.patch('/:id', validateProductId, updateProductController);
productRouter.delete('/:id', validateProductId, deleteProductController);