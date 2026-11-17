import type { CartProps } from '../../types/Cart'
import { Button, Card, CardContent, Divider, List, ListItem, ListItemText, Paper, Typography } from '@mui/material'

export default function Cart({ items }: CartProps) {
    return (
        <section>
            <Typography component='h1' variant='h4'>
                Cart
            </Typography>

            {items.length === 0 ? (
                <Typography>Your cart is empty.</Typography>
            ) : (
                <Card sx={{ minWidth: 275}}>
                    <CardContent>
                        <List>
                            {items.map(({ product, quantity }) => (
                                <ListItem key={product.id}>
                                    <ListItemText
                                        primary={product.name}
                                        secondary={`Quantity: ${quantity}`}
                                    />
                                    <Button>Hello</Button>
                                </ListItem>
                            ))}
                        </List>
                    </CardContent>
                </Card>
            )}
        </section>
    );
}