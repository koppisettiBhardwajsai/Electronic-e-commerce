export const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Audio",
    price: 199.99,
    image: "https://images.pexels.com/photos/3394665/pexels-photo-3394665.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Experience premium sound quality with these wireless headphones. Features active noise cancellation and 30-hour battery life.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Bluetooth 5.0",
      "Built-in microphone",
      "Comfortable over-ear design"
    ],
    inStock: true,
    rating: 4.8
  },
  {
    id: 2,
    name: "Ultra HD Smart TV 55\"",
    category: "TVs",
    price: 699.99,
    image: "https://images.pexels.com/photos/6782570/pexels-photo-6782570.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Crystal clear 4K display with smart features. Connect to your favorite streaming services with built-in WiFi.",
    features: [
      "4K Ultra HD Resolution",
      "Smart TV functionality",
      "HDR support",
      "3 HDMI ports",
      "Voice control compatible"
    ],
    inStock: true,
    rating: 4.5
  },
  {
    id: 3,
    name: "Professional Digital Camera",
    category: "Cameras",
    price: 849.99,
    image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Capture stunning photos and videos with this professional-grade digital camera. Perfect for photography enthusiasts.",
    features: [
      "24.2 Megapixel sensor",
      "4K video recording",
      "3-inch touchscreen display",
      "WiFi and Bluetooth connectivity",
      "Weather-sealed body"
    ],
    inStock: true,
    rating: 4.7
  },
  {
    id: 4,
    name: "Gaming Laptop",
    category: "Computers",
    price: 1299.99,
    image: "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "High-performance gaming laptop with dedicated graphics card and high refresh rate display.",
    features: [
      "Intel Core i7 processor",
      "16GB RAM",
      "512GB SSD",
      "NVIDIA RTX 3060 graphics",
      "144Hz display"
    ],
    inStock: false,
    rating: 4.6
  },
  {
    id: 5,
    name: "Wireless Bluetooth Speaker",
    category: "Audio",
    price: 79.99,
    image: "https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Portable wireless speaker with impressive sound quality and waterproof design.",
    features: [
      "360° sound",
      "Waterproof (IPX7)",
      "12-hour battery life",
      "Built-in microphone",
      "Bluetooth 5.0"
    ],
    inStock: true,
    rating: 4.4
  },
  {
    id: 6,
    name: "Smartphone 128GB",
    category: "Phones",
    price: 799.99,
    image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Latest smartphone model with high-resolution camera and all-day battery life.",
    features: [
      "6.5-inch AMOLED display",
      "128GB storage",
      "Triple camera system",
      "5G connectivity",
      "4500mAh battery"
    ],
    inStock: true,
    rating: 4.9
  },
  {
    id: 7,
    name: "Smart Watch",
    category: "Wearables",
    price: 249.99,
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Track your fitness and stay connected with this stylish smart watch.",
    features: [
      "Heart rate monitoring",
      "GPS tracking",
      "Water-resistant",
      "7-day battery life",
      "Smartphone notifications"
    ],
    inStock: true,
    rating: 4.3
  },
  {
    id: 8,
    name: "Wireless Earbuds",
    category: "Audio",
    price: 129.99,
    image: "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "True wireless earbuds with noise isolation and crystal clear sound.",
    features: [
      "Active noise cancellation",
      "5-hour battery life",
      "Wireless charging case",
      "Touch controls",
      "Water-resistant"
    ],
    inStock: true,
    rating: 4.6
  }
];


export const getCategories = () => {
  return [...new Set(products.map(product => product.category))];
};

export const getProductsByCategory = (category) => {
  if (category === "All") {
    return products;
  }
  return products.filter(product => product.category === category);
};

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const searchProducts = (query) => {
  return products.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase())
  );
};

