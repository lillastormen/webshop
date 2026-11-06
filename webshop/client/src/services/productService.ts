import type { Product } from "../types/Product";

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
