
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      // Send login request to backend
      const response = await axios.post(
        "http://localhost:3000/login",
        {
          email: email.trim(),
          password: password
        },
        {
          withCredentials: true
        }
      );

      // Login successful
      console.log("Login Response:", response.data);

      alert("Login Successful!");
      localStorage.setItem("username", response.data.user.username);
      // Navigate to dashboard
      navigate("/");

    } catch (error) {

      console.error("Login Error:", error);

      if (error.response) {
        alert(
          error.response.data.message ||
          "Invalid email or password"
        );
      } else if (error.request) {
        alert("Backend server is not responding");
      } else {
        alert("Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        <form onSubmit={handleLogin}>

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

          </div>

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="auth-footer">

          Don't have an account?

          <Link to="/signup">
            {" "}Create Account
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Login;
