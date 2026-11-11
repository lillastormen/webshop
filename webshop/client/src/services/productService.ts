import type { CreateProductInput, Product, UpdateProductInput } from "../types/Product";
import { getAuthHeaders } from "./authHeaders";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProductById(id: number): Promise<Product> {
    const response = await fetch(`${API_URL}/api/products/${id}`);

    if (!response.ok) {
        throw new Error ('Failed to fetch product');
    }

    return response.json();
}

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(`${API_URL}/api/products`);

    if(!response.ok) {
        throw new Error('Failed to fetch products');
    }

    return response.json();
}

export async function createProduct(
    product: CreateProductInput
): Promise<Product> {
    const response = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
            ...await getAuthHeaders(),
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error('Failed to create product');
    }

    return response.json();
}

export async function updateProduct(
    id: number,
    product: UpdateProductInput
): Promise<Product> {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'PATCH',
        headers: {
             ...await getAuthHeaders(),
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error('Failed to update product');
    }

    return response.json();
}

export async function deleteProduct(
    id: number
): Promise<void> {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: await getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error ('Failed to delete product');
    }
}
