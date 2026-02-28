import { useState } from "react";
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
    <section className="menu-section">
      

      <h2 className="menu-title">Menu</h2>
   

        <div className="category-buttons">
          <button className="cat active">Show All</button>
          <button className="cat">Meat</button>
          <button className="cat">Vegetarian</button>
          <button className="cat">Sea products</button>
          <button className="cat">Mushroom</button>
        </div>


      <div className="pizza-grid">
        {cart.map((pizza) => (
          <div className="card" key={pizza.id}>
            <img
              src={pizza.img}
              alt={pizza.name}
              className="pizza-img"
            />

            <h3>{pizza.name}</h3>

            <p className="desc">
              Filling: onion, tomato, mushrooms, cheese...
            </p>

            <div className="price-box">
              <span className="price">
                ${(pizza.price * (pizza.quantity || 1)).toFixed(2)}
              </span>

              <div className="counter">
                <button onClick={() => changeQuantity(pizza.id, "decrease")}>
                  -
                </button>

                <span>{pizza.quantity}</span>

                <button onClick={() => changeQuantity(pizza.id, "increase")}>
                  +
                </button>
              </div>
            </div>

            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </section>
    
  );
};

export default Menu;