import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Grid, Paper, Table, TableBody, 
  TableCell, TableHead, TableRow, Button, Chip, Box, TextField 
} from '@mui/material';
import { CheckCircleOutline, Visibility } from '@mui/icons-material';

// ---> THIS IS THE LINE THAT WAS MISSING! <---
import { useAppContext } from '../context/AppContext'; 

function PharmacistPortal() {
  // Grabbing everything we need from the warehouse, including chats!
  const { orders, products, prescriptions, chats, sendMessage } = useAppContext();
  
  const [localOrders, setLocalOrders] = useState([]);
  const [localRx, setLocalRx] = useState([]);
  const [chatInput, setChatInput] = useState('');

  // Syncing with strict live data
  useEffect(() => { setLocalOrders(orders || []); }, [orders]);
  useEffect(() => { setLocalRx(prescriptions || []); }, [prescriptions]);

  const handleApproveOrder = (orderId) => {
    setLocalOrders(localOrders.map(o => o.id === orderId ? { ...o, status: 'Approved' } : o));
  };

  const handleApproveRx = (rxId) => {
    setLocalRx(localRx.map(rx => rx.id === rxId ? { ...rx, status: 'Verified' } : rx));
  };

  const handleViewImage = (fileUrl) => {
    if (fileUrl) {
      window.open(fileUrl, '_blank');
    } else {
      alert("No image file was attached to this prescription.");
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ color: '#2E7D32', fontWeight: 'bold' }}>
        Pharmacist Control Center
      </Typography>

      <Grid container spacing={3}>
        
        {/* --- PANEL 1: UPLOADED PRESCRIPTIONS --- */}
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">Pending Prescriptions (Rx)</Typography>
            {localRx.length === 0 ? (
              <Typography color="text.secondary">No prescriptions uploaded yet.</Typography>
            ) : (
              <Table size="small">
                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell><strong>Rx ID</strong></TableCell>
                    <TableCell><strong>Patient Name</strong></TableCell>
                    <TableCell><strong>Document File</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell align="right"><strong>Action</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {localRx.map((rx) => (
                    <TableRow key={rx.id} hover>
                      <TableCell>#{rx.id}</TableCell>
                      <TableCell>{rx.patientName}</TableCell>
                      <TableCell>
                        <Button size="small" startIcon={<Visibility />} onClick={() => handleViewImage(rx.fileUrl || rx.image)} sx={{ textTransform: 'none' }}>
                          View Document
                        </Button>
                      </TableCell>
                      <TableCell>
                        <Chip label={rx.status || 'Pending'} color={rx.status === 'Verified' ? 'success' : 'warning'} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        <Button variant="contained" size="small" color="success" startIcon={<CheckCircleOutline />} disabled={rx.status === 'Verified'} onClick={() => handleApproveRx(rx.id)}>
                          {rx.status === 'Verified' ? 'Verified' : 'Verify Rx'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Paper>
        </Grid>

        {/* --- PANEL 2: RECENT ORDERS --- */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom color="primary">Customer Orders Fulfillment</Typography>
            {localOrders.length === 0 ? (
              <Typography color="text.secondary">No active orders yet.</Typography>
            ) : (
              <Table size="small">
                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                  <TableRow>
                    <TableCell><strong>Order ID</strong></TableCell>
                    <TableCell><strong>Customer Info</strong></TableCell>
                    <TableCell><strong>Items</strong></TableCell>
                    <TableCell><strong>Payment</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell align="right"><strong>Action</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {localOrders.map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell>{order.id}</TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold">{order.customer || 'Unknown'}</Typography>
                        <Typography variant="caption" display="block" color="text.secondary">Phone: {order.phone || 'N/A'}</Typography>
                        <Typography variant="caption" display="block" color="text.secondary">{order.address || 'N/A'}</Typography>
                      </TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>
                        <Typography variant="body2">{order.paymentMethod || 'N/A'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={order.status || 'Pending'} color={order.status === 'Approved' ? 'success' : 'warning'} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        <Button variant="outlined" size="small" color="success" disabled={order.status === 'Approved'} onClick={() => handleApproveOrder(order.id)}>
                          Approve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Paper>
        </Grid>

        {/* --- PANEL 3: INVENTORY TRACKER --- */}
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 3, maxHeight: '400px', overflow: 'auto' }}>
            <Typography variant="h6" gutterBottom color="primary">Live Inventory Stock</Typography>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Medicine Name</strong></TableCell>
                  <TableCell align="right"><strong>Stock</strong></TableCell>
                  <TableCell align="right"><strong>Price (Ksh)</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((row) => {
                  const name = row.brand_name || row.name;
                  const price = row.selling_price || row.price || 0;
                  const currentStock = row.stock !== undefined ? row.stock : 50; 
                  return (
                    <TableRow key={row.product_id || row.id}>
                      <TableCell>{name}</TableCell>
                      <TableCell align="right" sx={{ color: currentStock < 10 ? 'red' : 'inherit', fontWeight: 'bold' }}>{currentStock}</TableCell>
                      <TableCell align="right">{price.toFixed(2)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Paper>
        </Grid>

        {/* --- PANEL 4: LIVE PATIENT HELPDESK --- */}
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 0, overflow: 'hidden', border: '1px solid #1976d2' }}>
            <Box sx={{ bgcolor: '#1976d2', color: 'white', p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" fontWeight="bold">Live Patient Helpdesk</Typography>
              <Chip label={`${(chats || []).length} Messages`} size="small" sx={{ bgcolor: 'white', color: '#1976d2', fontWeight: 'bold' }} />
            </Box>
            
            <Box sx={{ height: '300px', overflowY: 'auto', p: 3, bgcolor: '#f5f5f5' }}>
              {(!chats || chats.length === 0) ? (
                <Typography align="center" color="text.secondary" sx={{ mt: 5 }}>No active patient consultations.</Typography>
              ) : (
                chats.map((msg) => {
                  const isPharmacist = msg.sender === 'Pharmacist (Dr. Amani)';
                  return (
                    <Box key={msg.id} sx={{ display: 'flex', flexDirection: 'column', alignItems: isPharmacist ? 'flex-end' : 'flex-start', mb: 2 }}>
                      <Box sx={{ maxWidth: '70%', p: 1.5, borderRadius: 2, bgcolor: isPharmacist ? '#1976d2' : 'white', color: isPharmacist ? 'white' : 'black', boxShadow: 1 }}>
                        <Typography variant="caption" fontWeight="bold" display="block" sx={{ mb: 0.5, opacity: 0.8 }}>
                          {msg.sender} • {msg.time}
                        </Typography>
                        <Typography variant="body2">{msg.text}</Typography>
                      </Box>
                    </Box>
                  );
                })
              )}
            </Box>

            <Box sx={{ p: 2, bgcolor: 'white', display: 'flex', gap: 1, borderTop: '1px solid #e0e0e0' }}>
              <TextField 
                fullWidth size="small" placeholder="Reply to patient..." 
                value={chatInput} onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && chatInput.trim()) {
                    sendMessage(chatInput, 'Pharmacist (Dr. Amani)');
                    setChatInput('');
                  }
                }}
              />
              <Button 
                variant="contained" color="primary" 
                onClick={() => {
                  if (chatInput.trim()) {
                    sendMessage(chatInput, 'Pharmacist (Dr. Amani)');
                    setChatInput('');
                  }
                }}
              >
                Reply
              </Button>
            </Box>
          </Paper>
        </Grid>

      </Grid>
    </Container>
  );
}

export default PharmacistPortal;