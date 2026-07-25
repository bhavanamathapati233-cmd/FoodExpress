import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    updateCart(updatedCart);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "900px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        {cartItems.length === 0 ? (
          <h2
            style={{
              textAlign: "center",
              color: "#777",
            }}
          >
            Your cart is empty
          </h2>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1px solid #ddd",
                  padding: "15px",
                  borderRadius: "10px",
                  marginBottom: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                <div style={{ flex: 1, marginLeft: "20px" }}>
                  <h3>{item.name}</h3>

                  <p
                    style={{
                      color: "#666",
                      fontSize: "18px",
                    }}
                  >
                    ₹{item.price}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => decreaseQty(item.id)}
                    style={{
                      width: "35px",
                      height: "35px",
                      border: "none",
                      background: "#ff6b35",
                      color: "#fff",
                      borderRadius: "50%",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    -
                  </button>

                  <h3>{item.quantity}</h3>

                  <button
                    onClick={() => increaseQty(item.id)}
                    style={{
                      width: "35px",
                      height: "35px",
                      border: "none",
                      background: "#ff6b35",
                      color: "#fff",
                      borderRadius: "50%",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    +
                  </button>
                </div>

                <h3 style={{ width: "90px" }}>
                  ₹{item.price * item.quantity}
                </h3>

                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <div
              style={{
                textAlign: "right",
                marginTop: "30px",
              }}
            >
              <h2>Total : ₹{totalPrice}</h2>

              <Link to="/checkout">
                <button
                  style={{
                    background: "#ff6b35",
                    color: "white",
                    padding: "12px 30px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "17px",
                    fontWeight: "bold",
                  }}
                >
                  Checkout
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartPage;