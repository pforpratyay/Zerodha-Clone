
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css";

const Signup = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Check empty fields
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Check password length
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {

      setLoading(true);

      // Send signup data to backend
      const response = await axios.post(
        "http://localhost:3000/signup",
        {
          username: name.trim(),
          email: email.trim(),
          password: password
        },
        {
          withCredentials: true
        }
      );

      console.log("Signup Response:", response.data);

      alert("Account created successfully!");
      localStorage.setItem("username", response.data.user.username);
      // Navigate to dashboard
      navigate("/");

    } catch (error) {

      console.error("Signup Error:", error);

      if (error.response) {

        alert(
          error.response.data.message ||
          "Signup failed. Please try again."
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
    <div className="signup-container">

      <div className="signup-card">

        <h2>Create Account</h2>

        <p>Sign up to get started</p>

        <form onSubmit={handleSignup}>

          {/* Full Name */}

          <div className="signup-input">

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />

          </div>

          {/* Email */}

          <div className="signup-input">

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

          {/* Password */}

          <div className="signup-input">

            <label>Password</label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />

          </div>

          {/* Confirm Password */}

          <div className="signup-input">

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />

          </div>

          {/* Signup Button */}

          <button
            type="submit"
            className="signup-btn"
            disabled={loading}
          >

            {loading ? "Creating Account..." : "Create Account"}

          </button>

        </form>

        <div className="signup-footer">

          Already have an account?

          <Link to="/login">
            {" "}Login
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Signup;
