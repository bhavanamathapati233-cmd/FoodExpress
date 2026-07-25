import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "800px",
          margin: "50px auto",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#ff6b35",
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          We'd love to hear from you.
        </p>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <input type="text" placeholder="Name" />

          <input type="email" placeholder="Email" />

          <textarea rows="5" placeholder="Message"></textarea>

          <button
            style={{
              background: "#ff6b35",
              color: "white",
              border: "none",
              padding: "15px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default Contact;