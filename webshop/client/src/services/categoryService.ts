import type { Category } from "../types/Category";

const API_URL = import.meta.env.VITE_API_URL;

export async function getCategories(): Promise<Category[]> {
    const response = await fetch(`${API_URL}/api/categories`);

    if (!response.ok) {
        throw new Error('Failed to fetch categories');
    }

    return response.json() as Promise<Category[]>;
}