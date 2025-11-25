import React,{useEffect, useState} from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import { getCategories, products, searchProducts } from "../data/products";
const ProductPage = () => {
  const [filteredProducts,setFilteredProducts]=useState(products);
  const [selectedCategory,setSelectedCategory]=useState('All');
  const categories=getCategories();
  const location=useLocation();
  useEffect(()=>{
    const queryparams=new URLSearchParams(location.search);
    const searchQuery=queryparams.get("q");

    if(searchQuery){
      setFilteredProducts(searchProducts(searchQuery));
      setSelectedCategory("");
    }else{
      handleCategorySelect(selectedCategory);
    }
  },[location.search]);

  const handleCategorySelect=(category)=>{
    setSelectedCategory(category);
    setFilteredProducts(getProductsByCategory(category));
  }
  return <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-6">Our Products</h1>

    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelectCategory={handleCategorySelect}/>

        <div className="border-t border-gray-200 pt-4 mt-4">
          <h2 className="text-xl font-bold mb-3">Price Range</h2>
          <div className="space-y-2">
            <label className="flex items-center"><input type="checkbox" className="form-checkbox text-blue-600 h-4 w-4"/>
            <span className="ml-2 text-gray-700">Under $100</span>
            </label>
            <label className="flex items-center"><input type="checkbox" className="form-checkbox text-blue-600 h-4 w-4"/>
            <span className="ml-2 text-gray-700">$100 - $500</span>
            </label>
            <label className="flex items-center"><input type="checkbox" className="form-checkbox text-blue-600 h-4 w-4"/>
            <span className="ml-2 text-gray-700">$500 - $1000</span>
            </label>
            <label className="flex items-center"><input type="checkbox" className="form-checkbox text-blue-600 h-4 w-4"/>
            <span className="ml-2 text-gray-700">Over $1000</span>
            </label>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 mt-4">
          <h2 className="text-xl font-bold mb-3">Availability</h2>
          <div className="space-y-2">
            <label  className="flex items-center"><input type="checkbox" className="form-checkbox text-blue-600 h-4 w-4" />
            <span className="ml-2 text-gray-700">In Stock Only</span>
            </label>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3">
        {filteredProducts.length===0?(
          <div className="text-center py-8">
            <p className="text-gray-600 text-lg">No products found. Try different category or search term.</p>
          </div>
        ):(
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">{filteredProducts.map(product=>(<ProductCard key={product.id} product={product}/>))}</div>
        )}
      </div>
    </div>
  </div>;
};

export default ProductPage;
