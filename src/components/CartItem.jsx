import React,{useContext} from 'react'
import { Link } from 'react-router-dom'
import { Plus,Minus,Trash2 } from 'lucide-react';
import {CartContext} from './CartContext';

const CartItem = ({item}) => {

    const {updateQuantity,removeFromCart}=useContext(CartContext);

    const handleIncrease=()=>{
        updateQuantity(item.id,item.quantity+1);
    }

    const handleDecrease=()=>{
        if(item.quantity>1)
        updateQuantity(item.id,item.quantity-1);
    }

    const handleRemove=()=>{
        removeFromCart(item.id);
    }
  return (
    <div className='flex flex-col sm:flex-row items-center border-b border-gray-200 py-4 '>
      <div className="w-full sm:w-24 h-24 mb-4 sm:mb-0"><img src={item.image} alt={item.name} className="w-full h-full objecct-cover rounded" />
      </div>

      <div className="felx-1 px-4">
        <Link to={`/product/${item.id}`} className='text-lg font-semibold text-blue-600 hover:text-blue-800'>{item.name}</Link>
        <p className="text-gray-600 text-sm">${item.price.toFixed(2)}</p>
      </div>

      <div className="flex items-center mt-4 sm:mt-0">
        <button className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors" onClick={handleDecrease} disabled={item.quantity<=1}><Minus size={16}/></button>

        <span className="mx-3 w-8 text-center">{item.quantity}</span>

        <button className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors" onClick={handleIncrease} ><Plus size={16}/></button>
      </div>

      <div className="w-24 text-right mt-4 sm:mt-0">
        <p className="font-semibold">${(item.price*item.quantity).toFixed(2)}</p>
      </div>

      <button onClick={handleRemove} className="ml-4 p-2 text-red-500 hover:text-red-700 transition-colors"><Trash2 size={20}/></button>
    </div>
  )
}

export default CartItem;
