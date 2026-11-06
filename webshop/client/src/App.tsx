import { BrowserRouter, Routes, Route, Link } from "react-router";
import ProductsPage from "./pages/ProductsPage/ProductsPage";
import ProductPage from "./pages/ProductPage/ProductPage";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to ="/products">Shop</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductPage/>} />
        <Route path="/admin" element={<h1>Admin Panel</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
