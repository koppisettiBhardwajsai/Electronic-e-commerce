import React from "react";
import { Link } from "react-router-dom";
import FeaturedProducts from "../components/FeaturedProducts";
import { products } from "../data/products";
import { Cpu, Headphones, Monitor, Smartphone } from "lucide-react";

const Home = () => {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-sky-500 text-4xl md:text-5xl font-bold mb-4">
            Welcome to ElectroShop
          </h1>
          <p className="text-indigo-400 text-xl mb-8 max-w-2xl mx-auto">
            Your one stop destination for all your electronic needs. From
            smartphones to laptops, we've got you covered.
          </p>
          <Link
            to="/products"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold oy-3 px-6 rounded-lg transition-colors inline-block"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Browse Categories
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            Find what you need by categories
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full inline-flex items-center justify-center mb-4">
                <Smartphone size={24} className="text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Phones</h3>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full inline-flex items-center justify-center mb-4">
                <Cpu size={24} className="text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Computers</h3>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full inline-flex items-center justify-center mb-4">
                <Headphones size={24} className="text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Audio</h3>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full inline-flex items-center justify-center mb-4">
                <Monitor size={24} className="text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">TVs</h3>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FeaturedProducts products={products} />

      <div className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">Special Offer</h2>
              <p className="text-lg mb-6">
                Get 15% off on all audio products. Use code
                <span className="font-bold text-orange-400">Electro10</span>
              </p>
              <Link
                to="/products"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors inline-block"
              >
                Shop Now
              </Link>
            </div>

            <div className="md:w-1/2">
              <img
                src="https://images.pexels.com/photos/3394665/pexels-photo-3394665.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Headphones"
                className="rounded-lg shadow-lg w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Why Choose ElectroShop
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            We offer the best shopping experience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <h3 className="text-xl font-semibold mb-2">Customer Support</h3>
              <p className="text-gray-600">
                Our support team is available 24/7 to assist you with any
                questions or issues.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                Shop with confidence with our secure payment methods and data
                protection.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">Free</div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Get free shipping on all orders over $50 and fast delivery to
                your doorstep.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-2">
            Subscribe to Our Newsletter
          </h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Get the latest updates on new products, special offers, and sales.
          </p>

          <form className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 py-3 px-4 rounded-l-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 py-3 px-6 rounded-r-lg font-semibold transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;
