import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));


  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };


  return (
    <nav className="navbar">


      <Link to="/" className="logo">
        FoodExpress
      </Link>



      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>



      <div className={open ? "nav-links active" : "nav-links"}>


        <Link to="/" style={linkStyle}>
          Home
        </Link>


        <Link to="/menu" style={linkStyle}>
          Menu
        </Link>


        <Link to="/smart-food" style={linkStyle}>
          🍽 Smart Food Advisor
        </Link>


        <Link to="/reviews" style={linkStyle}>
          Reviews
        </Link>


        <Link to="/about" style={linkStyle}>
          About
        </Link>


        <Link to="/contact" style={linkStyle}>
          Contact
        </Link>


        <Link to="/cart" style={linkStyle}>
          🛒 Cart
        </Link>



        {user && (

          <>

          <Link to="/orders" style={linkStyle}>
            📦 My Orders
          </Link>


          <span className="username">
            Hi, {user.name} 👋
          </span>


          <button
            onClick={handleLogout}
            className="logout-btn"
          >
            Logout
          </button>

          </>

        )}



      </div>

    </nav>
  );
};



const linkStyle = {
  textDecoration:"none",
  color:"#333",
  fontWeight:"600"
};


export default Navbar;