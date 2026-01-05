import React from "react";

const Navbar = ({ cartCount, openCart }) => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white">
          FakeStore
        </h1>

        <button
          onClick={openCart}
          className="bg-white text-indigo-600 px-5 py-2 rounded-full font-semibold hover:scale-105 transition"
        >
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;