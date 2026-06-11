"use client";

import { useState, createContext, useContext } from "react";
import "./globals.css";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export default function RootLayout({ children }) {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <html lang="en">
      <body>
        <CartContext.Provider value={{ cartCount, addToCart }}>
          {children}
        </CartContext.Provider>
      </body>
    </html>
  );
}