import React, { useContext, useEffect, useState } from 'react'
import { useParams,Link } from 'react-router-dom'
import { getProductById } from '../data/products'
import CartContext from '../components/CartContext'
import { Star,ShoppingCart,ArrowLeft,Check } from 'lucide-react'
const ProductDetails = () => {
    const { id } = useParams();
    const product=getProductById(id);
    const {addToCart}=useContext(CartContext);
    const [quantity,setQuantity]=useState(1);
    const [showAddedMessage,setShowAddedMessage]=useState(false);

    useEffect(()=>{
        window.scrollTo(0,0)
    },[]);

    const handleAddToCart=()=>{
        if(product && product.inStock){
            for(let i=0;i<quantity;i++){
                addToCart(product);
            }
            setShowAddedMessage(true);
            setTimeout(()=>setShowAddedMessage(false),2000);
        }
    }

    const renderRating=(rating)=>{
        const stars=[];
        for(let i=0;i<=5;i++){
            stars.push(
                <Star key={i} size={18} className={i<=rating?"text-yellow-400 fill-yellow-400":"text-gray-300"}/>
            )
        }
        return stars;
    }

    if(!product){
        return(
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl fotn-bold mb-4">Product Not Found</h1>
                <p className="mb-8">The product you're looking for doesn't exist or has been removed.</p>
                <Link to="/products" className='text-blue-600 hover:text-blue-800 font-medium'><ArrowLeft className='inline mr-2' size={16}/>Back to Products</Link>
            </div>
        )
    }
  return (
    <div className='container mx-auto px-4 py-8'>
      <div className="mb-6">
        <Link to="/products" className='text-blue-600 hover:text-blue-800 font-medium'><ArrowLeft className='inline mr-2' size={16}/>Back to Products</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-4 rounded-lg shadow-md">
            <img src={product.image} alt={product.name} className='w-full h-auto object-contain rounded-md' />
        </div>

        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>

            <div className="flex items-center mb-4">{renderRating(product.rating)}
                <span className="text-gray-600 ml-2">({product.rating} rating
                    )</span>
            </div>

            <p className="text-2xl font-bold text-blue-600 mb-4">${product.price.toFixed(2)}</p>

            <div className="mb-6">
                <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${product.inStock?'bg-green-100 text-green-800':'bg-red-100 text-red-800'}`}>{product.inStock?'In Stock':'Out of Stock'}</span>
            </div>

            <p className="text-gray-700 mb-4">{product.description}</p>

            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
                <ul className="space-y-1">
                    {product.features.map((feature,index)=><li key={index} className="flex items-center"><Check className='text-green-500 mt-1 mr-2'/><span>{feature}</span></li>)}
                </ul>
            </div>

            {product.inStock &&(
                <div className="mb-6">
                    <div className="flex items-center mb-4">
                        <span className="mr-4">Quantity</span>
                        <div className="flex items-center border rounded">
                            <button onClick={()=>setQuantity(Math.max(1,quantity-1))} className='px-3 py-1 border-r'>-</button>
                            <span className="px-4 py-1">{quantity}</span><button onClick={()=>setQuantity(quantity+1)} className='px-3 py-1 border-l'>+</button>
                        </div>
                    </div>

                    <button onClick={handleAddToCart} className='flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg w-full transition-colors'>
                    <ShoppingCart size={20} className='mr-2'/>Add to Cart    
                    </button>

                    {showAddedMessage &&(
                        <div className="mt-3 bg-green-100 text-green-800 p-2 rounded-md text-center">Product added to the cart!</div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails;
