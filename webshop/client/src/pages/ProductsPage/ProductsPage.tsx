import { useEffect, useState } from "react";
import type { Product } from "../../types/Product.ts";
import { getProducts } from "../../services/productService.ts";
import ProductCard from "../../components/ProductCard/ProductCard.tsx";
import './ProductsPage.css'

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch {
                setError('Could not load products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
       
     }, []);

     if (loading) return <p>Loading products...</p>
     if (error) return <p role="alert">{error}</p>

     return (
        <>
        <h1>Webshop</h1>
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        </>
     )
}