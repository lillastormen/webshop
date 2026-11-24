import React, { useState } from "react";
import { 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from "../../services/productService";
import type { CreateProductInput } from "../../types/Product";
import type { Product } from "../../types/Product";
import { useProducts } from "../../hooks/useProducts";
import { Box, Button, Card, IconButton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useCategories } from "../../hooks/useCategories";
import CategorySelect from "./CategorySelect";
import NumberInput from "./NumberInput";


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
    const [isSaving, setIsSaving] = useState(false);

    const { products, loading, error, setError, loadProducts } = useProducts();
    const { categories } = useCategories();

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

    const handleSaveRow = async () => {
        if (editingId === null || isSaving) return;

        if (
            form.name.trim() === '' ||
            !Number.isFinite(form.price) ||
            form.price < 1 ||
            !Number.isSafeInteger(form.stock) ||
            form.stock < 0 ||
            !Number.isSafeInteger(form.categoryId) ||
            form.categoryId < 1
        ) {
            setError('Enter a name, valid price, stock and category ID');
            return;
        }

        setIsSaving(true);
        setError(null);

        try {
            await updateProduct(editingId, form);

            setEditingId(null);
            setForm(emptyForm);
            await loadProducts();
        } catch (error) {
            console.error(error);
            setError('Could not save product');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
        setError(null);
    }

    if (loading) return <p>Loading products...</p>

    return (
        <>
            <Typography component="h1" variant="h5" data-cy="admin-panel">Product Management</Typography>
            
            <Stack direction="row" spacing={3} sx={{ my: 3 }}>
                <Button component="a" href="#products">
                    Products
                </Button>

                 <Button 
                    component="a" 
                    href="#products"
                    disabled={editingId !== null}
                >
                    Add new product
                </Button>
            </Stack>

            <Box id="products" sx={{ color: 'primary.main', scrollMarginTop: 80 }}>
                <Typography variant="h6">Products</Typography>
                <Card>
                    {error && <p role="alert">{error}</p>}

                    <TableContainer>
                        <Table 
                            className="admin-table"
                            sx={{
                                tableLayout: 'fixed',
                          
                                '& .MuiTableRow-root': {
                                    height: 80
                                },
                                '& .MuiTableCell-root': {
                                    boxSizing: 'border-box',
                                    px: 2,
                                    py: 1
                                }
                            }}
                        >
                            <TableHead>
                                <TableRow>
                                    <TableCell>Product</TableCell>
                                    <TableCell>Price</TableCell>
                                    <TableCell>Stock</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {products.map((product) => (
                                    <TableRow key={product.id} hover>
                                        <TableCell>
                                            {editingId === product.id ? (
                                                <TextField
                                                    label='Name'
                                                    size='small'
                                                    disabled={isSaving}
                                                    value={form.name}
                                                    onChange={(event) => 
                                                        setForm({ ...form, name: event.target.value })
                                                    }
                                                />
                                                ) : (
                                                    product.name
                                                )}
                                        </TableCell>

                                        <TableCell>
                                            {editingId === product.id ? (
                                                <TextField
                                                    label='Price'
                                                    type='number'
                                                    size='small'
                                                    disabled={isSaving}
                                                    value={form.price}
                                                    slotProps={{ htmlInput : { min: 1} }}
                                                    onChange={(event) => 
                                                        setForm({ ...form, price: Number(event.target.value) })
                                                    }
                                                    sx={{ width: 100 }}
                                                />
                                            ) : (
                                                    `${Number(product.price).toFixed(2)} kr`
                                                )}
                                        </TableCell>

                                        <TableCell>
                                            {editingId === product.id ? (
                                                <TextField
                                                    label='Stock'
                                                    type='number'
                                                    size='small'
                                                    disabled={isSaving}
                                                    value={form.stock}
                                                    slotProps={{ htmlInput: { min: 0 } }}
                                                    onChange={(event) => 
                                                        setForm({ ...form, stock: Number(event.target.value) })
                                                    }
                                                    sx={{ width: 100 }} 
                                                />
                                            ) : (
                                                    product.stock
                                                )}
                                        </TableCell>

                                        <TableCell>
                                            {editingId === product.id ? (
                                                <CategorySelect 
                                                    categories={categories}
                                                    value={form.categoryId}
                                                    onChange={(categoryId) => setForm({ ...form, categoryId })}
                                                    disabled={isSaving}
                                                />
                                            ) : (
                                                    categories.find((category) => 
                                                        category.id === product.categoryId
                                                    )?.name ?? product.categoryId
                                                )}
                                        </TableCell>

                                        <TableCell className="admin-table-actions">
                                            {editingId === product.id ? (
                                                <Stack direction="row">
                                                    <IconButton
                                                        disabled={isSaving}
                                                        onClick={handleSaveRow}
                                                    >
                                                        {isSaving 
                                                            ? 'Saving' 
                                                            : <SaveIcon />
                                                              
                                                        }
                                                    </IconButton>

                                                    <IconButton 
                                                        disabled={isSaving}
                                                        onClick={handleCancelEdit}
                                                    >
                                                        <CancelIcon />
                                                    </IconButton>
                                                </Stack>
                                            ) : (
                                                <>
                                                    <IconButton 
                                                        type="button"
                                                        aria-label={`Edit ${product.name}`}
                                                        disabled={editingId !== null}
                                                        onClick={() => handleEditProduct(product)}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>

                                                    <IconButton 
                                                        type="button"
                                                        aria-label={`Delete ${product.name}`}
                                                        disabled={editingId !== null}
                                                        onClick={() => handleDeleteProduct(product.id)}
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>

                                                </>
                                            )}
                  
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Card>
            </Box>

            {editingId === null && (
                <Box id="#add-product" sx={{ mt: 3, scrollMarginTop: 80 }}>
                    <Typography variant="h6">Add new product</Typography>

                    <Card sx={{ p: { xs: 2, md: 3 } }}>
                        <Box component='form' onSubmit={saveEditedProduct}>
                            <Stack spacing={3}>
                                <TextField 
                                    id="product-name"
                                    label="Name"
                                    required
                                    fullWidth
                                    value={form.name}
                                    onChange={(event) =>
                                        setForm({ ...form, name: event.target.value })
                                    }
                                />
                          
                                <Box
                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: {
                                            xs: '1fr',
                                            sm: 'repeat(3, 1fr)'
                                        },
                                        gap: 2
                                    }}
                                >
                                        <NumberInput 
                                            id="product-price"
                                            label="Price"
                                            data-cy="product-price"
                                            required
                                            value={form.price}
                                            onChange={(price) => setForm({ ...form, price})}
                                        />

                                        <NumberInput 
                                            id="product-stock"
                                            label="Stock"
                                            data-cy="product-stock"
                                            required
                                            value={form.stock}
                                            onChange={(stock) => setForm({ ...form, stock})}
                                        />

                                        <CategorySelect 
                                            id="product-category"
                                            categories={categories}
                                            value={form.categoryId}
                                            onChange={(categoryId) => setForm({ ...form, categoryId })}
                                        />
                                    </Box>

                                    <TextField 
                                        id="product-image"
                                        label="Image URL"
                                        required
                                        fullWidth
                                        value={form.imageUrl}
                                        onChange={(event) =>
                                            setForm({ ...form, imageUrl: event.target.value })
                                        }
                                    />

                                    <TextField 
                                        id="product-description"
                                        label="Description"
                                        multiline
                                        fullWidth
                                        minRows={4}
                                        value={form.description ?? ''}
                                        onChange={(event) =>
                                            setForm({ ...form, description: event.target.value })
                                        }
                                    />

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        sx={{
                                            width: '25%',
                                            alignSelf: 'center',
                                            py: 1.5
                                        }}
                                    >
                                        Add
                                    </Button>
            
                                </Stack>
                            </Box>
                        </Card>
                </Box>
            )}
        </>
    );
}