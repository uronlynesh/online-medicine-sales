import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Alert } from '@mui/material';
import { LockReset } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';

function ForgotPassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', secretKey: '', newPassword: '' });
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();

      if (response.ok) {
        setMessage({ text: "Password reset successful! Redirecting...", type: 'success' });
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setMessage({ text: data.msg, type: 'error' });
      }
    } catch (error) {
      setMessage({ text: "Could not connect to server.", type: 'error' });
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 4 }}>
      <Paper elevation={6} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ p: 2, bgcolor: '#ef6c00', borderRadius: '50%', mb: 2 }}>
          <LockReset sx={{ color: 'white' }} />
        </Box>
        
        <Typography component="h1" variant="h5" gutterBottom>
          Reset Password
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
          Please enter the Secret Reset Key provided by your Pharmacy Administrator.
        </Typography>

        {message.text && (
          <Alert severity={message.type} sx={{ width: '100%', mb: 2 }}>
            {message.text}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal" required fullWidth label="Email Address" name="email"
            type="email" value={formData.email} onChange={handleChange}
          />
          <TextField
            margin="normal" required fullWidth label="Secret Reset Key" name="secretKey"
            type="text" value={formData.secretKey} onChange={handleChange}
            helperText="Hint: wonderhealth2026"
          />
          <TextField
            margin="normal" required fullWidth label="New Password" name="newPassword"
            type="password" value={formData.newPassword} onChange={handleChange}
          />
          
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.5, bgcolor: '#ef6c00', '&:hover': { bgcolor: '#e65100' } }}>
            Secure Reset
          </Button>

          <Button fullWidth component={Link} to="/login" sx={{ textTransform: 'none' }}>
            Back to Login
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default ForgotPassword;