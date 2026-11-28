import { useState } from "react";
import type { CartProps } from "../../types/Cart";
import { createOrder } from "../../services/orderService";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ProductImage from "../Common/ProductImage";

export default function Cart({
  items,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
}: CartProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState<number | null>(null);

  async function handleCheckout() {
    if (isSubmitting || items.length === 0) return;

    setIsSubmitting(true);
    setError("");
    setOrderId(null);

    try {
      const order = await createOrder({
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      });

      setOrderId(order.id);
      clearCart();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not place your order. Please try again",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const totalPrice = items.reduce((total, item) => {
    const itemTotal = item.product.price * item.quantity;

    return total + itemTotal;
  }, 0);

  return (
    <>
      <Typography component="h1" variant="h5">
        Cart
      </Typography>

      {orderId !== null && (
        <Alert
          severity="success"
          data-cy="order-success"
          sx={{
            my: 2,
          }}
        >
          Thank you for your order! Your order nr is {orderId}
        </Alert>
      )}

      {error && (
        <Alert
          severity="error"
          data-cy="order-error"
          sx={{
            my: 2,
          }}
        >
          {error}
        </Alert>
      )}

      {items.length === 0 ? (
        orderId === null && <Typography>Your cart is empty.</Typography>
      ) : (
        <Grid container columnSpacing={2}>
          <Grid size={8}>
            <Card>
              <CardContent>
                <List>
                  {items.map(({ product, quantity }) => (
                    <ListItem
                      key={product.id}
                      data-cy="cart-item"
                      sx={{ flexWrap: "wrap", gap: 2 }}
                    >
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.name}
                        thumbnail
                      />
                      <ListItemText
                        primary={product.name}
                        secondary={`${Number(product.price).toFixed(2).replace(".", ",")} kr`}
                      />

                      <Stack
                        direction="row"
                        spacing={3}
                        sx={{ alignItems: "center" }}
                      >
                        <Stack
                          direction="row"
                          sx={{
                            alignItems: "center",
                            border: 1,
                            borderColor: "text.secondary",
                          }}
                        >
                          <IconButton
                            aria-label={`Decrease quantity of ${product.name}`}
                            disabled={isSubmitting || quantity <= 1}
                            onClick={() => decreaseQuantity(product.id)}
                          >
                            <RemoveIcon sx={{ mr: 1 }} />
                          </IconButton>

                          <Typography data-cy="cart-quantity">
                            {quantity}
                          </Typography>

                          <IconButton
                            aria-label={`Increase quantity of ${product.name}`}
                            disabled={isSubmitting || quantity >= product.stock}
                            onClick={() => increaseQuantity(product.id)}
                          >
                            <AddIcon sx={{ ml: 1 }} />
                          </IconButton>
                        </Stack>

                        <IconButton
                          aria-label={`Remove ${product.name} from the cart`}
                          disabled={isSubmitting}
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
          </Grid>

          <Grid size={4}>
            <Card>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  p: 3,
                }}
              >
                <Typography sx={{ textTransform: "uppercase" }}>
                  Total
                </Typography>
                <Typography sx={{ fontWeight: "bold" }}>
                  {totalPrice.toFixed(2).replace(".", ",")} kr
                </Typography>
              </Box>
              <Button
                onClick={handleCheckout}
                disabled={isSubmitting}
                data-cy="checkout-button"
                sx={{
                  p: 2,
                  width: "100%",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <Typography sx={{ textTransform: "uppercase" }}>
                  {isSubmitting ? "Placing order..." : "Checkout"}
                </Typography>
              </Button>
            </Card>
          </Grid>
        </Grid>
      )}
    </>
  );
}
