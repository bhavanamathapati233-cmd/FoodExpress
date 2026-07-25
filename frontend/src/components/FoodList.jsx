import React, { useEffect, useState } from "react";
import FoodCard from "./FoodCard";
import API from "../api/axiosConfig";

const FoodList = ({ search = "", selectedCategory = "All" }) => {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/foods/")
      .then((response) => {
        console.log("API Response:", response.data);
        setFoods(response.data);
      })
      .catch((error) => {
        console.error("Error fetching foods:", error);
      })
      .finally(() => {
        setLoading(false);
      });

    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const addToCart = (food) => {
    const existing = cart.find((item) => item.id === food.id);

    if (existing) {
      updateCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      updateCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const increaseQuantity = (food) => {
    updateCart(
      cart.map((item) =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (food) => {
    updateCart(
      cart
        .map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getQuantity = (id) => {
    const item = cart.find((item) => item.id === id);
    return item ? item.quantity : 0;
  };

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "30px",
        padding: "30px",
      }}
    >
      {filteredFoods.length === 0 ? (
        <h2>No food items found.</h2>
      ) : (
        filteredFoods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            quantity={getQuantity(food.id)}
            addToCart={addToCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        ))
      )}
    </div>
  );
};

export default FoodList;