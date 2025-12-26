import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
const Home = () => {
  const [products, error, loading] = customeReactQuery("/api/products");
  if (error) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        <h1>Something went wrong</h1>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-black">
        <h1 className="animate-ping">Loading products...</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-10 pt-12">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Discover Amazing Products ✨
        </h1>
        <p className="text-gray-600 mt-2">Handpicked items just for you</p>
      </div>

      <ProductCard products={products} />
    </div>
  );
};

export default Home;

const customeReactQuery = (api) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(api);
        setProducts(res.data.data);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return [products, error, loading];
};
