import React from "react";
import Navbar from "./Navbar/Navbar";
import Laptop from "./Laptop/Laptop";
import Chegirmalar from "./Chegirmalar-block/Chegirmalar";
import Mahsulot from "./YangiMahsulotlar/Mahsulot";
import Product from "./Product/Product";
import Footer from "./Footer/Footer";
import "./App.scss";

function App() {
  return (
    <>
      <Navbar />
      <Laptop />
      <Chegirmalar />
      <Mahsulot />
      <Product />
      <Footer />
    </>
  );
}

export default App;