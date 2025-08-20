import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import { ShoppingCart, Menu, X, User, Package, BarChart2, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-black text-white shadow-2xl border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center group">
              <Package className="h-8 w-8 mr-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xl group-hover:text-gray-300 transition-colors">Global Holdings</span>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:ml-6 md:flex md:space-x-4">
              <Link 
                to="/" 
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-white"
              >
                Home
              </Link>
              <Link 
                to="/shop" 
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-white"
              >
                Shop
              </Link>
              <a 
                href="https://heyzine.com/flip-book/1ccf79682d.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-white"
              >
                Catalog
              </a>
            </div>
          </div>
          
          {/* Right Side Nav Items */}
          <div className="hidden md:flex items-center space-x-2">
            {user ? (
              <>
                {isAdmin() && (
                  <Link 
                    to="/admin" 
                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all flex items-center border border-transparent hover:border-white"
                  >
                    <BarChart2 className="h-5 w-5 mr-1" />
                    Dashboard
                  </Link>
                )}
                
                <Link 
                  to="/cart" 
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all relative border border-transparent hover:border-white"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-white text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
                
                <div className="px-3 py-2 rounded-md text-sm font-medium border border-gray-700">
                  <span className="mr-2 text-gray-300">Welcome, {user.name}</span>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium bg-gray-800 hover:bg-white hover:text-black transition-all flex items-center border border-gray-600 hover:border-white"
                >
                  <LogOut className="h-5 w-5 mr-1" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-gray-800 hover:bg-white hover:text-black transition-all flex items-center border border-gray-600 hover:border-white"
                >
                  <User className="h-5 w-5 mr-1" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-md text-sm font-medium bg-white text-black hover:bg-black hover:text-white transition-all border border-white hover:border-gray-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            {user && (
              <Link to="/cart" className="px-2 relative mr-2 hover:bg-white hover:text-black rounded transition-all">
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white hover:text-black focus:outline-none transition-all border border-transparent hover:border-gray-300"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-gray-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-gray-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <a
              href="https://heyzine.com/flip-book/1ccf79682d.html"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white hover:text-black transition-all border border-transparent hover:border-gray-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Catalog
            </a>
            
            {user ? (
              <>
                {isAdmin() && (
                  <Link
                    to="/admin"
                    className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white hover:text-black transition-all flex items-center border border-transparent hover:border-gray-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <BarChart2 className="h-5 w-5 mr-1" />
                    Dashboard
                  </Link>
                )}
                
                <div className="px-3 py-2 text-sm font-medium border border-gray-700 rounded-md bg-gray-800">
                  <span className="text-gray-300">Welcome, {user.name}</span>
                </div>
                
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium bg-gray-800 hover:bg-white hover:text-black transition-all flex items-center border border-gray-600 hover:border-gray-300"
                >
                  <LogOut className="h-5 w-5 mr-1" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md text-base font-medium hover:bg-white hover:text-black transition-all flex items-center border border-transparent hover:border-gray-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="h-5 w-5 mr-1" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 rounded-md text-base font-medium bg-white text-black hover:bg-black hover:text-white transition-all border border-white hover:border-gray-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;