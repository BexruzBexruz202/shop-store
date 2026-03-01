import React from "react";
import "./Footer.scss";

function Footer() {
  return (
    <div className="footer">
      <div className="container footer-grid">
        <div>
          <h3>BrandLogo</h3>
          <p>Biz ijtimoiy tarmoqlarda</p>
        </div>

        <div>
          <h4>Aloqa</h4>
          <p>+998 90 777 77 77</p>
        </div>

        <div>
          <h4>Haqqimizda</h4>
          <p>Bizning maqsadimiz</p>
        </div>

        <div>
          <h4>Savol berish</h4>
          <input placeholder="Email" />
          <button>Yuborish</button>
        </div>
      </div>

      <div className="copyright">
        2024 © BrandLogo
      </div>
    </div>
  );
}

export default Footer;