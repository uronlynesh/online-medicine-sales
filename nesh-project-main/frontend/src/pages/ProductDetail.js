import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { 
  Container, Grid, Box, Typography, Button, Paper, Chip, 
  Accordion, AccordionSummary, AccordionDetails, Divider,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import { 
  ShoppingCart, ArrowBack, LocalPharmacy, ExpandMore, Info, Warning, UploadFile 
} from '@mui/icons-material'; // Removed exotic icons that cause crashes

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addPrescription } = useAppContext();
  const cartContext = useCart();

  // --- RX MODAL STATE ---
  const [openRxModal, setOpenRxModal] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [fileName, setFileName] = useState('');

  // Safely find the product (Prevents the White Screen Crash!)
  const safeProducts = products || [];
  const product = safeProducts.find(p => p.product_id === parseInt(id) || p.id === parseInt(id));

  if (!product) {
    return (
      <Container sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h4" color="error">Medicine Not Found</Typography>
        <Typography color="text.secondary">Please wait for the catalog to load or go back.</Typography>
        <Button startIcon={<ArrowBack />} onClick={() => navigate('/products')} sx={{ mt: 2 }}>Back to Pharmacy</Button>
      </Container>
    );
  }

  const name = product.brand_name || product.name;
  const price = product.selling_price || product.price || 0;

  // Universal Add To Cart
  const handleAddToCart = () => {
    if (cartContext.addToCart) cartContext.addToCart(product);
    else if (cartContext.addItem) cartContext.addItem(product);
    alert(`${name} added to cart!`);
  };

  // Process the Prescription Upload
  const handleUploadAndCart = () => {
    if (!patientName || !fileName) {
      alert("Please provide the Patient Name and select a file.");
      return;
    }
    
    // 1. Send Rx to the Pharmacist Portal!
    if (addPrescription) {
      addPrescription({ fileName: fileName, patientName: patientName, date: new Date().toLocaleDateString() });
    }
    
    // 2. Add to cart & Close Modal
    handleAddToCart();
    setOpenRxModal(false);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 10 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/products')} sx={{ mb: 3, color: '#2E7D32' }}>Back to Catalog</Button>

      <Paper elevation={3} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={5}>
            <Box sx={{ bgcolor: '#f5f5f5', borderRadius: 4, p: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Box component="img" src={product.image_url || '/placeholder.png'} alt={name} sx={{ width: '100%', maxHeight: 400, objectFit: 'contain' }} />
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box sx={{ mb: 1 }}>
              <Chip label={product.category} color="primary" variant="outlined" sx={{ mr: 1, fontWeight: 'bold' }} />
              {product.requires_prescription && <Chip icon={<LocalPharmacy />} label="Prescription Required" color="error" variant="filled" />}
            </Box>

            <Typography variant="h3" fontWeight="bold" sx={{ mt: 2, mb: 1 }}>{name}</Typography>
            <Typography variant="h4" color="primary" fontWeight="bold" sx={{ mb: 4 }}>Ksh {price.toFixed(2)}</Typography>
            <Divider sx={{ mb: 4 }} />

            <Box sx={{ mb: 5 }}>
              <Accordion defaultExpanded elevation={0} sx={{ border: '1px solid #e0e0e0', mb: 1, borderRadius: 2 }}>
                <AccordionSummary expandIcon={<ExpandMore />} sx={{ bgcolor: '#f8f9fa' }}>
                  <Info sx={{ mr: 2, color: '#1976d2' }} />
                  <Typography fontWeight="bold">Clinical Description</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" color="text.secondary">{product.description}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion elevation={0} sx={{ border: '1px solid #e0e0e0', mb: 1, borderRadius: 2 }}>
                <AccordionSummary expandIcon={<ExpandMore />} sx={{ bgcolor: '#f8f9fa' }}>
                  <LocalPharmacy sx={{ mr: 2, color: '#2e7d32' }} />
                  <Typography fontWeight="bold">Dosage & Administration</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" color="text.secondary">{product.dosage}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion elevation={0} sx={{ border: '1px solid #e0e0e0', mb: 1, borderRadius: 2 }}>
                <AccordionSummary expandIcon={<ExpandMore />} sx={{ bgcolor: '#f8f9fa' }}>
                  <Warning sx={{ mr: 2, color: '#d32f2f' }} />
                  <Typography fontWeight="bold">Possible Side Effects</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" color="text.secondary">{product.side_effects}</Typography>
                </AccordionDetails>
              </Accordion>
            </Box>

            {/* --- SMART BUTTON: Switches based on Rx requirement --- */}
            <Box sx={{ mt: 3 }}>
              {product.requires_prescription ? (
                <Button variant="contained" size="large" fullWidth startIcon={<UploadFile />} color="error" sx={{ py: 2, fontSize: '1.1rem', fontWeight: 'bold' }} onClick={() => setOpenRxModal(true)}>
                  Upload Prescription to Buy
                </Button>
              ) : (
                <Button variant="contained" size="large" fullWidth startIcon={<ShoppingCart />} sx={{ py: 2, fontSize: '1.1rem', fontWeight: 'bold', bgcolor: '#034f38' }} onClick={handleAddToCart} disabled={product.stock === 0}>
                  Add to Cart
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* --- PRESCRIPTION UPLOAD MODAL --- */}
      <Dialog open={openRxModal} onClose={() => setOpenRxModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#d32f2f', color: 'white', display: 'flex', alignItems: 'center' }}>
          <LocalPharmacy sx={{ mr: 1 }} /> Secure Prescription Upload
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Typography gutterBottom>
            {name} is a strictly controlled medication. You must upload a valid doctor's prescription for the pharmacist to review before delivery.
          </Typography>
          <TextField 
            fullWidth label="Patient Full Name" required margin="normal"
            value={patientName} onChange={(e) => setPatientName(e.target.value)}
          />
          <Button variant="outlined" component="label" fullWidth sx={{ mt: 2, py: 1.5 }}>
            {fileName ? `Attached: ${fileName}` : "Select Prescription File (PDF/JPG)"}
            <input type="file" hidden onChange={(e) => setFileName(e.target.files[0]?.name)} />
          </Button>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenRxModal(false)} color="inherit">Cancel</Button>
          <Button variant="contained" color="error" onClick={handleUploadAndCart}>
            Submit & Add to Cart
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default ProductDetail;