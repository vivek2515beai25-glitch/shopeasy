import React from "react";
import "./App.css";

function App() {
  const products = [
    { category: "Electronics", name: "Product 1", price: "$10" },
    { category: "Home", name: "Product 2", price: "$20" },
    { category: "Garden", name: "Product 3", price: "$30" },
    { category: "Sports", name: "Product 4", price: "$40" },
  ];

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h2 className="logo">ShopEasy</h2>
        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <button className="login-btn">Login</button>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h3>Find products you love</h3>
          <p>Discover our latest products at amazing prices!</p>
          <button className="shop-btn">Shop Now</button>
        </div>
        <div className="hero-img">
          {/* You can replace this with an SVG or image */}
          <div className="illustration"></div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        {products.map((p, index) => (
          <div key={index} className="product-card">
            <p className="category">{p.category}</p>
            <h4>{p.name}</h4>
            <p className="price">{p.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
