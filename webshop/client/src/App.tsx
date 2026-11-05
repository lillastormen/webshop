import { BrowserRouter, Routes, Route } from "react-router";
import ProductsPage from "./pages/ProductsPage";
import { Header } from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to ="/products">Shop</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductsPage />} />
     
        <Route path="/admin" element={<h1>Admin Panel</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
