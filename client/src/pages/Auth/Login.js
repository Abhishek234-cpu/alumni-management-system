import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IconButton } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import "./Login.css";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No registered user found. Please signup first.");
      return;
    }

    if (
      email === storedUser.email &&
      password === storedUser.password
    ) {

      localStorage.setItem("role", storedUser.role || "student");

      alert("Login successful");

      navigate("/dashboard");

    } else {

      alert("Login failed. Please check your credentials.");

    }

  };

  return (
    <div className="login-bg">

      <div className="login-card">

        <h2 className="login-title">Login!</h2>
        <p className="login-subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit}>

          <div className="login-input-group">

            <MailOutlineIcon className="login-input-icon" />

            <input
              type="email"
              className="login-input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="login-input-group">

            <LockOutlinedIcon className="login-input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <IconButton
              className="login-eye-btn"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
              size="small"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>

          </div>

          <button className="login-btn" type="submit">
            SIGN IN
          </button>

        </form>

        <div className="login-bottom-text">
          Don't have an account?{" "}
          <Link to="/signup" className="login-create-link">
            Create
          </Link>
        </div>

      </div>

    </div>
  );

};

export default Login;