import React from "react";
import "./Laptop.scss";
import laptop from "../assets/laptop_image.png";

function Laptop() {
  const categories = [
    "Telefon",
    "Kompyuter",
    "Aqlli soatlar",
    "Kamera",
    "Quloqchinlar",
    "Aksessuarlar"
  ];

  return (
    <div className="container">
      <div className="hero">
        <div className="hero-text">
          <h1>New Laptop</h1>
          <p>Lorem ipsum dolor sit amet consectetur.</p>
          <button>Sotib olish</button>
        </div>
      </div>

      <div className="categories">
        <h2>Kataloglar</h2>
        <div className="category-grid">
          {categories.map((item, i) => (
            <div key={i} className="category-card">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Laptop;