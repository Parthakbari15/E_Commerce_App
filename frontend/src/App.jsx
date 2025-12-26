import Home from "./components/Home/Home";
import Navbar from "./components/Home/Navbar";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/Cart/Cart";
import Profile from "./components/Profile/Profile";
import ProductDetails from "./components/Home/ProductDetails";
const App = () => {
  return (
    <div className="min-h-screen w-screen bg-linear-to-br from-purple-300 via-pink-300 to-blue-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default App;
