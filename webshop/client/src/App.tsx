import { BrowserRouter, Routes, Route, Link } from "react-router";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Shop</Link>
        <Link data-cy="admin-link" to="/admin">
          Admin
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route
          path="/admin"
          element={<h1 data-cy="admin-panel">Admin Panel</h1>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
