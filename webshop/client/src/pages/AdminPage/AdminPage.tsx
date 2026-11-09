import React, { useCallback, useEffect, useState } from "react";
import { 
    getProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from "../../services/productService";
import type { CreateProductInput } from "../../types/Product";
import type { Product } from "../../types/Product";
import './AdminPage.css'


const emptyForm: CreateProductInput = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    categoryId: 1
};

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [form, setForm] = useState<CreateProductInput>(emptyForm);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);

   
    const loadProducts = useCallback(async () => {
        try {
            const data = await getProducts();
            setProducts(data);
            setError(null);
        } catch {
            setError('Could not load products');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void loadProducts();
    }, [loadProducts]);

    const handleEditProduct = (product: Product) => {
        setEditingId(product.id);
        setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            imageUrl: product.imageUrl,
            categoryId: product.categoryId,
        });
    }

    const saveEditedProduct = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            if (editingId === null) {
                await createProduct(form);
            } else {
                await updateProduct(editingId, form)
            }

            setForm(emptyForm);
            setEditingId(null);
            await loadProducts();
        } catch (error) {
            console.error(error);
            setError('Could not save product');
        }
    }

    const handleDeleteProduct = async (id: number) => {
        if (!window.confirm('Delete this product?')) return;

        try {
            await deleteProduct(id);
            await loadProducts();
        } catch (error) {
            console.error(error);
            setError('Could not delete product');
        }
    };

    if (loading) return <p>Loading products...</p>

    return (
        <>
            <h2 className="admin-panel">Product Management</h2>
            <main className="admin-page">
           
                {error && <p role="alert">{error}</p>}

                <div className="products-list-container">
                    <h3>Products</h3>

                    <div className="admin-product-list-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th scope="col">Product</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Stock</th>
                                    <th scope="col">Category ID</th>
                                    <th scope="col">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>

                                        <td>{product.name}</td>
                                        <td>{product.price} kr</td>
                                        <td>{product.stock}</td>
                                        <td>{product.categoryId}</td>

                                        <td className="admin-table-actions">
                                            <button 
                                                type="button" 
                                                onClick={() => handleEditProduct(product)}
                                            >
                                                Edit
                                            </button>

                                            <button 
                                                type="button" 
                                                onClick={() => handleDeleteProduct(product.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                    <div className="add-product-container">
                    <h3>{editingId === null ? 'Add new product' : 'Edit product'}</h3>

                    <form className="admin-form" onSubmit={saveEditedProduct}>
                        <label htmlFor="product-name">Name</label>
                        <input
                            id="product-name"
                            placeholder="Name"
                            required
                            value={form.name}
                            onChange={(event) => 
                                setForm({...form, name: event.target.value})
                            }
                        />
                        <label htmlFor="product-price">Price</label>
                        <input
                            id="product-price"
                            type="number"
                            min="1"
                            required
                            value={form.price}
                            onChange={(event) => 
                                setForm({...form, price: Number(event.target.value)})
                            }
                        />
                        <label htmlFor="product-stock">Stock</label>
                        <input
                            id="product-stock"
                            type="number"
                            min="0"
                            required
                            value={form.stock}
                            onChange={(event) => 
                                setForm({...form, stock: Number(event.target.value)})
                            }
                        />
                        <label htmlFor="product-image">Image</label>
                        <input
                            id="product-image"
                            placeholder="Image URL"
                            required
                            value={form.imageUrl}
                            onChange={(event) => 
                                setForm({...form, imageUrl: event.target.value})
                            }
                        />
                        <label htmlFor="product-category">Category</label>
                        <input
                            id="product-category"
                            type="number"
                            min="1"
                            max="3"
                            required
                            value={form.categoryId}
                            onChange={(event) => 
                                setForm({...form, categoryId: Number(event.target.value)})
                            }
                        />
                        <label htmlFor="product-description">Description</label>
                        <textarea
                            id="product-description"
                            placeholder="Description"
                            value={form.description ?? ''}
                            onChange={(event) => 
                                setForm({...form, description: event.target.value})
                            }
                        />

                        <button type="submit">
                            {editingId === null ? 'Add product' : 'Save changes'}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm(emptyForm);
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>
            </main>
        </>
    );
}