import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';

import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import NotFound from './pages/NotFound';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import Orders from './pages/buyer/Orders';
import OrderDetail from './pages/buyer/OrderDetail';
import Profile from './pages/buyer/Profile';
import Addresses from './pages/buyer/Addresses';
import Wishlist from './pages/buyer/Wishlist';

import SellerDashboard from './pages/seller/Dashboard';
import SellerProducts from './pages/seller/Products';
import ProductForm from './pages/seller/ProductForm';
import SellerOrders from './pages/seller/SellerOrders';

import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/Categories';

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Buyer */}
      <Route path="/cart" element={<ProtectedRoute roles={['buyer']}><Cart /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute roles={['buyer']}><Checkout /></ProtectedRoute>} />
      <Route path="/order-success" element={<ProtectedRoute roles={['buyer']}><OrderSuccess /></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute roles={['buyer']}><Orders /></ProtectedRoute>} />
      <Route path="/orders/:id" element={<ProtectedRoute roles={['buyer', 'seller', 'admin']}><OrderDetail /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute roles={['buyer']}><Profile /></ProtectedRoute>} />
      <Route path="/profile/addresses" element={<ProtectedRoute roles={['buyer']}><Addresses /></ProtectedRoute>} />
      <Route path="/wishlist" element={<ProtectedRoute roles={['buyer']}><Wishlist /></ProtectedRoute>} />

      {/* Seller */}
      <Route path="/seller/dashboard" element={<ProtectedRoute roles={['seller']}><SellerDashboard /></ProtectedRoute>} />
      <Route path="/seller/products" element={<ProtectedRoute roles={['seller']}><SellerProducts /></ProtectedRoute>} />
      <Route path="/seller/products/new" element={<ProtectedRoute roles={['seller']}><ProductForm /></ProtectedRoute>} />
      <Route path="/seller/products/:id/edit" element={<ProtectedRoute roles={['seller']}><ProductForm /></ProtectedRoute>} />
      <Route path="/seller/orders" element={<ProtectedRoute roles={['seller']}><SellerOrders /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute roles={['admin']}><AdminOrders /></ProtectedRoute>} />
      <Route path="/admin/products" element={<ProtectedRoute roles={['admin']}><AdminProducts /></ProtectedRoute>} />
      <Route path="/admin/categories" element={<ProtectedRoute roles={['admin']}><AdminCategories /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
