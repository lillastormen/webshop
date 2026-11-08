import { BrowserRouter, Routes, Route } from "react-router";
import ProductsPage from "./pages/ProductsPage/ProductsPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import { Header } from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductPage/>} />
        <Route
          path="/admin"
          element={<h1 data-cy="admin-panel">Admin panel</h1>}
        />
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;
