import type { ProductCardProps } from '../../types/Product';
import { Link } from 'react-router';
import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded';
import ProductImage from '../Common/ProductImage';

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
            disabled={product.stock <= +0 }
            data-cy='add-to-cart'
            aria-label={`Add ${product.name} to cart`}
            sx={
                layoutDetail 
                    ? { p: 2, mt: 3, width: '100%', bgcolor: 'primary.main', color: 'primary.main' } 
                    : { p: 0, minWidth: 0 }   
            }
        >   
            {layoutDetail 
                ?   <Typography 
                        sx={{ color: 'primary.contrastText'}} 
                    >
                        ADD TO CART
                    </Typography>
                :   <AddShoppingCartRoundedIcon 
                        sx={{ 
                            color: layoutDetail ? 'primary.contrastText' : 'inherit',
                            fontSize: layoutDetail ? 24 :  20
                        }}
                    /> 
            }
        </Button>
    ) 

    return (
        <Card 
            component="article"
            data-cy="product-card"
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
                    data-cy="product-link" 
                    style={{ display: 'block', minWidth: 0 }}
                >
                    <ProductImage 
                        src={product.imageUrl}
                        alt={product.name}
                        layoutDetail={layoutDetail}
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
                                {Number(product.price).toFixed(2).replace('.', ',')} kr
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