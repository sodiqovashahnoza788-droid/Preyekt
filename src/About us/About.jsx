import React from "react";
import { NavLink } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <h2 className="logo">pizzashop</h2>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/log">Log</NavLink>
        <NavLink to={"/card"}>Card</NavLink>
      </div>

      {/* ABOUT SECTION */}
      <section className="about">
        <div className="about-container">

          <div className="about-left">
            <h1>About us</h1>

            <p className="about-text">
              In just a couple of years, we have opened 6 outlets in different
              cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future
              we plan to develop the network in other major cities of Russia.
            </p>

            <div className="pizza-row">
              <img src="./1.png" alt="pizza" />
              <img src="./5.jpg" alt="pizza" />
              <img src="./4.png" alt="pizza" />
              <img src="./3.jpg" alt="pizza" />
            </div>

            <p className="about-text bottom-text">
              The kitchen of each point is at least: 400–500 sq. meters,
              hundreds of employees, smoothly performing work in order to
              receive, prepare, form and deliver customer orders on time.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="about-right">
            <img className="main-pizza" src="./5.jpg" alt="main pizza" />

            <img className="decor-fries" src="./9.jpg" alt="fries" />

            <img className="decor-slice" src="./1.png" alt="slice" />
          </div>

        </div>
      </section>
    </>
  );
};

export default About;