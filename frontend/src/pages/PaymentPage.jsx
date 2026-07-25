import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/axiosConfig";

const PaymentPage = () => {
  const navigate = useNavigate();

  const [showUpi, setShowUpi] = useState(false);
  const [upiId, setUpiId] = useState("");

  const saveOrder = async (paymentMethod) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const delivery = JSON.parse(localStorage.getItem("deliveryDetails")) || {};

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const items = cart
      .map((item) => `${item.name} x${item.quantity}`)
      .join(", ");

    try {
      const response = await API.post("/place-order/", {
        customer_name: delivery.name || "Customer",
        customer_email: delivery.email || "customer@gmail.com",
        items: items,
        total_amount: total,
        payment_method: paymentMethod,
      });

      console.log(response.data);

      alert("Order Placed Successfully!");

      localStorage.removeItem("cart");

      navigate("/success");
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.message || "Failed to place order.");
      } else {
        alert("Server error. Please try again.");
      }
    }
  };

  const handleCOD = () => {
    saveOrder("Cash on Delivery");
  };

  const handleUpiPayment = () => {
    if (upiId.trim() === "") {
      alert("Please enter your UPI ID");
      return;
    }

    if (!upiId.includes("@")) {
      alert("Please enter a valid UPI ID");
      return;
    }

    saveOrder("UPI");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "600px",
          margin: "60px auto",
          padding: "30px",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#ff6b35" }}>Payment</h1>

        {!showUpi ? (
          <>
            <button
              onClick={() => setShowUpi(true)}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                background: "#ff6b35",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Pay with UPI
            </button>

            <button
              onClick={handleCOD}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                background: "green",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Cash on Delivery
            </button>
          </>
        ) : (
          <>
            <h3>Enter UPI ID</h3>

            <input
              type="text"
              placeholder="example@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
                boxSizing: "border-box",
              }}
            />

            <button
              onClick={handleUpiPayment}
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                background: "#ff6b35",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Pay Now
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default PaymentPage;