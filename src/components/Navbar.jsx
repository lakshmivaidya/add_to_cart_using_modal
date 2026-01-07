import React from "react";

const Navbar = ({ cartCount, openCart }) => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          FakeStore
        </h1>

        <button
          onClick={openCart}
          className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold hover:scale-105 transition"
        >
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;