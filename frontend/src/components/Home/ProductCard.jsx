import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";

const ProductCard = ({ products }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((p) => {
        const isInCart = cartItems.some((item) => item.id === p.id);

        return (
          <div
            key={p.id}
            onClick={() => navigate(`/product/${p.id}`)}
            className="bg-white rounded-2xl shadow-xl p-4 transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover rounded-xl"
            />

            <div className="mt-3">
              <h3 className="text-lg font-semibold text-gray-800">{p.name}</h3>

              <p className="text-green-600 font-bold mt-1">₹ {p.price}</p>

              {isInCart ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/cart");
                  }}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition"
                >
                  Go to Cart
                </button>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(addToCart(p));
                  }}
                  className="mt-3 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductCard;
