import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./Pages/ProductList.jsx";
import ProductDetails from "./Pages/ProductDetails.jsx";
import Carts from "./Pages/Carts.jsx";
import CartDetails from "./Pages/CartDetails.jsx";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="nav">
        <a href="/" className="brand">ShopFront</a>
        <nav className="nav-links">
          <a href="/">Produits</a>
+         <a href="/carts">Paniers</a>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
+         <Route path="/carts" element={<Carts />} />
+         <Route path="/carts/:id" element={<CartDetails />} />
          <Route path="*" element={<p className="page">404 – Page introuvable</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
