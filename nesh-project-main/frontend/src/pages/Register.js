import React, { useState } from 'react';
import { 
  Container, Paper, TextField, Button, Typography, Box, Grid, Alert
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { PersonAdd } from '@mui/icons-material';
import { useAppContext } from '../context/AppContext'; // <--- 1. Import Context

function Register() {
  const navigate = useNavigate();
  const { register } = useAppContext(); // <--- 2. Grab the API function

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errorMsg, setErrorMsg] = useState(''); // <--- 3. State for errors

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => { // <--- 4. Make async
    e.preventDefault();
    setErrorMsg(''); // Clear old errors
    
    // Basic Validation
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    // Combine first and last name for the database
    const fullName = `${formData.firstName} ${formData.lastName}`;

    // --- REAL API CALL ---
    const result = await register(
      fullName, 
      formData.email.toLowerCase(), 
      formData.password, 
      'customer'
    );

    if (result.success === true) {
      alert('Account created successfully! Please login.');
      navigate('/login'); // Send to login
    } else {
      // Show backend error (e.g., "User already exists")
      setErrorMsg(result.message);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ p: 2, bgcolor: 'secondary.main', borderRadius: '50%', mb: 2 }}>
          <PersonAdd sx={{ color: 'white' }} />
        </Box>
        
        <Typography component="h1" variant="h5" gutterBottom>
          Create Account
        </Typography>

        {/* --- SHOW ERROR MESSAGES HERE --- */}
        {errorMsg && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {errorMsg}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="First Name"
                name="firstName"
                autoFocus
                value={formData.firstName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, bgcolor: '#2E7D32' }} 
          >
            Sign Up
          </Button>
          
          <Grid container justifyContent="flex-end">
            <Grid item>
              <Button component={Link} to="/login" sx={{ textTransform: 'none' }}>
                Already have an account? Sign in
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}

export default Register;