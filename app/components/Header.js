"use client";

import { useCart } from "../layout";
import { useState } from "react";

export default function Header() {
  const { cartCount } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-xl font-bold tracking-tight text-gray-500 cursor-pointer hover:opacity-80 transition">
          Shop<span className="text-blue-600">Now</span>
        </h1>

        <button className="relative cursor-pointer hover:opacity-80 transition" onClick={() => setOpen(true)}>
          <div className="flex items-center gap-2 text-gray-700">
            <span className="text-lg">🛒</span>
            <span className="font-medium">Cart</span>
          </div>

          <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        </button>
        {open && (
          <div className="flex flex-col fixed right-0 top-0 sm:w-80 w-[50%]  bg-white shadow-lg p-6">
            <h2 className="text-lg font-semibold">Your Cart</h2>
            <p className="mt-4">Items: {cartCount}</p>
            <button onClick={() => setOpen(false)} className="mt-4 w-full py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700">Close</button>
          </div>
        )}

      </div>
    </header>
  );
}