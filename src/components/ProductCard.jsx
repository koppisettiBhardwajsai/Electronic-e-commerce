import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import CartContext from "./CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const renderRating = (rating) => {
    const stars = [];
    for (let i = 0; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          className={
            i <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }
        />
      );
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {!product.inStock && (
            <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 text-sm">
              Out of Stock
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center mb-2">
            {renderRating(product.rating)}
            <span className="text-sm text-gray-600 ml-1">
              ({product.rating})
            </span>
          </div>

          <p className="text-xl font-bold text-gray-900 mb-2">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {product.description}
          </p>

          <button onClick={handleAddToCart} disabled={!product.inStock} className={`w-full flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium ${product.inStock?"bg-blue-600 text-white hover:bg-blue-700":"bg-gray-300 text-gray-500 cursor-not-allowed"} transition-colors`}><ShoppingCart size={18} className="mr-2"/>{product.inStock?"Add to Cart":"Out of Stock"}</button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;