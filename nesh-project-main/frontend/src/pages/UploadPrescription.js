import React, { useState } from 'react';
import { Container, Paper, Typography, Button, Box, Alert, LinearProgress } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useAppContext } from '../context/AppContext'; // <--- Import Context
import { useNavigate } from 'react-router-dom';

function UploadPrescription() {
  const { addPrescription, user } = useAppContext();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return;
    setUploading(true);
    
    setTimeout(() => {
      // 2. Instead of just sending the file, send an object with the patient's name!
      // If user isn't logged in for some reason, it defaults to "Unknown Patient"
      addPrescription({
        fileName: file.name,
        patientName: user ? user.name : "Unknown Patient", 
        date: new Date().toLocaleDateString()
      }); 

      setUploading(false);
      alert("Prescription uploaded successfully! The pharmacist will review it shortly.");
      navigate('/home');
    }, 2000);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
        <Typography variant="h5" gutterBottom color="primary">
          Upload Your Prescription
        </Typography>
        <Typography color="text.secondary" paragraph>
          Please upload a clear image of your doctor's note.
        </Typography>

        <Box 
          sx={{ 
            border: '2px dashed #ccc', 
            borderRadius: 2, 
            p: 4, 
            my: 3, 
            bgcolor: '#fafafa',
            cursor: 'pointer'
          }}
        >
          <input
            accept="image/*,.pdf"
            style={{ display: 'none' }}
            id="raised-button-file"
            type="file"
            onChange={handleFileChange}
          />
          <label htmlFor="raised-button-file">
            <CloudUpload sx={{ fontSize: 60, color: '#034f38', mb: 1 }} />
            <Typography variant="body1" sx={{ cursor: 'pointer' }}>
              {file ? file.name : "Click to Select File"}
            </Typography>
          </label>
        </Box>

        {uploading && <LinearProgress sx={{ mb: 2 }} />}

        <Button 
          variant="contained" 
          fullWidth 
          onClick={handleUpload}
          disabled={!file || uploading}
          sx={{ py: 1.5, bgcolor: '#034f38' }}
        >
          {uploading ? "Uploading..." : "Submit to Pharmacist"}
        </Button>
      </Paper>
    </Container>
  );
}

export default UploadPrescription;