import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";

import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import SuccessPage from "./pages/SuccessPage";

import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";

import ReviewPage from "./pages/ReviewPage";
import SmartFoodAdvisor from "./pages/SmartFoodAdvisor";
import AdminDashboard from "./pages/AdminDashboard";


function App() {
  return (
    <Routes>

      {/* Main Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />


      {/* Food Flow */}
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/success" element={<SuccessPage />} />


      {/* User */}
      <Route path="/login" element={<Login />} />
      <Route path="/orders" element={<MyOrders />} />


      {/* Features */}
      <Route path="/reviews" element={<ReviewPage />} />
      <Route  path="/smart-food" element={<SmartFoodAdvisor />} 
/>
      <Route path="/admin"element={<AdminDashboard />}
/>
    </Routes>
  );
}

export default App;