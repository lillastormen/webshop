import { BrowserRouter, Routes, Route } from "react-router";
import ProductsPage from "./pages/ProductsPage/ProductsPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import Admin from "./pages/Admin/AdminPage";
import CategoryPage from "./pages/Admin/CategoriesPage";
import { Header } from "./components/Header/Header";
import { ProtectedAdminRoute } from "./components/ProtectedRoute";
import Cart from "./components/Cart/Cart";
import { useCart } from "./hooks/useCart";
import { Container } from "@mui/material";
import AdminOrdersPage from "./pages/Admin/AdminOrdersPage";

function App() {
  const {
    cartItems,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  return (
    <>
      <BrowserRouter>
        <Header />

        <Container component="main" maxWidth="xl" sx={{ py: 3 }}>
          <Routes>
            <Route path="/" element={<ProductsPage addToCart={addItem} />} />
            <Route
              path="/products"
              element={<ProductsPage addToCart={addItem} />}
            />
            <Route
              path="/products/:id"
              element={<ProductPage addToCart={addItem} />}
            />
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <Admin />
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/categories"
              element={
                <ProtectedAdminRoute>
                  <CategoryPage />
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedAdminRoute>
                  <AdminOrdersPage />
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  items={cartItems}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  removeItem={removeItem}
                  clearCart={clearCart}
                />
              }
            />
          </Routes>
        </Container>
      </BrowserRouter>
    </>
  );
}

export default App;
