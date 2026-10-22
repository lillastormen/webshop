import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import { getProducts } from "../services/productService";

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
        <main>
            <h1>Products</h1>

            <table>
                {products.map((product) => (
                    <tbody>
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.price.toFixed(2)} SEK</td>
                            <td>
                                {product.stock > 0
                                    ? `${product.stock} in stock`
                                    : 'Out of stock'}
                            </td>
                        </tr>
                    </tbody>
                ))}
            </table>
        </main>
     )
}