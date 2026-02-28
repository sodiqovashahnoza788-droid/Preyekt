import React from "react";
import "./log.css";
import { FaGoogle, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";

const Log = () => {
  return (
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

          <button className="sign-in-btn">SIGN IN</button>
        </div>

        <div className="right">
          <div className="right-content">
            <h1>Hello, Friend!</h1>
            <p>
              Register with your personal details to use all site features
            </p>
            <button className="sign-up-btn">SIGN UP</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Log;