import React from "react";
import "./About.css";

const About = () => {
  return (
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
            <img src="./1.png" alt="pizza" />
            <img src="./1.png" alt="pizza" />
            <img src="./1.png" alt="pizza" />
          </div>

          <p className="about-text bottom-text">
            The kitchen of each point is at least: 400–500 sq. meters,
            hundreds of employees, smoothly performing work in order to
            receive, prepare, form and deliver customer orders on time.
          </p>
        </div>
        <div className="about-right">
          <img
            className="main-pizza"
            src="./1.png"
            alt="main pizza"
          />

          <img
            className="decor-fries"
            src="./1.png"
            alt="fries"
          />

          <img
            className="decor-slice"
            src="./1.png"
            alt="slice"
          />
        </div>
      </div>
    </section>
  );
};

export default About;