import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#222",
        color: "#fff",
        padding: "40px 20px",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
        {/* Brand */}
        <div>
          <h2 style={{ color: "#ff6b35" }}>Foodie</h2>
          <p style={{ maxWidth: "250px", lineHeight: "1.6" }}>
            Delicious food delivered to your doorstep. Fresh ingredients,
            fast delivery, and unforgettable taste.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>
          <p style={{ cursor: "pointer" }}>Home</p>
          <p style={{ cursor: "pointer" }}>Menu</p>
          <p style={{ cursor: "pointer" }}>About</p>
          <p style={{ cursor: "pointer" }}>Contact</p>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact</h3>
          <p>📍 Bengaluru, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ foodie@example.com</p>
        </div>

        {/* Social Media */}
        <div>
          <h3>Follow Us</h3>
          <p>📘 Facebook</p>
          <p>📷 Instagram</p>
          <p>🐦 Twitter</p>
          <p>▶️ YouTube</p>
        </div>
      </div>

      <hr
        style={{
          margin: "30px 0 15px",
          border: "1px solid #444",
        }}
      />

      <p
        style={{
          textAlign: "center",
          margin: 0,
          color: "#ccc",
        }}
      >
        © 2026 Foodie. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;