import React from "react";

const CartModal = ({ cart, closeModal, removeFromCart }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-11/12 md:w-1/2 rounded-2xl p-6 animate-fadeIn">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button
            onClick={closeModal}
            className="text-xl text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-6">
            Cart is empty 🛒
          </p>
        ) : (
          <div className="space-y-4 max-h-72 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <span className="text-sm font-medium">
                  {item.title}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 font-semibold hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={closeModal}
          className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Close Cart
        </button>
      </div>
    </div>
  );
};

export default CartModal;