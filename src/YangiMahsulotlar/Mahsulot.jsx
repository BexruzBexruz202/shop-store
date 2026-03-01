import React from "react";
import "./Mahsulot.scss";
import ps from "../assets/laptop_image_3.png";

function Mahsulot() {
  return (
    <div className="yangi container">
      <h2>Yangi mahsulotlar</h2>

      <div className="yangi-grid">
        <div className="big-card">
          <div className="overlay">
            <h3>PlayStation 5</h3>
            <button>Shop Now</button>
          </div>
        </div>

        <div className="small-grid">
          <div className="small-card">Women's Collections</div>
          <div className="small-card">Speakers</div>
          <div className="small-card">Perfume</div>
        </div>
      </div>
    </div>
  );
}

export default Mahsulot;