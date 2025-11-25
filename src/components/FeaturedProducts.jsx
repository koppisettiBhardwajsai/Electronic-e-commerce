import React from "react";
import ProductCard from "./ProductCard";
const FeaturedProducts=({products})=> {
  const featuredProducts=[...products].sort((a,b)=>b.rating-a.rating).slice(0,4);
  return <div className="py-10">
    <div className="container mx-auto px-4">
      <h2 className="text-2xl font-bold mb-2">Featured Products</h2>
      <p className="text-gray-600 mb-6">Our top-rated electronics just for you</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </div>;
}

export default FeaturedProducts;
