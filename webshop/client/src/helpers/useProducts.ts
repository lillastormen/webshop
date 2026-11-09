import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import type { Product } from "../types/Product";

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    //useCallback keeps the function referance stable between renders
    const loadProducts = useCallback(async () => {
        try {
            const data = await getProducts();
            setProducts(data);
            setError(null);
            setLoading(true);
        } catch (error) {
            console.error('Failed to fetch products:', error)
            setError('Could not load products');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void loadProducts();
    }, [loadProducts]);

    return {
        products,
        loading,
        error,
        setError,
        loadProducts
    }
}