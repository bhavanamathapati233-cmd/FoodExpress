import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const SuccessPage = () => {
  return (
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
        }}
      >
        <h1 style={{ color: "green" }}>
          ✅ Order Placed Successfully!
        </h1>

        <p>Thank you for ordering with FoodExpress.</p>

        <Link to="/">
          <button
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              background: "#ff6b35",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
        </Link>
      </div>
    </>
  );
};

export default SuccessPage;