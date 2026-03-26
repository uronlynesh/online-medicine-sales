import React from 'react';
import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LocalPharmacy, Login, PersonAdd, Logout, 
  Dashboard, ChatBubble, CloudUpload, Store, MedicalServices
} from '@mui/icons-material';
import { useAppContext } from '../context/AppContext'; // <--- Import our Context!

function Navbar() {
  const navigate = useNavigate();
  
  // 1. Grab user data and logout function directly from Context
  const { user, logout } = useAppContext();
  
  // 2. Identify the exact role securely
  const isLoggedIn = user !== null;
  const isAdmin = user?.role === 'admin';
  const isPharmacist = user?.role === 'pharmacist';
  const isCustomer = !isAdmin && !isPharmacist; // Anyone who isn't staff is a customer/guest

  // 3. Logout Logic
  const handleLogout = () => {
    logout(); // Clears both Context and LocalStorage safely
    navigate('/login'); 
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: '#034f38', py: 1 }}>
      <Toolbar>
        {/* LOGO SECTION */}
        <LocalPharmacy sx={{ mr: 1, fontSize: 30, color: '#4caf50' }} />
        <Typography 
          variant="h5" 
          component={Link} 
          to="/" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 'bold', 
            color: 'white', 
            textDecoration: 'none',
            fontFamily: '"Playfair Display", serif',
            '&:hover': { opacity: 0.9 }
          }}
        >
          Wonder Health
        </Typography>
        
        {/* NAVIGATION LINKS */}
        <Stack direction="row" spacing={1} alignItems="center">
          
          {/* --- SCENARIO A: CUSTOMER OR GUEST --- */}
          {isCustomer && (
            <>
              <Button color="inherit" component={Link} to="/" sx={{ fontWeight: 'bold' }}>
                Home
              </Button>
              <Button color="inherit" component={Link} to="/products" startIcon={<Store />}>
                Shop
              </Button>
            </>
          )}

          {/* --- SCENARIO B: GUEST (NOT LOGGED IN) --- */}
          {!isLoggedIn && (
            <>
              <Button color="inherit" component={Link} to="/login" startIcon={<Login />}>
                Login
              </Button>
              <Button 
                variant="contained" 
                component={Link} 
                to="/register" 
                startIcon={<PersonAdd />}
                sx={{ 
                  bgcolor: 'white', 
                  color: '#034f38', 
                  fontWeight: 'bold',
                  '&:hover': { bgcolor: '#f0f0f0' }
                }}
              >
                Sign Up
              </Button>
            </>
          )}

          {/* --- SCENARIO C: LOGGED IN USER --- */}
          {isLoggedIn && (
            <>
              {/* 1. ADMIN ONLY LINKS */}
              {isAdmin && (
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/admin" 
                  startIcon={<Dashboard />}
                  sx={{ border: '1px solid rgba(255,255,255,0.3)', borderRadius: 2, mr: 1 }}
                >
                  Admin Panel
                </Button>
              )}

              {/* 2. PHARMACIST ONLY LINKS */}
              {isPharmacist && (
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/pharmacist" 
                  startIcon={<MedicalServices />}
                  sx={{ border: '1px solid rgba(255,255,255,0.3)', borderRadius: 2, mr: 1 }}
                >
                  Pharmacist Portal
                </Button>
              )}

              {/* 3. LOGGED-IN CUSTOMER ONLY LINKS */}
              {isCustomer && (
                <>
                  <Button color="inherit" component={Link} to="/consultation" startIcon={<ChatBubble />}>
                    Doctor
                  </Button>
                  <Button color="inherit" component={Link} to="/upload" startIcon={<CloudUpload />}>
                    Upload Rx
                  </Button>
                </>
              )}

              {/* 4. UNIVERSAL LOGOUT BUTTON */}
              <Button 
                color="inherit" 
                onClick={handleLogout} 
                startIcon={<Logout />}
                sx={{ 
                  ml: 1, 
                  bgcolor: 'rgba(255,255,255,0.1)',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } 
                }}
              >
                Logout
              </Button>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;