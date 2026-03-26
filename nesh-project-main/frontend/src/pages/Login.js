import React, { useState } from 'react';
import { 
  Container, Paper, TextField, Button, Typography, Box, Grid, Link as MuiLink, Alert 
} from '@mui/material'; // Notice I added 'Alert' here!
import { LockOutlined } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom'; 
import { useAppContext } from '../context/AppContext'; // <--- 1. Import your context!

function Login() {
  const navigate = useNavigate();
  const { login } = useAppContext(); // <--- 2. Grab the real API function
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errorMsg, setErrorMsg] = useState(''); // <--- 3. State to hold backend errors

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // <--- 4. Make this function 'async'
  const handleSubmit = async (e) => { 
    e.preventDefault();
    setErrorMsg(''); // Clear any old errors when they try again
    
    // --- ASK THE BACKEND BOUNCER ---
    const result = await login(formData.email, formData.password);
    if (result.success === true) {
      // THE BACKEND SAID YES!
      const savedUser = JSON.parse(localStorage.getItem('user'));
      
      alert(`Welcome back, ${savedUser.name}!`);
      
      // --- THE NEW 3-ROLE REDIRECT LOGIC ---
      if (savedUser.role === 'admin') {
        navigate('/admin'); 
      } else if (savedUser.role === 'pharmacist') {
        navigate('/pharmacist'); // <--- Sends Pharmacists to their portal!
      } else {
        navigate('/home');       // <--- Sends Customers to the store
      }
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8, mb: 4 }}>
      <Paper elevation={6} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ p: 2, bgcolor: 'primary.main', borderRadius: '50%', mb: 2 }}>
          <LockOutlined sx={{ color: 'white' }} />
        </Box>
        
        <Typography component="h1" variant="h5" gutterBottom>
          Sign In
        </Typography>

        {/* --- SHOW ERROR MESSAGES HERE --- */}
        {errorMsg && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {errorMsg}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
          />
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5, bgcolor: '#2E7D32' }}
          >
            Sign In
          </Button>
          
          <Grid container>
            <Grid item xs>
              <MuiLink href="#" variant="body2" underline="hover">
                Forgot password?
              </MuiLink>
            </Grid>
            <Grid item>
              <MuiLink component={Link} to="/register" variant="body2" underline="hover">
                {"Don't have an account? Sign Up"}
              </MuiLink>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}

export default Login;