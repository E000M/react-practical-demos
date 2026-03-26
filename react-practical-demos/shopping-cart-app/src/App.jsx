import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "Electronics"
  });
  const [filter, setFilter] = useState("all");

  // handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // add product
  const addToCart = (e) => {
    e.preventDefault();

    if (!product.name || !product.price) {
      alert("All fields required");
      return;
    }

    const newItem = {
      ...product,
      id: Date.now(),
      price: Number(product.price),
      qty: 1
    };

    setCart([...cart, newItem]);

    // reset form
    setProduct({
      name: "",
      price: "",
      category: "Electronics"
    });
  };

  // remove item
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // update quantity
  const updateQty = (id, delta) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, qty: Math.max(1, item.qty + delta) }
        : item
    ));
  };

  // filter items
  const filtered = cart.filter(item =>
    filter === "all" ? true : item.category === filter
  );

  // total (derived state)
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {/* FORM */}
      <form onSubmit={addToCart}>
        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
        />

        <div className="row">
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
          >
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Books</option>
          </select>

          <button type="submit">Add</button>
        </div>
      </form>

      {/* FILTER */}
      <select
        className="filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option>Electronics</option>
        <option>Clothing</option>
        <option>Books</option>
      </select>

{filtered.map(item => (
  <div key={item.id} className="item">

    <div className="item-info">
      <strong>{item.name}</strong>
      <span>{item.price}$</span>
      <small className="category">{item.category}</small>
    </div>

    <div className="controls">
      <button onClick={() => updateQty(item.id, -1)}>-</button>
      <span>{item.qty}</span>
      <button onClick={() => updateQty(item.id, 1)}>+</button>
    </div>

    <button
      className="delete"
      onClick={() => removeItem(item.id)}
    >
      Delete
    </button>

  </div>
))}

      {/* TOTAL */}
      <h2>Total: ${total}</h2>
    </div>
  );
}