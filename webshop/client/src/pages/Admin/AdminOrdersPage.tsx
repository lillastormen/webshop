import {
  Button,
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { OrderWithItems } from "../../types/Order";
import { getOrders } from "../../services/orderService";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const orders = await getOrders();
        setOrders(orders);
      } catch {
        setError("Could not fetch orders");
      } finally {
        setLoading(false);
      }
    }

    void loadOrders();
  }, []);

  return (
    <>
      <Typography component="h1" variant="h5" data-cy="admin-orders">
        Shop Management
      </Typography>

      <Stack direction="row" spacing={3} sx={{ my: 3 }}>
        <Button component={Link} to="/admin">
          Products
        </Button>

        <Button component={Link} to="/admin">
          Add new product
        </Button>

        <Button component={Link} to="/admin/orders" data-cy="admin-orders-link">
          Orders
        </Button>
      </Stack>

      {loading && <Typography>Loading orders...</Typography>}

      {error && <Typography role="alert">{error}</Typography>}

      {!loading && !error && (
        <TableContainer component={Card}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Products</TableCell>
                <TableCell align="right">Total Value</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} hover data-cy="admin-order">
                  <TableCell>#{order.id}</TableCell>

                  <TableCell>
                    {new Date(order.createdAt).toISOString().split("T")[0]}
                  </TableCell>

                  <TableCell>
                    {order.items.map((item) => (
                      <Typography key={item.id}>
                        {item.productName} - {item.quantity}
                      </Typography>
                    ))}
                  </TableCell>

                  <TableCell align="right">
                    {order.items
                      .reduce(
                        (total, item) => total + item.unitPrice * item.quantity,
                        0,
                      )
                      .toFixed(2)
                      .replace(".", ",")}{" "}
                    kr
                  </TableCell>
                </TableRow>
              ))}

              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4}>No orders yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}
