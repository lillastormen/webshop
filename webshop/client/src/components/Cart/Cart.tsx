import type { CartProps } from '../../types/Cart'
import { Card, CardContent, IconButton, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Cart({ items, removeItem, increaseQuantity, decreaseQuantity }: CartProps) {
    return (
        <>
            <Typography component='h1' variant='h5'>
                Cart
            </Typography>

            {items.length === 0 ? (
                <Typography>Your cart is empty.</Typography>
            ) : (
                <Card sx={{ minWidth: 275}}>
                    <CardContent>
                        <List>
                            {items.map(({ product, quantity }) => (
                                <ListItem
                                    key={product.id}
                                    sx={{ flexWrap: 'wrap', gap: 2 }}
                                >
                                    <ListItemText
                                        primary={product.name}
                                        secondary={`${product.price},00 kr`}
                                    />

                                    <Stack
                                        direction='row'
                                        spacing={3}
                                        sx={{ alignItems: 'center'}}
                                    >
                                        <Stack 
                                            direction='row' 
                                            sx={{ 
                                                alignItems: 'center', 
                                                border: 1, 
                                                borderColor: 'text.secondary'
                                            }}
                                        >
                                            <IconButton
                                                disabled={quantity <= 1}
                                                onClick={() => decreaseQuantity(product.id)}
                                            >
                                                <RemoveIcon sx={{ mr: 1 }}/>
                                            </IconButton>
                                            
                                            {quantity}

                                            <IconButton
                                                disabled={quantity >= product.stock}
                                                onClick={() => increaseQuantity(product.id)}
                                            >
                                                <AddIcon sx={{ ml: 1}} />
                                            </IconButton> 
                                        </Stack>

                                        <IconButton
                                            onClick={() => removeItem(product.id)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>

                                    </Stack>

                                </ListItem>
                            ))}
                        </List>
                    </CardContent>
                </Card>
            )}
        </>
    );
}