import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Category from "../components/Category";
import FoodList from "../components/FoodList";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <>
      <Navbar />

      <div
        style={{
          backgroundColor: "#f8f9fa",
          minHeight: "100vh",
          padding: "30px 20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#ff6b35",
            marginBottom: "25px",
          }}
        >
          Our Menu
        </h1>

        <Search
          search={search}
          setSearch={setSearch}
        />

        <Category
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <FoodList
          search={search}
          selectedCategory={selectedCategory}
        />
      </div>
    </>
  );
};

export default Menu;