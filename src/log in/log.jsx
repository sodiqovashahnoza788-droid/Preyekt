import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaGoogle, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./log.css";

const Log = () => {

  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("user", "true"); // login bo'lganini saqlaymiz
    navigate("/"); // home ga o'tadi
  };

  return (
    <div className="auth-page">

      <header className="navbar auth-navbar">
        <h2 className="logo">pizzashop</h2>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/log">Log</NavLink>
          <NavLink to={"/card"}>Card</NavLink>
        </nav>
      </header>

      <div className="auth-container">
        <div className="auth-box">

          <div className="left">
            <h1>Sign In</h1>

            <div className="social-icons">
              <button><FaGoogle /></button>
              <button><FaFacebookF /></button>
              <button><FaGithub /></button>
              <button><FaLinkedinIn /></button>
            </div>

            <p className="small-text">or use your email password</p>

            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />

            <a href="#" className="forgot">Forget Your Password?</a>

            <button className="sign-in-btn" onClick={handleLogin}>
              SIGN IN
            </button>

          </div>

          <div className="right">
            <div className="right-content">
              <h1>Hello, Friend!</h1>
              <p>Register with your personal details</p>
              <button className="sign-up-btn">SIGN UP</button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Log; 