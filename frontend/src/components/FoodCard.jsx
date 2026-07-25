import React from "react";

const FoodCard = ({
  food,
  quantity,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
}) => {
  return (
    <div
      style={{
        width: "300px",
        backgroundColor: "#fff",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
        transition: "0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 4px 12px rgba(0,0,0,0.12)";
      }}
    >
      <img
        src={food.image}
        alt={food.name}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "18px" }}>
        <h2
          style={{
            margin: 0,
            color: "#222",
            fontSize: "22px",
          }}
        >
          {food.name}
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "12px",
            marginBottom: "15px",
          }}
        >
          <span
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            ⭐ {food.rating}
          </span>

          <span>⏱ {food.time}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              color: "#ff6b35",
              margin: 0,
            }}
          >
            ₹{food.price}
          </h2>

          <span
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            In Stock
          </span>
        </div>

        {quantity === 0 ? (
          <button
            onClick={() => addToCart(food)}
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "14px",
              backgroundColor: "#ff6b35",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "17px",
              fontWeight: "bold",
            }}
          >
            🛒 Add to Cart
          </button>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "20px",
              background: "#ff6b35",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <button
              onClick={() => decreaseQuantity(food)}
              style={{
                background: "#fff",
                color: "#ff6b35",
                border: "none",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                fontSize: "22px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              −
            </button>

            <span
              style={{
                color: "#fff",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              {quantity}
            </span>

            <button
              onClick={() => increaseQuantity(food)}
              style={{
                background: "#fff",
                color: "#ff6b35",
                border: "none",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                fontSize: "22px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodCard;