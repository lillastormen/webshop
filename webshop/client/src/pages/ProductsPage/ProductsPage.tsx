import { useEffect, useState } from "react";
import type { Category } from "../../types/Category";
import ProductCard from "../../components/ProductCard/ProductCard";
import './ProductsPage.css'
import { getCategories } from "../../services/categoryService";
import { useProducts } from "../../hooks/useProducts";
import type { ProductsPageProps } from "../../types/Product";
import { Box, Button, FormControl, Grid, InputLabel, NativeSelect, Typography } from "@mui/material";
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

export default function ProductsPage({ addToCart }: ProductsPageProps) {
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

    const { products, loading, error } = useProducts();
     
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
        );

    const categoryFilterInputProps = {
        id: 'category-filter',
        'data-cy': 'category-filter'
    };

     return (
        <Box component="main">
            <Typography component="h1" variant="h4" sx={{ mb: 2}}>
                Webshop
            </Typography>
      
            <FormControl variant="standard" sx={{ minWidth: 200, mb: 3 }}>
                <InputLabel htmlFor="category-filter">
                    Category
                </InputLabel>

                <NativeSelect
                    value={selectedCategory ?? ''}
                    inputProps={categoryFilterInputProps}
                    onChange={(event) => {
                        const value = event.target.value
                        setSelectedCategory(value === '' ? null : Number(value))
                    }}
                >
                    <option value="">All categories</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </NativeSelect>
            </FormControl>

            {filteredProducts.length === 0 ? (
                <Typography data-cy="no-products">
                    Bo products found in this category
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gap: 2,
                        gridTemplateColumns: {
                            xs: 'repeat(2, minmax(0, 1fr))',
                            md: 'repeat(4, minmax(0, 1fr))',
                            lg: 'repeat(6, minmax(0, 1fr))',
                            xl: 'repeat(8, minmax(0, 1fr))',
                        }
                    }}
                >
                    {filteredProducts.map((product) => (
                        <Box
                            key={product.id}
                            sx={{ display: 'grid', gridTemplateRows: '1fr auto', gap: 0 }}
                        >
                            <ProductCard product={product} />
                            <Button
                                sx={{ p: 2 }}
                                variant="contained"
                                onClick={() => addToCart(product)}
                            >
                                <AddShoppingCartIcon />
                            </Button>
                        </Box>
                    ))}
                </Box>
            )}
        </Box>
    )
}