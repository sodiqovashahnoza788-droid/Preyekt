import React from "react";
import { NavLink } from "react-router-dom";
import "./Events.css";

const eventsData = [
  { title: "HOW WE COOKING", image: "./1.png" },
  { title: "OUR BLOG", image: "./8.jpg" },
  { title: "TWO PIZZA FOR 1 PRICE", image: "./3.jpg" },
  { title: "KITCHEN TOUR", image: "./4.png" },
  { title: "FREE COFFEE FOR 3 PIZZA", image: "./5.jpg" },
  { title: "OUR INSTAGRAM", image: "./6.jpg" },
  { title: "WHERE ARE YOU CHOOSE US?", image: "./7.jpg" },
];

const Events = () => {
  return (
    <>
      <div className="navbar">
        <h2 className="logo">pizzashop</h2>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/log">Log</NavLink>
        <NavLink to={"/card"}>Card</NavLink>
      </div>

      <div className="events">
        <div className="events-header">
          <h1>Events</h1>
          <p>
            There are regular events in our pizzeria that will allow you to eat
            delicious food for a lower price!
          </p>
        </div>

        <div className="events-grid">
          {eventsData.map((item, index) => (
            <div
              className="event-card"
              key={index}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="overlay">
                <h3>{item.title}</h3>
                <a href="https://youtu.be/znLKHU3lf9Y?si=UURsuMVpcSnJppt1"><button>More</button></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Events;