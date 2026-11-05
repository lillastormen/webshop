import { BrowserRouter, Routes, Route } from "react-router";
import ProductsPage from "./pages/ProductsPage";
import { Header } from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route
          path="/admin"
          element={<h1 data-cy="admin-panel">Admin panel</h1>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
