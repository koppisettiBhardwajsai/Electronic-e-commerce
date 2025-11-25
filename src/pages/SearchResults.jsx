import React, { useEffect, useState } from 'react'
import { useLocation,Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { searchProducts } from '../data/products'
import { Search,ArrowLeft } from 'lucide-react'
const SearchResults = () => {
    const location=useLocation();
    const [searchquery,setSearchQuery]=useState('');
    const [results,setResults]=useState([]);

    useEffect(()=>{
        const queryparams=new URLSearchParams(location.search);
        const query=queryparams.get('q');
        if(query){
            setSearchQuery(query);
            setResults(searchProducts(query));
        }
    },[location.search]);

    const handleSearch=()=>{
        e.preventDefault();
        if(searchquery.trim()){
            window.location.href=`/search?q=${encodeURIComponent(searchquery)}`;
        }
    }

  return (
    <div className='container mx-auto px-4 py-8'>
        <div className="mb-6">
            <Link to="/" className='text-blue-600 hover:text-blue-800 flex items-center'><ArrowLeft size={16}/>Back to home</Link>
        </div>
      
      <h1 className="text-3xl font-bold mb-6">Search results</h1>

      <div className="mb-8">
        <form onSubmit={handleSearch} className='flex max-w-md'><input type="text" placeholder='Search Products... ' className='flex-1 border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' value={searchquery} onChange={(e)=>setSearchQuery(e.target.value)} />
        <button type="submit" className='bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors'><Search size={20}/></button>
        </form>
      </div>

      <p className='mb-6 text-gray-600'>Found {results.length} results for "{searchquery}"</p>

      {results.length>0?(
        <div className="grid grid-cols-1 sm:grid-cols-2 lg-grid-cols-3 xl:grid-cols-4 gap-6">{results.map(product=>(
          <ProductCard key={product.id} product={product} />
        ))}</div>
      ):(
        <div className="text-center py-16 bg-gray-50 rounded-lg ">
          <Search size={48} className='mx-auto text-gray-400 mb-4' />
          <h2 className="text-2xl font-bold mb-2">No results found</h2>
          <p className="text-gray-600 mb-6">We couldn't find any products matching your search.</p>
          <p className="text-gray-600 mb-6">Try using different keywords or browsing our categories.</p>
          <Link to="/products" className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg inline-block transition-colors'>Browse All Products</Link>
        </div>
      )}
    </div>
  )
}

export default SearchResults;
