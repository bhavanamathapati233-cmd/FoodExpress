import React from "react";

const About = () => {
  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#ff6b35",
          marginBottom: "20px",
        }}
      >
        About Us
      </h1>

      <p
        style={{
          textAlign: "center",
          fontSize: "18px",
          lineHeight: "1.8",
          color: "#555",
        }}
      >
        Welcome to <strong>Foodie</strong>, your trusted food delivery partner.
        We connect you with the best restaurants in your city and deliver fresh,
        delicious meals right to your doorstep. Our mission is to make food
        ordering simple, fast, and enjoyable for everyone.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "50px",
        }}
      >
        <div
          style={{
            flex: "1",
            minWidth: "250px",
            backgroundColor: "#fff4ee",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>🍔 Fresh Food</h2>
          <p>
            We partner with trusted restaurants to deliver fresh and delicious
            meals every day.
          </p>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "250px",
            backgroundColor: "#fff4ee",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>🚚 Fast Delivery</h2>
          <p>
            Get your favorite meals delivered quickly with our reliable delivery
            service.
          </p>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "250px",
            backgroundColor: "#fff4ee",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h2>⭐ Quality Service</h2>
          <p>
            We focus on customer satisfaction by providing quality food and
            excellent service.
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "50px",
          textAlign: "center",
        }}
      >
        <h2>Why Choose Us?</h2>

        <p style={{ lineHeight: "1.8", color: "#555" }}>
          ✔ Wide variety of restaurants <br />
          ✔ Affordable prices <br />
          ✔ Secure online payment <br />
          ✔ Easy ordering process <br />
          ✔ Fast and reliable delivery
        </p>
      </div>
    </div>
  );
};

export default About;