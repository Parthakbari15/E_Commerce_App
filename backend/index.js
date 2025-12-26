import express from "express";

const app = express();
const PORT = 3000;

// Dummy product list
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    category: "Audio",
    rating: 4.5,
    reviews: 1240,
    inStock: true,
    features: ["ANC", "40h Battery", "Bluetooth 5.3"],
    description:
      "Premium wireless headphones with active noise cancellation and long battery life.",
    image:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Rockerz_551_ANC_Pro.347_1.jpg?v=1737546044",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    category: "Wearables",
    rating: 4.3,
    reviews: 980,
    inStock: true,
    features: ["Heart Rate", "SpO2", "Sleep Tracking"],
    description:
      "Smart watch with health tracking and customizable watch faces.",
    image:
      "https://gourban.in/cdn/shop/files/Pulse.jpg?v=1749553994&width=2048",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1999,
    category: "Audio",
    rating: 4.2,
    reviews: 670,
    inStock: true,
    features: ["Deep Bass", "Water Resistant", "10h Playtime"],
    description:
      "Portable Bluetooth speaker with powerful sound and compact design.",
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?fm=jpg&q=60&w=3000",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 1499,
    category: "Accessories",
    rating: 4.4,
    reviews: 840,
    inStock: true,
    features: ["RGB Lighting", "High DPI", "Ergonomic Design"],
    description:
      "High precision gaming mouse designed for competitive gameplay.",
    image:
      "https://m.media-amazon.com/images/I/71vm32j2InL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 3499,
    category: "Accessories",
    rating: 4.6,
    reviews: 1120,
    inStock: true,
    features: ["Mechanical Keys", "RGB Backlight", "Anti-Ghosting"],
    description:
      "Durable mechanical keyboard with tactile keys and RGB lighting.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    id: 6,
    name: "Noise Cancelling Earbuds",
    price: 3999,
    category: "Audio",
    rating: 4.3,
    reviews: 930,
    inStock: true,
    features: ["ANC", "Fast Charging", "Touch Controls"],
    description:
      "Compact earbuds with active noise cancellation and immersive sound.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
  },
  {
    id: 7,
    name: "4K Action Camera",
    price: 8999,
    category: "Cameras",
    rating: 4.1,
    reviews: 420,
    inStock: true,
    features: ["4K Recording", "Waterproof", "Wide Angle"],
    description:
      "Action camera built for adventure with stunning 4K video quality.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAO5rbJVYn5-BWVjq_iUtN5MzvLpkQHUw7EA&s",
  },
  {
    id: 8,
    name: "Portable Power Bank",
    price: 1799,
    category: "Accessories",
    rating: 4.4,
    reviews: 1540,
    inStock: true,
    features: ["10000mAh", "Fast Charging", "Dual Output"],
    description: "Reliable power bank for charging devices on the go.",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7",
  },
  {
    id: 9,
    name: "Wireless Charger",
    price: 1299,
    category: "Accessories",
    rating: 4.0,
    reviews: 510,
    inStock: true,
    features: ["Fast Wireless Charge", "Slim Design", "Qi Certified"],
    description:
      "Convenient wireless charger with fast and safe charging support.",
    image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f7",
  },
  {
    id: 10,
    name: "Fitness Band",
    price: 2499,
    category: "Wearables",
    rating: 4.2,
    reviews: 760,
    inStock: true,
    features: ["Steps Tracking", "Heart Rate", "Sleep Monitor"],
    description: "Lightweight fitness band to track daily activity and health.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a",
  },
  {
    id: 11,
    name: "Laptop Stand",
    price: 1899,
    category: "Accessories",
    rating: 4.5,
    reviews: 680,
    inStock: true,
    features: ["Adjustable Height", "Aluminium Body", "Foldable"],
    description: "Ergonomic laptop stand for better posture and cooling.",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
  },
  {
    id: 12,
    name: "USB-C Hub",
    price: 2199,
    category: "Accessories",
    rating: 4.1,
    reviews: 390,
    inStock: true,
    features: ["HDMI", "USB 3.0", "PD Charging"],
    description: "Multi-port USB-C hub for enhanced connectivity.",
    image: "https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37",
  },
  {
    id: 13,
    name: "Smart Home Bulb",
    price: 999,
    category: "Smart Home",
    rating: 4.0,
    reviews: 860,
    inStock: true,
    features: ["App Control", "Voice Assistant", "RGB"],
    description: "Smart LED bulb with voice and app-based controls.",
    image: "https://images.unsplash.com/photo-1583336663277-620dc1996580",
  },
  {
    id: 14,
    name: "VR Headset",
    price: 12999,
    category: "Gaming",
    rating: 4.3,
    reviews: 310,
    inStock: true,
    features: ["Immersive VR", "Motion Sensors", "HD Display"],
    description: "Virtual reality headset for immersive gaming experiences.",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac",
  },
  {
    id: 15,
    name: "Webcam HD",
    price: 2799,
    category: "Accessories",
    rating: 4.2,
    reviews: 470,
    inStock: true,
    features: ["1080p", "Auto Focus", "Built-in Mic"],
    description: "HD webcam for video calls and online meetings.",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
  },
  {
    id: 16,
    name: "Desk LED Lamp",
    price: 1599,
    category: "Home",
    rating: 4.4,
    reviews: 530,
    inStock: true,
    features: ["Touch Control", "Brightness Levels", "Eye Care"],
    description:
      "Modern desk lamp with adjustable brightness and eye protection.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
  },
  {
    id: 17,
    name: "Smart Plug",
    price: 899,
    category: "Smart Home",
    rating: 4.1,
    reviews: 720,
    inStock: true,
    features: ["Remote Control", "Scheduling", "Voice Assistant"],
    description: "Smart plug to automate and control appliances remotely.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827",
  },
  {
    id: 18,
    name: "Gaming Controller",
    price: 3299,
    category: "Gaming",
    rating: 4.5,
    reviews: 650,
    inStock: true,
    features: ["Wireless", "Vibration Feedback", "Ergonomic"],
    description: "Wireless gaming controller with responsive controls.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT0uxSb13bcPFicH9vkGVU9j9BUu9foRSJbA&s",
  },
  {
    id: 19,
    name: "Mini Tripod",
    price: 699,
    category: "Accessories",
    rating: 4.0,
    reviews: 280,
    inStock: true,
    features: ["Flexible Legs", "Lightweight", "Universal Mount"],
    description: "Compact tripod for smartphones and small cameras.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRupSRdpBrUjqHZH7zv2QVR5p8ar5z5zGzwBQ&s",
  },
  {
    id: 20,
    name: "Smart Door Bell",
    price: 6499,
    category: "Smart Home",
    rating: 4.3,
    reviews: 360,
    inStock: true,
    features: ["Live Video", "Motion Detection", "Two-Way Audio"],
    description: "Smart doorbell with live video streaming and alerts.",
    image: "https://images.unsplash.com/photo-1580894908361-967195033215",
  },
];

// API
app.get("/api/products", (req, res) => {
  setTimeout(() => {
    if (req.query.search) {
      const filteredProducts = products.filter((product) =>
        product.name.includes(req.query.search)
      );
      res.status(200).json({
        success: true,
        message: "Product list fetched successfully",
        data: filteredProducts,
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "Product list fetched successfully",
      data: products,
    });
  }, 1500);
});

//Product details api
app.get("/api/products/:id", (req, res) => {
  setTimeout(() => {
    const productId = Number(req.params.id);

    const product = products.find((p) => p.id === productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product details fetched successfully",
      data: product,
    });
  }, 1500);
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
