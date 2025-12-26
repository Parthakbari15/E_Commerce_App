import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <nav className="w-full sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black">🛍️ ShopEase</h1>

        <ul className="flex gap-6 text-sm font-medium text-gray-700">
          <li
            onClick={() => navigate("/")}
            className="hover:text-black cursor-pointer"
          >
            Home
          </li>
          <li
            onClick={() => navigate("/cart")}
            className="relative hover:text-black cursor-pointer"
          >
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </li>
          <li
            onClick={() => navigate("/profile")}
            className="hover:text-black cursor-pointer"
          >
            Profile
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
