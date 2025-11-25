import React,{useContext} from "react";
import { Link } from "lucide-react";
import {CartContent} from "../components/CartContent";
import cartItem from "../components/CartItem";
import { ShoppingCart,ArrowRight } from "lucide-react";

const Cart = () => {
  const {cart,getCartTotal,clearCart}=useContext(CartContent);
  if(cart.length === 0){
    return(
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingCart size={60} className="mx-auto text-gray-400 mb-6 " />
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/products" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg inline-block transition-colors">Continue Shopping</Link>
        </div>
      </div>
    )
  }
  return <div></div>;
};
export default Cart;
