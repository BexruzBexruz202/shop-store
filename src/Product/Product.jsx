import React from "react";
import "./Product.scss";

function Product() {
  const products = [
    { name: "Kids Electric Car", price: 960 },
    { name: "Breed Dry Dog Food", price: 100 },
    { name: "ASUS FHD Gaming Laptop", price: 700 },
    { name: "Curology Product Set", price: 500 },
    { name: "GP11 Shooter USB Gamepad", price: 550 },
    { name: "Kids Electric Car", price: 960 }
  ];

  return (
    <div className="product container">
      <h2>Barcha Mahsulotlarimiz</h2>

      <div className="product-grid">
        {products.map((item, i) => (
          <div key={i} className="product-card">
            <div className="img"></div>
            <h4>{item.name}</h4>
            <p>${item.price}</p>
            <button>Sotib olish</button>
          </div>
        ))}
      </div>

      <div className="center">
        <button className="all-btn">Barchasini ko‘rish</button>
      </div>
    </div>
  );
}

export default Product;