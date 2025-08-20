import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ChevronLeft, ShoppingBag } from 'lucide-react';
import useCart from '../hooks/useCart';

const Cart = () => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    calculateSubtotal,
    calculateTax,
    calculateTotal 
  } = useCart();
  const navigate = useNavigate();
  
  const handleUpdateQuantity = (id, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      updateQuantity(id, newQuantity);
    }
  };
  
  const isEmpty = cartItems.length === 0;
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
      
      {isEmpty ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link 
            to="/shop" 
            className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <ChevronLeft className="mr-2 h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <ul className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <li key={item.id} className="p-6">
                    <div className="flex items-center">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                        <img
                          src={item.imageUrl || "/api/placeholder/80/80"}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      
                      <div className="ml-4 flex-1">
                        <div className="flex justify-between">
                          <h3 className="text-base font-medium text-gray-900">
                            <Link to={`/product/${item.id}`}>{item.name}</Link>
                          </h3>
                          <p className="ml-4 text-base font-medium text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        
                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                        <p className="mt-1 text-sm text-gray-500">SKU: {item.sku}</p>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center">
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                              className="p-1 rounded-full text-gray-600 hover:bg-gray-100"
                            >
                              <Minus className="h-5 w-5" />
                            </button>
                            
                            <span className="mx-2 text-gray-700">{item.quantity}</span>
                            
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                              className="p-1 rounded-full text-gray-600 hover:bg-gray-100"
                            >
                              <Plus className="h-5 w-5" />
                            </button>
                            
                            <span className="ml-4 text-sm text-gray-500">
                              ${item.price.toFixed(2)} each
                            </span>
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className="border-t border-gray-200 px-6 py-4 flex justify-between">
                <Link 
                  to="/shop" 
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500"
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Continue Shopping
                </Link>
                
                <button
                  onClick={clearCart}
                  className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-500"
                >
                  <Trash2 className="mr-1 h-4 w-4" />
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Order Summary</h2>
              </div>
              
              <div className="px-6 py-4 space-y-4">
                <div className="flex justify-between">
                  <p className="text-base text-gray-500">Subtotal</p>
                  <p className="text-base font-medium text-gray-900">
                    ${calculateSubtotal().toFixed(2)}
                  </p>
                </div>
                
                <div className="flex justify-between">
                  <p className="text-base text-gray-500">Tax (8%)</p>
                  <p className="text-base font-medium text-gray-900">
                    ${calculateTax().toFixed(2)}
                  </p>
                </div>
                
                <div className="flex justify-between border-t border-gray-200 pt-4">
                  <p className="text-lg font-medium text-gray-900">Total</p>
                  <p className="text-lg font-bold text-gray-900">
                    ${calculateTotal().toFixed(2)}
                  </p>
                </div>
                
                <div className="mt-6">
                  <button
                    onClick={() => navigate('/checkout')}
                    className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;