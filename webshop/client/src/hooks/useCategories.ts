import { useEffect, useState } from "react";
import type { Category } from "../types/Category";
import { getCategories } from "../services/categoryService";

export function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
    const loadCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Failed to load categories: ', error);
        }
    };

    void loadCategories();
    }, []);  
    
    return { categories }
}
