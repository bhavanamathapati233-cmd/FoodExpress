import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {

      if (!formData.email || !formData.password) {
        alert("Please enter email and password.");
        return;
      }

      try {

        const response = await axios.post(
          "http://127.0.0.1:8000/api/login/",
          {
            email: formData.email,
            password: formData.password,
          }
        );

        alert(response.data.message);

        if (response.data.success) {

          localStorage.setItem(
            "user",
            JSON.stringify({
              name: response.data.name,
              email: response.data.email,
            })
          );

          navigate("/");
        }

      } catch (error) {

        console.log(error);
        alert("Login failed.");

      }

    } else {

      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        alert("Please fill all fields.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      try {

        const response = await axios.post(
          "http://127.0.0.1:8000/api/register/",
          {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }
        );

        alert(response.data.message);

        if (response.data.success) {

          setIsLogin(true);

          setFormData({
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
          });

        }

      } catch (error) {

        console.log(error);
        alert("Registration failed.");

      }

    }

  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "430px",
          background: "#fff",
          borderRadius: "15px",
          padding: "35px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            display: "flex",
            marginBottom: "25px",
          }}
        >
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            style={{
              flex: 1,
              padding: "12px",
              border: "none",
              cursor: "pointer",
              backgroundColor: isLogin ? "#ff6b35" : "#ddd",
              color: isLogin ? "#fff" : "#333",
              fontWeight: "bold",
              borderRadius: "8px 0 0 8px",
            }}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setIsLogin(false)}
            style={{
              flex: 1,
              padding: "12px",
              border: "none",
              cursor: "pointer",
              backgroundColor: !isLogin ? "#ff6b35" : "#ddd",
              color: !isLogin ? "#fff" : "#333",
              fontWeight: "bold",
              borderRadius: "0 8px 8px 0",
            }}
          >
            Register
          </button>
        </div>

        <h2
          style={{
            textAlign: "center",
            color: "#ff6b35",
            marginBottom: "25px",
          }}
        >
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />

          {!isLogin && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={inputStyle}
            />
          )}
                    {isLogin && (
            <div
              style={{
                textAlign: "right",
                marginBottom: "20px",
              }}
            >
              <Link
                to="/forgot-password"
                style={{
                  color: "#ff6b35",
                  textDecoration: "none",
                  fontSize: "14px",
                }}
              >
                Forgot Password?
              </Link>
            </div>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#ff6b35",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#666",
          }}
        >
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setIsLogin(false)}
                style={{
                  color: "#ff6b35",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Register
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setIsLogin(true)}
                style={{
                  color: "#ff6b35",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Login
              </span>
            </>
          )}
        </p>

      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box",
};

export default Login;