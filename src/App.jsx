
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./Home";
import Bag from "./pages/Bag";
import ProductDetails from "./pages/ProductDetails";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/bag" element={<Bag />} />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
