import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import useAuth from './hooks/useAuth';
import { CartProvider } from './context/CartContext';

// Common Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import PurchaseRequest from './pages/PurchaseRequest';
import PurchaseSuccess from './pages/PurchaseSuccess';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import Inventory from './pages/admin/Inventory';
import AddProduct from './pages/admin/AddProduct';
import PurchaseRequestsAdmin from './pages/admin/PurchaseRequestsAdmin';
import EditProduct from './pages/admin/EditProduct';
import Sales from './pages/admin/Sales';

// Private Route Component
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  return children;
};

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/purchase-request/:id" element={<PurchaseRequest />} />
                <Route path="/purchase-success" element={<PurchaseSuccess />} />
                
                {/* Protected Routes (Require User Login) */}
                <Route path="/cart" element={
                  <PrivateRoute>
                    <Cart />
                  </PrivateRoute>
                } />
                <Route path="/checkout" element={
                  <PrivateRoute>
                    <Checkout />
                  </PrivateRoute>
                } />
                
                {/* Admin Routes */}
                <Route path="/admin" element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } />
                <Route path="/admin/inventory" element={
                  <AdminRoute>
                    <Inventory />
                  </AdminRoute>
                } />
                <Route path="/admin/add-product" element={
                  <AdminRoute>
                    <AddProduct />
                  </AdminRoute>
                } />
                <Route path="/admin/purchase-requests" element={
                  <AdminRoute>
                    <PurchaseRequestsAdmin />
                  </AdminRoute>
                } />
                <Route path="/admin/edit-product/:id" element={
                  <AdminRoute>
                    <EditProduct />
                  </AdminRoute>
                } />
                <Route path="/admin/sales" element={
                  <AdminRoute>
                    <Sales />
                  </AdminRoute>
                } />
                
                {/* 404 Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;