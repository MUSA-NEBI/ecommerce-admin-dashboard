import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Analytics from './pages/Analytics';
import Inventory from './pages/Inventory';
import Reviews from './pages/Reviews';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

// Store Pages
import Shop from './pages/store/Shop';
import ProductDetail from './pages/store/ProductDetail';
import Cart from './pages/store/Cart';
import Checkout from './pages/store/Checkout';
import OrderSuccess from './pages/store/OrderSuccess';
import StoreProfile from './pages/store/Profile';
import OrderHistory from './pages/store/OrderHistory';
import Login from './pages/store/Login';
import Register from './pages/store/Register';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Admin Routes - Protected and require admin role */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Dashboard /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/products" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Products /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/categories" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Categories /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/orders" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Orders /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customers" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Customers /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/analytics" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Analytics /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/inventory" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Inventory /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reviews" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Reviews /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Settings /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <Layout><Profile /></Layout>
                </ProtectedRoute>
              } 
            />

            {/* Store Routes - Public */}
            <Route path="/store" element={<Shop />} />
            <Route path="/store/product/:id" element={<ProductDetail />} />
            <Route path="/store/cart" element={<Cart />} />
            <Route path="/store/login" element={<Login />} />
            <Route path="/store/register" element={<Register />} />
            
            {/* Store Routes - Protected (require login) */}
            <Route 
              path="/store/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/store/order-success" 
              element={
                <ProtectedRoute>
                  <OrderSuccess />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/store/profile" 
              element={
                <ProtectedRoute>
                  <StoreProfile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/store/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/store/orders" 
              element={
                <ProtectedRoute>
                  <OrderHistory />
                </ProtectedRoute>
              } 
            />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
