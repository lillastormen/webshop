import { StdioNull } from "node:child_process";
import { supabase } from "../db/supabase.js";
import { type 
    Product, 
    CreateProductInput, 
    UpdateProductInput
} from "./types.js";

const productSelect = `
    id,
    name,
    description,
    price,
    stock,
    imageUrl:image_url,
    categoryId:category_id
`;

export async function getProductById(id: number): Promise<Product | null> {
    const { data, error } = await supabase
        .from('products')
        .select(productSelect)
        .eq('id', id)
        .maybeSingle();

        if (error) {
            throw error
        }

        return data;
}

export async function getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
        .from('products')
        .select(productSelect);

        if (error) {
            throw error;
        }

        return data;
}

export async function createProduct(product: CreateProductInput): Promise<Product> {
    const { data, error } = await supabase
    .from('products')
    .insert({
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        image_url: product.imageUrl,
        category_id: product.categoryId,
    })
    .select(productSelect)
    .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function updateProduct(
  id: number,
  updatedFields: UpdateProductInput,
): Promise<Product> {
    const dbFields = {
        ...(updatedFields.name !== undefined && {
            name: updatedFields.name
        }),
        ...(updatedFields.description !== undefined && {
            description: updatedFields.description
        }),
        ...(updatedFields.price !== undefined && {
            price: updatedFields.price
        }),
        ...(updatedFields.stock !== undefined && {
            stock: updatedFields.stock
        }),
        ...(updatedFields.imageUrl !== undefined && {
            image_url: updatedFields.imageUrl
        }),
        ...(updatedFields.categoryId !== undefined && {
            category_id: updatedFields.categoryId
        }),
    };

    const { data, error } = await supabase
        .from('products')
        .update(dbFields)
        .eq('id', id)
        .select(productSelect)
        .single();

        if (error) {
            throw error;
        }

        return data;
}

export async function deleteProduct(id: number): Promise<void>{
    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

    if (error) {
        throw error;
    }
}