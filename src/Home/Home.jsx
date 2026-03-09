import "./Home.css";
import pizzaImg from "../assets/react.svg"
import playImg from "../assets/react.svg"
import { NavLink } from "react-router";
const Home = () => {
  return (
    <div className="hero">
      <header className="navbar">
       <h2 className="logo">pizzashop</h2>
       
               <NavLink to="/">Home</NavLink>
               <NavLink to="/menu">Menu</NavLink>
               <NavLink to="/about">About</NavLink>
               <NavLink to="/events">Events</NavLink>
               <NavLink to="/log">Log</NavLink>
               <NavLink to={"/card"}>Card</NavLink>
      </header>

      <div className="hero-content">
        <div className="left56">
          <h1>
            The Fastest <br />
            <span>Pizza ⚡ Delivery</span>
          </h1>

          <p>
            We will deliver juicy pizza for your family in 30 minutes,
            if the courier is late - pizza is free!
          </p>

          <h3>Cooking process:</h3>

          <div className="video-box">
            <a href="https://youtu.be/_uD90rs0dIs?si=ZuzOhr1Mydjoyeya"><img src="./2.png" alt="" /></a>
          </div>
        </div>

        <div className="right45">
          <img src="./1.png" alt="pizza" />
        </div>
      </div>
   
      
    </div>
  );
};

export default Home;