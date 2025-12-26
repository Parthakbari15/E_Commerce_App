import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">🛒 Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen  p-10">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 border-b py-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-green-600 font-bold">
                ₹ {item.price}
              </p>

              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="px-3 py-1 border rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => dispatch(increaseQty(item.id))}
                  className="px-3 py-1 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))}

        {/* Summary */}
        <div className="mt-6 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            Total: ₹ {total}
          </h2>

          <div className="flex gap-4">
            <button
              onClick={() => dispatch(clearCart())}
              className="px-4 py-2 border rounded"
            >
              Clear Cart
            </button>
            <button
              className="px-6 py-2 bg-black text-white rounded"
              onClick={() => alert("Order Placed Successfully 🎉")}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
