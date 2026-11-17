import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Product, ProductPageProps } from "../../types/Product";
import { getProductById } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";
import './ProductPage.css'
import { Box } from "@mui/material";
import ChevronLeftOutlinedIcon from '@mui/icons-material/ChevronLeftOutlined';

export default function ProductPage({ addToCart }: ProductPageProps) {
    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProduct = async () => {
            const productId = Number(id);

            if (!Number.isSafeInteger(productId) || productId <= 0) {
                setError('Invalid product ID');
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);
            setProduct(null);

            try {
                const data = await getProductById(productId);
                setProduct(data);
            } catch (error) {
                console.error('Failed to fetch product: ', error);
                setError('Could not load products');
            } finally {
                setLoading(false);
            }
        };

        void loadProduct();
    }, [id]);

    if (loading) return <p>Loading product...</p>;
    if (error) return <p>{error}</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <Box sx={{  mx: 'auto', width: '100%' }}>
            <Box sx={{ mb: 3 }}>
                <Link to="/products">
                    <ChevronLeftOutlinedIcon />
                </Link>
            </Box>

            <ProductCard 
                product={product} 
                layout='detail' 
                showDescription
                addToCart={addToCart}
            />
        </Box>
    );
}