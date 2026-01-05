import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col">
      <div className="p-4 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain"
        />
      </div>

      <div className="px-4 pb-4 flex flex-col flex-grow">
        <h2 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-lg font-bold text-indigo-600 mb-4">
          ${product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-auto bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;