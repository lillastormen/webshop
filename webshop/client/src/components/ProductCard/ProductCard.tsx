import type { ProductCardProps } from '../../types/Product';
import { Link } from 'react-router';
import { Box, Button, Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded';

export default function ProductCard({ 
    product, 
    showDescription = false,
    layout = 'catalog',
    addToCart,
}: ProductCardProps) {

    const isInStock = product.stock > 0;
    const layoutDetail = layout === 'detail';

    const cartButton = (
        <Button
            onClick={() => addToCart(product)}
            sx={
                layoutDetail 
                    ? { p: 2, mt: 3, width: '100%', bgcolor: 'primary.main' } 
                    : { p: 0, minWidth: 0 }   
            }
        >   
            {layoutDetail 
                ?   <Typography 
                        sx={{ color: 'white '}}
                    >
                        ADD TO CART
                    </Typography>
                :   <AddShoppingCartRoundedIcon 
                        sx={{ 
                            color: layoutDetail ? 'primary.contrastTest' : 'inherit',
                            fontSize: layoutDetail ? 24 :  20
                        }}
                    /> 
            }
        </Button>
    ) 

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
                        xs: '1fr 1fr',
                        md: 'minmax(0, 3fr) minmax(0, 2fr)', 
                    }
                })
            }}
        >
            <Box sx={{ position: 'relative '}}>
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
                          
                            maxHeight: layoutDetail ? '80vh' : 'auto',
                            mx: layoutDetail ? 0 : 'auto',
                            aspectRatio: 2/3, 
                            objectFit: 'cover'
                        }}
                    />
                </Link>
            </Box>
          
            <CardContent sx={{ p: layoutDetail ? 3 : 1 }}>
                <Stack spacing={layoutDetail ? 2 : 0}>
                    <Box>
                        <Box sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 1
                        }}>
                            <Typography 
                                component='h3' 
                                sx={{ textTransform: 'uppercase'}}
                            >
                                {product.name}
                            </Typography>

                            {!layoutDetail && cartButton}
                        </Box>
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
                </Stack>

                {layoutDetail && cartButton}

            </CardContent>
        </Card>
    )
}