import { useEffect, useState } from "react";
import type { Product } from "../../types/Product";
import type { Category } from "../../types/Category";
import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";
import './ProductsPage.css'
import { getCategories } from "../../services/categoryService";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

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

     if (loading) return <p>Loading products...</p>
     if (error) return <p role="alert">{error}</p>

    const filteredProducts = selectedCategory === null
        ? products
        : products.filter((product) => 
            product.categoryId === selectedCategory
        ) 

     return (
        <>
            <h1>Webshop</h1>

            <div className="products-page-container">

                <label htmlFor="category-filter">Category</label>
                <select
                    id="category-filter"
                    data-cy="category-filter"
                    value={selectedCategory ?? ''}
                    onChange={(event) => {
                        const value = event.target.value;

                        setSelectedCategory(value === '' ? null : Number(value));
                    }}
                >
                    <option value=''>All categories</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <div className="product-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    {filteredProducts.length === 0 && (
                        <p data-cy='no-products'>No products found in this category.</p>
                    )}
                </div>
            </div>
        </>
     )
}