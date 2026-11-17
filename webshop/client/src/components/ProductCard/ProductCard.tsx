import type { ProductCardProps } from '../../types/Product';
import { Link } from 'react-router';
import { Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';

export default function ProductCard({ 
    product, 
    showDescription = false,
}: ProductCardProps) {
    const isInStock = product.stock > 0;

    return (
        <Card 
            component="article"
            sx={{ minWidth: 0, height: '100%'}}
        >
            <CardMedia
                component="img"
                image={product.imageUrl}
                alt={product.name}
                sx={{ widt: '100%', aspectRatio: '2/3', objectFit: 'cover' }}
            />

            <CardContent>
                <Stack spacing={1}>
                    <Typography component='h3' variant='h6'>
                        <Link to={`/products/${product.id}`} data-cy="productt-link">
                            {product.name}
                        </Link>
                    </Typography>

                    <Typography variant='body1'>
                        {product.price} kr
                    </Typography>

                    <Typography
                        variant='body2'
                        color={isInStock ? 'success.main' : 'text.secondary'}
                    >
                        {isInStock ? 'In stock' : 'Out of stock'}
                    </Typography>


                    {showDescription && product.description && (
                        <Typography variant='body2' color='text.secondary'>
                            {product.description}
                        </Typography>
                    )}
                </Stack>
            </CardContent>
        </Card>
    )
}