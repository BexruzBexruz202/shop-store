import React from "react";
import "./Navbar.scss";

function Navbar() {
  return (
    <>
      <div className="topbar">
        Buyurtmalaringizni bepul yetkazib beramiz – eshigigacha!
      </div>

      <div className="navbar container">
        <h2 className="logo">BrandLogo</h2>

        <ul className="nav-links">
          <li>Bosh sahifa</li>
          <li>Katalog</li>
          <li>Haqqimizda</li>
          <li>Aloqa</li>
        </ul>

        <div className="nav-actions">
          <input type="text" placeholder="Nimani qidiryapsiz?" />
          <button>Akkauntga kirish</button>
        </div>
      </div>
    </>
  );
}

export default Navbar;