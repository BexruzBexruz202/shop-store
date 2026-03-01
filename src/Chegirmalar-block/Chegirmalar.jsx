import React from "react";
import "./Chegirmalar.scss";

function Chegirmalar() {
  const products = [
    { name: "HAVIT HV-G92 Gamepad", price: 120, old: 160 },
    { name: "S-Series Comfort Chair", price: 375, old: 400 },
    { name: "IPS LCD Gaming Monitor", price: 370, old: 400 }
  ];

  return (
    <div className="chegirmalar container">
      <h2>Yangi chegirmalar</h2>

      <div className="chegirmalar-grid">
        {products.map((item, i) => (
          <div key={i} className="card">
            <div className="img"></div>
            <h4>{item.name}</h4>
            <div className="price">
              <span className="new">${item.price}</span>
              <span className="old">${item.old}</span>
            </div>
            <button>Sotib olish</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chegirmalar;