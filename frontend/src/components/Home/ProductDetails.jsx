import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addToCart } from "../../redux/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, loading, error] = customeProductDetailsQuery(
    `/api/products/${id}`,
    id
  );

  // 👇 cart items from redux
  const cartItems = useSelector((state) => state.cart.items);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading product...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Product not found
      </div>
    );
  }
  const isInCart = cartItems.some((item) => item.id === product.id);

  return (
    <div className="min-h-screen  p-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-xl text-black "
      >
        ← Back
      </button>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-xl"
        />

        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <p className="text-green-600 text-2xl font-semibold mt-2">
            ₹ {product.price}
          </p>

          <p className="mt-4 text-gray-600">{product.description}</p>

          <div className="mt-4">
            <p className="font-medium">Category: {product.category}</p>
            <p className="font-medium">
              Rating: ⭐ {product.rating} ({product.reviews} reviews)
            </p>
            <p className="font-medium">
              Status:{" "}
              <span
                className={product.inStock ? "text-green-600" : "text-red-600"}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </p>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Features</h3>
            <ul className="list-disc list-inside text-gray-700">
              {product.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          {/* 🔥 Conditional Button */}
          {isInCart ? (
            <button
              onClick={() => navigate("/cart")}
              className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700"
            >
              Go to Cart
            </button>
          ) : (
            <button
              onClick={() => dispatch(addToCart(product))}
              className="mt-6 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

const customeProductDetailsQuery = (api, id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(api);
        setProduct(res.data.data);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);
  return [product, loading, error];
};
