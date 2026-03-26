import React, { useState } from 'react';
import { 
  Container, Paper, Stepper, Step, StepLabel, Button, Typography, 
  TextField, Grid, Box, Divider, List, ListItem, ListItemText 
} from '@mui/material';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const steps = ['Shipping Address', 'M-Pesa Payment', 'Review Your Order'];

function Checkout() {
  const navigate = useNavigate();
  const { cart, getTotal, clearCart } = useCart();
  const { orders, setOrders, products, setProducts } = useAppContext();
  
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [shippingData, setShippingData] = useState({ fullName: '', phone: '', address: '', city: '' });
  const [mpesaNumber, setMpesaNumber] = useState(''); // Simplified state just for M-Pesa

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleShippingChange = (e) => setShippingData({ ...shippingData, [e.target.name]: e.target.value });

  const handlePlaceOrder = async () => {
    setIsProcessing(true); 

    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      customer: shippingData.fullName,
      phone: shippingData.phone,
      address: `${shippingData.address}, ${shippingData.city}`,
      paymentMethod: `M-Pesa (${mpesaNumber})`,
      items: cart.map(item => `${item.quantity}x ${item.brand_name || item.name}`).join(', '),
      total: getTotal(),
      status: 'Pending'
    };

    // TRIGGER THE REAL M-PESA DARAJA PUSH!
    try {
      const response = await fetch('http://localhost:5000/api/payment/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          phone: mpesaNumber, 
          amount: getTotal() 
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Check your phone! An M-Pesa prompt has been sent to enter your PIN.");
      } else {
        alert(`Payment failed: ${data.error || 'Please check the phone number format.'}`);
        setIsProcessing(false);
        return; 
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Could not connect to the payment server. Make sure your Node.js backend is running!");
      setIsProcessing(false);
      return;
    }
// 3. SEND ORDER TO PHARMACIST AND DEDUCT INVENTORY
    if (setOrders) {
      setOrders([newOrder, ...(orders || [])]);
    }

    if (products && setProducts) {
      const updatedProducts = products.map(p => {
        // Check if this specific medicine is in the user's cart
        const purchasedItem = cart.find(item => item.product_id === p.product_id);
        if (purchasedItem) {
          // If it is, subtract the amount they bought from the stock!
          return { ...p, stock: p.stock - purchasedItem.quantity };
        }
        return p; // Otherwise, leave the stock alone
      });
      setProducts(updatedProducts); // Save the new inventory
    }
    // Clean up and redirect
    if(clearCart) clearCart(); 
    setIsProcessing(false);
    alert("Order Placed Successfully! The Pharmacist is reviewing it now.");
    navigate('/home');
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField required name="fullName" label="Full Name" fullWidth value={shippingData.fullName} onChange={handleShippingChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField required name="phone" label="Delivery Phone Number" fullWidth value={shippingData.phone} onChange={handleShippingChange} placeholder="e.g. 0712 345 678" />
            </Grid>
            <Grid item xs={12}>
              <TextField required name="address" label="Delivery Address (Estate/Building)" fullWidth value={shippingData.address} onChange={handleShippingChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField required name="city" label="City/Town" fullWidth value={shippingData.city} onChange={handleShippingChange} />
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Box sx={{ maxWidth: 500, mx: 'auto', textAlign: 'center', py: 3 }}>
            <Typography variant="h6" gutterBottom color="success.main" fontWeight="bold">
              Lipa na M-Pesa
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              Enter your Safaricom number below. A secure prompt will be sent directly to your phone to authorize the payment of Ksh {getTotal().toFixed(2)}.
            </Typography>
            <TextField 
              required 
              label="M-Pesa Phone Number" 
              fullWidth 
              placeholder="e.g., 0712 345 678 or 2547..." 
              value={mpesaNumber} 
              onChange={(e) => setMpesaNumber(e.target.value)} 
              color="success" 
              autoFocus
              sx={{ mb: 2 }}
            />
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Order Summary</Typography>
            <List disablePadding>
              {cart.map((product) => (
                <ListItem key={product.product_id || product.id} sx={{ py: 1, px: 0 }}>
                  <ListItemText primary={product.brand_name || product.name} secondary={`Quantity: ${product.quantity}`} />
                  <Typography variant="body2">Ksh {((product.selling_price || product.price) * product.quantity).toFixed(2)}</Typography>
                </ListItem>
              ))}
              <Divider sx={{ my: 1 }} />
              <ListItem sx={{ py: 1, px: 0 }}>
                <ListItemText primary="Total" />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#2E7D32' }}>Ksh {getTotal().toFixed(2)}</Typography>
              </ListItem>
            </List>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={12} sm={6}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Shipping To:</Typography>
                <Typography gutterBottom>{shippingData.fullName}</Typography>
                <Typography gutterBottom>{shippingData.address}, {shippingData.city}</Typography>
                <Typography gutterBottom color="primary">Phone: {shippingData.phone}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Payment Details:</Typography>
                <Typography gutterBottom fontWeight="bold" color="success.main">M-Pesa Mobile Money</Typography>
                <Typography gutterBottom color="text.secondary">Number: {mpesaNumber}</Typography>
              </Grid>
            </Grid>
          </Box>
        );
      default: return null;
    }
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>Your cart is empty!</Typography>
        <Button variant="contained" sx={{ mt: 2, bgcolor: '#034f38' }} onClick={() => navigate('/products')}>Go to Pharmacy Shop</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, md: 5 } }}>
        <Typography component="h1" variant="h4" align="center" sx={{ color: '#034f38', fontWeight: 'bold', mb: 4 }}>Secure Checkout</Typography>
        <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
          {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step>))}
        </Stepper>
        <React.Fragment>
          {renderStepContent(activeStep)}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
            {activeStep !== 0 && <Button onClick={handleBack} disabled={isProcessing} sx={{ mr: 2, color: '#034f38' }}>Back</Button>}
            {activeStep === steps.length - 1 ? (
              <Button 
                variant="contained" 
                onClick={handlePlaceOrder} 
                disabled={isProcessing || !mpesaNumber} 
                sx={{ bgcolor: '#034f38', '&:hover': { bgcolor: '#023e2c' } }}
              >
                {isProcessing ? 'Processing Payment...' : 'Authorize M-Pesa Payment'}
              </Button>
            ) : (
              <Button variant="contained" onClick={handleNext} sx={{ bgcolor: '#034f38', '&:hover': { bgcolor: '#023e2c' } }}>Next</Button>
            )}
          </Box>
        </React.Fragment>
      </Paper>
    </Container>
  );
}

export default Checkout;