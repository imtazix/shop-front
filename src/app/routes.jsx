// src/app/routes.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/shared/layout/MainLayout";
import ProductList from "@/features/products/pages/ProductList";
import ProductDetails from "@/features/products/pages/ProductDetails";
import CartPage from "@/features/cart/pages/CartPage";
import CheckoutPage from "@/features/checkout/pages/CheckoutPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
