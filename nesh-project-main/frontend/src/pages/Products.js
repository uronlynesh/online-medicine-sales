import React, { useState } from 'react';
import { 
  Container, Grid, Card, CardContent, Typography, Button, 
  TextField, InputAdornment, Box, Chip, Rating, Paper, 
  Fab, Badge, Drawer, IconButton, Divider, List, ListItem, ListItemText 
} from '@mui/material';
import { 
  Search, ShoppingCart, Visibility, LocalPharmacy, UploadFile, 
  Close, AddCircleOutline, RemoveCircleOutline, DeleteOutline 
} from '@mui/icons-material';
import { useAppContext } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function Products() {
  const { products } = useAppContext();
  // We pull all our powerful new cart functions here!
  const { cart, addToCart, updateQuantity, removeFromCart, getTotal } = useCart(); 
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false); // Controls the sliding drawer

  const safeProducts = products || [];
  const categories = ['All', ...new Set(safeProducts.map(p => p.category))];

  const filteredProducts = safeProducts.filter(product => {
    const name = product.brand_name || product.name || '';
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate the total number of physical items in the cart for the red badge
  const totalItemsInCart = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 8 }}>
      
      {/* --- FLOATING CART BUTTON --- */}
      <Fab 
        color="primary" 
        aria-label="cart" 
        onClick={() => setIsCartOpen(true)}
        sx={{ 
          position: 'fixed', bottom: 32, right: 32, zIndex: 1000, 
          bgcolor: '#034f38', '&:hover': { bgcolor: '#023e2c' },
          boxShadow: '0px 8px 16px rgba(0,0,0,0.3)'
        }}
      >
        <Badge badgeContent={totalItemsInCart} color="error">
          <ShoppingCart />
        </Badge>
      </Fab>

      {/* --- SLIDING CART DRAWER --- */}
      <Drawer anchor="right" open={isCartOpen} onClose={() => setIsCartOpen(false)}>
        <Box sx={{ width: { xs: '100vw', sm: 400 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
          
          {/* Drawer Header */}
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f5f5f5' }}>
            <Typography variant="h6" fontWeight="bold" sx={{ color: '#034f38' }}>
              Your Shopping Cart
            </Typography>
            <IconButton onClick={() => setIsCartOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <Divider />

          {/* Drawer Items List */}
          <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
            {cart.length === 0 ? (
              <Box sx={{ textAlign: 'center', mt: 10, color: 'text.secondary' }}>
                <ShoppingCart sx={{ fontSize: 60, mb: 2, opacity: 0.3 }} />
                <Typography variant="h6">Your cart is empty</Typography>
                <Typography variant="body2">Add some medicines to see them here.</Typography>
              </Box>
            ) : (
              <List disablePadding>
                {cart.map((item) => (
                  <Box key={item.product_id} sx={{ mb: 2, bgcolor: '#fff', p: 2, borderRadius: 2, border: '1px solid #e0e0e0' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="subtitle1" fontWeight="bold" sx={{ lineHeight: 1.2, width: '70%' }}>
                        {item.brand_name || item.name}
                      </Typography>
                      <IconButton size="small" color="error" onClick={() => removeFromCart(item.product_id)}>
                        <DeleteOutline fontSize="small" />
                      </IconButton>
                    </Box>
                    
                    <Typography variant="body2" color="primary" fontWeight="bold" gutterBottom>
                      Ksh {(item.selling_price || item.price).toFixed(2)}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <IconButton size="small" onClick={() => updateQuantity(item.product_id, -1)}>
                        <RemoveCircleOutline />
                      </IconButton>
                      <Typography fontWeight="bold">{item.quantity}</Typography>
                      <IconButton size="small" onClick={() => updateQuantity(item.product_id, 1)}>
                        <AddCircleOutline />
                      </IconButton>
                    </Box>
                  </Box>
                ))}
              </List>
            )}
          </Box>

          {/* Drawer Footer (Total & Checkout) */}
          <Box sx={{ p: 3, borderTop: '1px solid #e0e0e0', bgcolor: '#fff' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h5" fontWeight="bold" sx={{ color: '#2E7D32' }}>
                Ksh {getTotal().toFixed(2)}
              </Typography>
            </Box>
            <Button 
              variant="contained" fullWidth size="large" 
              disabled={cart.length === 0}
              onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}
              sx={{ py: 1.5, bgcolor: '#034f38', '&:hover': { bgcolor: '#023e2c' }, fontWeight: 'bold' }}
            >
              Proceed to Secure Checkout
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* --- TOP BAR: Search & Title --- */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 2 }}>
        <Typography variant="h4" sx={{ color: '#034f38', fontWeight: 'bold' }}>Pharmacy Catalog</Typography>
        <TextField
          variant="outlined" placeholder="Search for medicines..."
          value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ width: { xs: '100%', md: '400px' }, bgcolor: 'white', borderRadius: 1 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search color="primary" /></InputAdornment> }}
        />
      </Box>

      {/* --- CATEGORY FILTER CHIPS --- */}
      <Paper elevation={0} sx={{ p: 2, mb: 4, bgcolor: '#f8f9fa', borderRadius: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>Filter by Category:</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {categories.map((category) => (
            <Chip 
              key={category} label={category} clickable 
              color={selectedCategory === category ? 'success' : 'default'}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              onClick={() => setSelectedCategory(category)}
              sx={{ fontWeight: selectedCategory === category ? 'bold' : 'normal', px: 1 }}
            />
          ))}
        </Box>
      </Paper>

      {/* --- PRODUCTS GRID --- */}
      {filteredProducts.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 10 }}>
          <Typography variant="h5" color="text.secondary">No medicines found matching "{searchQuery}" in {selectedCategory}.</Typography>
          <Button variant="outlined" sx={{ mt: 2 }} onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>Clear Filters</Button>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {filteredProducts.map((product) => (
            <Grid item key={product.product_id || product.id} xs={12} sm={6} md={4} lg={3}>
              <Card elevation={3} sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 }}}>
                <Box sx={{ height: 220, bgcolor: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2, borderBottom: '1px solid #f0f0f0' }}>
                  <img src={product.image_url || '/placeholder.png'} alt={product.brand_name || product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                </Box>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography gutterBottom variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>{product.brand_name || product.name}</Typography>
                    {product.requires_prescription && <LocalPharmacy color="error" titleAccess="Prescription Required" />}
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{product.category}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Rating value={product.rating || 4.5} precision={0.1} size="small" readOnly />
                  </Box>
                  <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mt: 'auto', mb: 2 }}>
                    Ksh {(product.selling_price || product.price || 0).toFixed(2)}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="outlined" size="small" fullWidth startIcon={<Visibility />} onClick={() => navigate(`/product/${product.product_id || product.id}`)}>View</Button>
                    {product.requires_prescription ? (
                      <Button variant="contained" size="small" fullWidth color="error" startIcon={<UploadFile />} onClick={() => navigate(`/product/${product.product_id || product.id}`)}>
                        Upload Rx
                      </Button>
                    ) : (
                      <Button 
                        variant="contained" size="small" fullWidth startIcon={<ShoppingCart />} 
                        onClick={() => { addToCart(product); setIsCartOpen(true); }} // Opens drawer when clicked!
                        sx={{ bgcolor: '#034f38', '&:hover': { bgcolor: '#023e2c' } }}
                      >
                        Cart
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Products;