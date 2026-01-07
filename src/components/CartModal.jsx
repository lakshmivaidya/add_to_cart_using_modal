import React from "react";

const CartModal = ({ cart, closeModal, removeFromCart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 rounded-xl p-6 animate-fadeIn">
        
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl sm:text-2xl font-bold">Your Cart</h2>
          <button onClick={closeModal} className="text-xl">✕</button>
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-6">
            Cart is empty 🛒
          </p>
        ) : (
          <>
            <div className="space-y-4 max-h-72 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-semibold line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-indigo-600 font-bold">
                      ${item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-4 border-t pt-4">
              <span className="font-semibold text-lg">
                Total Price:
              </span>
              <span className="font-bold text-lg text-indigo-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </>
        )}

        <button
          onClick={closeModal}
          className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Close Cart
        </button>
      </div>
    </div>
  );
};

export default CartModal;