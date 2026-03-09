import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Menu.css";

const pizzasData = [
  { id: 1, name: "Italian", price: 8.35, img: "./1.png" },
  { id: 2, name: "Venecia", price: 7.35, img: "./1.png" },
  { id: 3, name: "Meat", price: 9.35, img: "./1.png" },
  { id: 4, name: "Cheese", price: 8.35, img: "./1.png" },
];

const Menu = () => {
  const [cart, setCart] = useState(
    pizzasData.map((pizza) => ({ ...pizza, quantity: 0 }))
  );

  const changeQuantity = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "increase"
                  ? item.quantity + 1
                  : item.quantity > 0
                  ? item.quantity - 1
                  : 0,
            }
          : item
      )
    );
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="menu-navbar">
        <h2 className="menu-logo">pizzashop</h2>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/log">Log</NavLink>
        <NavLink to="/card">Card</NavLink>
      </div>

      {/* MENU SECTION */}
      <section className="menu-section">
        <h2 className="menu-title">Menu</h2>

        <div className="pizza-grid">
          {cart.map((pizza) => (
            <div className="pizza-card" key={pizza.id}>
              <img
                src={pizza.img}
                alt={pizza.name}
                className="pizza-card-img"
              />

              <h3 className="pizza-name">{pizza.name}</h3>

              <p className="pizza-desc">
                Filling: onion, tomato, mushrooms, cheese...
              </p>

              <div className="pizza-price-box">
                <span className="pizza-price">
                  ${(pizza.price * (pizza.quantity || 1)).toFixed(2)}
                </span>

                <div className="pizza-counter">
                  <button onClick={() => changeQuantity(pizza.id, "decrease")}>
                    -
                  </button>

                  <span>{pizza.quantity}</span>

                  <button onClick={() => changeQuantity(pizza.id, "increase")}>
                    +
                  </button>
                </div>
              </div>

              <button className="pizza-order-btn">Order Now</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Menu;