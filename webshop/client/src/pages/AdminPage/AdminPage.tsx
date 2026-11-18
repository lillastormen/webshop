import React, { useState } from "react";
import { 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from "../../services/productService";
import type { CreateProductInput } from "../../types/Product";
import type { Product } from "../../types/Product";
import './AdminPage.css'
import { useProducts } from "../../hooks/useProducts";
import { Box, Card } from "@mui/material";


const emptyForm: CreateProductInput = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    categoryId: 1
};

export default function AdminPage() {
    const [form, setForm] = useState<CreateProductInput>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);

    const { products, loading, error, setError, loadProducts } = useProducts();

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
        <Box sx={{ color: 'primary.main'}}>
            <h1 className="admin-panel" data-cy="admin-panel">Product Management</h1>
            <Card >
            <main className="admin-page">
           
                {error && <p role="alert">{error}</p>}

                <Box sx={{ color: 'primary.main'}}>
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
                </Box>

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
                            max="4"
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
            </Card>
        </Box>
    );
}