import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AppProvider } from './context/AppContext'; 
import ForgotPassword from './pages/ForgotPassword';
// Components
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import UploadPrescription from './pages/UploadPrescription';
import Checkout from './pages/CheckOut';
import AdminDashboard from './pages/AdminDashboard';
import Consultation from './pages/Consultation'; 
import PharmacistPortal from './pages/PharmacistPortal'; // <--- 1. NEW IMPORT

// Helper: Hides Navbar on Login/Register
function Layout({ children }) {
  const location = useLocation();
  const hideNavbar = ['/login', '/register'];
  const showNavbar = !hideNavbar.includes(location.pathname);
  return <>{showNavbar && <Navbar />}{children}</>;
}

// Protected Route (Logged In Users)
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// Admin Route (Admins Only)
const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || user.role !== 'admin') return <Navigate to="/home" replace />;
  return children;
};

// --- 2. NEW PHARMACIST SECURITY WRAPPER ---
const PharmacistRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || user.role !== 'pharmacist') return <Navigate to="/home" replace />;
  return children;
};

function App() {
  return (
    <AppProvider> 
      <CartProvider>
        <Router>
          <Layout>
            <Routes>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/register" element={<Register />} />

              {/* Customer Access */}
              <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/products/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/upload" element={<ProtectedRoute><UploadPrescription /></ProtectedRoute>} />
              <Route path="/consultation" element={<ProtectedRoute><Consultation /></ProtectedRoute>} />

              {/* --- 3. NEW PHARMACIST ROUTE --- */}
              <Route path="/pharmacist" element={<PharmacistRoute><PharmacistPortal /></PharmacistRoute>} />

              {/* Admin Access */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </AppProvider>
  );
}

export default App;