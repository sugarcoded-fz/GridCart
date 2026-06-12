"use client";

import { useState } from "react";
import { useCart } from "../layout";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
      
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.title}</h3>

        <p className="text-blue-600 font-bold">
          ${product.price.toFixed(2)}
        </p>

        <button
          onClick={handleAdd}
          className={`mt-4 w-full py-2 rounded-lg text-white transition
            ${added ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}