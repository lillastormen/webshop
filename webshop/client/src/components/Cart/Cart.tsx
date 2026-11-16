import type { CartProps } from '../../types/Cart'
import { List, ListItem, ListItemText, Typography } from '@mui/material'

export default function Cart({ items }: CartProps) {
    return (
        <section>
            <Typography component='h1' variant='h4'>
                Cart
            </Typography>

            {items.length === 0 ? (
                <Typography>Your cart is empty.</Typography>
            ) : (
                <List>
                    {items.map(({ product, quantity }) => (
                        <ListItem key={product.id}>
                            <ListItemText
                                primary={product.name}
                                secondary={`Quantity: ${quantity}`}
                            />
                        </ListItem>
                    ))}
                </List>
            )}
        </section>
    );
}