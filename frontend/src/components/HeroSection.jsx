import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const HeroSection = () => {
  return (
    <div
      className="hero-section"
      style={{
        height: "90vh",
        marginBottom: "80px",
        backgroundImage:
          "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        alignItems: "center",
        paddingLeft: "8%",
      }}
    >

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
        }}
      />


      {/* Hero Content */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 1,
          color: "#fff",
          maxWidth: "650px",
          marginTop: "80px",
        }}
      >

        {/* Badge */}
        <div
          style={{
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              background: "#ff6b35",
              padding: "10px 22px",
              borderRadius: "30px",
              fontSize: "16px",
              fontWeight: "bold",
              display: "inline-block",
            }}
          >
            🍽 Fresh Food Delivered
          </span>
        </div>


        <h1
          style={{
            fontSize: "70px",
            margin: "0 0 10px 0",
            color: "#ff6b35",
            fontWeight: "800",
          }}
        >
          FoodExpress
        </h1>


        <h2
          style={{
            fontSize: "42px",
            lineHeight: "1.3",
            marginBottom: "25px",
            color: "#fff",
          }}
        >
          Delicious Food <br />
          Delivered Fast
        </h2>


        <p
          style={{
            fontSize: "20px",
            lineHeight: "1.8",
            marginBottom: "40px",
            color: "#f5f5f5",
          }}
        >
          Enjoy delicious meals from your favourite restaurants with
          lightning-fast delivery, exclusive offers, and fresh ingredients.
        </p>


        <Link to="/menu">
          <button
            style={{
              padding: "16px 35px",
              background: "#ff6b35",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            📖 Explore Menu
          </button>
        </Link>

      </div>

    </div>
  );
};

export default HeroSection;