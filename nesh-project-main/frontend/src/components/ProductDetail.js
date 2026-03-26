import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, Grid, Typography, Button, Box, Paper, Chip, 
  Alert, Divider 
} from '@mui/material';
import { ShoppingCart, UploadFile, ArrowBack } from '@mui/icons-material';

// Mock Data (Same as Products.js for now)
const SAMPLE_PRODUCTS = [
  { product_id: 1, brand_name: 'Panadol Extra', generic_name: 'Paracetamol', dosage: '500mg', selling_price: 150.00, requires_prescription: false, image_url: 'https://via.placeholder.com/400?text=Panadol', description: 'Effective relief for headaches, aches, and pain.', stock: 50 },
  { product_id: 2, brand_name: 'Augmentin', generic_name: 'Amoxicillin/Clavulanate', dosage: '625mg', selling_price: 1200.00, requires_prescription: true, image_url: 'https://via.placeholder.com/400?text=Augmentin', description: 'Broad-spectrum antibiotic. STRICTLY PRESCRIPTION ONLY.', stock: 20 },
  // Add more matching your Products.js if needed
];

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Simulate API fetch
    const found = SAMPLE_PRODUCTS.find(p => p.product_id === parseInt(id));
    setProduct(found);
  }, [id]);

  if (!product) return <Typography sx={{p: 4}}>Loading...</Typography>;

  const handleAddToCart = () => {
    if (product.requires_prescription) {
      // Redirect to upload page if prescription is needed
      navigate(`/upload?product=${product.brand_name}`);
    } else {
      alert(`${product.brand_name} added to cart!`);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Back to Catalog
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          {/* Product Image */}
          <Grid item xs={12} md={5}>
            <img 
              src={product.image_url} 
              alt={product.brand_name} 
              style={{ width: '100%', borderRadius: '8px', backgroundColor: '#f5f5f5' }} 
            />
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={7}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                {product.brand_name}
              </Typography>
              {product.requires_prescription && (
                <Chip label="Prescription Required" color="error" variant="outlined" />
              )}
            </Box>

            <Typography variant="h6" color="text.secondary" gutterBottom>
              {product.generic_name} ({product.dosage})
            </Typography>

            <Typography variant="h4" sx={{ my: 3 }}>
              Ksh {product.selling_price.toFixed(2)}
            </Typography>

            <Divider sx={{ my: 2 }} />
            
            <Typography variant="body1" paragraph>
              {product.description}
            </Typography>

            {product.requires_prescription && (
              <Alert severity="warning" sx={{ mb: 3 }}>
                This medication requires a valid doctor's prescription. 
                You will be asked to upload it before checkout.
              </Alert>
            )}

            <Box sx={{ mt: 4 }}>
              <Button 
                variant="contained" 
                size="large" 
                fullWidth 
                startIcon={product.requires_prescription ? <UploadFile /> : <ShoppingCart />}
                onClick={handleAddToCart}
                color={product.requires_prescription ? "warning" : "primary"}
              >
                {product.requires_prescription ? "Upload Prescription to Buy" : "Add to Cart"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default ProductDetail;