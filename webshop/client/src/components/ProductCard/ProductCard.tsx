import type { ProductCardProps } from '../../types/Product';
import { Link } from 'react-router';
import { Box, Button, Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

export default function ProductCard({ 
    product, 
    showDescription = false,
    layout = 'catalog',
    addToCart,
}: ProductCardProps) {
    const isInStock = product.stock > 0;
    const layoutDetail = layout === 'detail'

    return (
        <Card 
            component="article"
            sx={{ 
                minWidth: 0, 
                width: '100%',
                height: '100%',
                ...(layoutDetail && {
                    display: 'grid',
                    gridTemplateColumns: { 
                        xs: '1fr',
                        md: 'minmax(0, 3fr) minmax(0, 2fr)'
                    },
                    alignItems: 'start'
                })
            }}
        >
             <Link 
                to={`/products/${product.id}`} 
                data-cy="productt-link" 
                style={{ display: 'block', minWidth: 0 }}
            >
                <CardMedia
                    component="img"
                    image={product.imageUrl}
                    alt={product.name}
                    sx={{ 
                        width: '100%', 
                        aspectRatio: '2/3', 
                        objectFit: 'cover'
                    }}
                />
            </Link>
          
            <CardContent sx={{ p: layoutDetail ? 3 : 2}}>
                <Stack spacing={layoutDetail ? 2 : 0.5}>
                    <Box>
                        <Typography 
                            component='h3' 
                            sx={{ textTransform: 'uppercase'}}
                        >
                            {product.name}
                        </Typography>

                        <Typography variant='body1' sx={{ fontWeight: 'bold'}}>
                            {product.price},00 kr.
                        </Typography>
                    </Box>
                   

                    <Typography
                        variant='body2'
                        color={isInStock ? 'success.main' : 'text.secondary'}
                    >
                        {isInStock ? '' : 'Out of stock'}
                    </Typography>


                    {showDescription && product.description && (
                        <Typography variant='body2' color='text.secondary'>
                            {product.description}
                        </Typography>
                    )}

                    <Button
                        sx={{ p: 2 }}
                        variant="contained"
                        onClick={() => addToCart(product)}
                    >
                        <AddShoppingCartIcon />
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    )
}