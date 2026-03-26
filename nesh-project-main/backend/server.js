const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios'); // <-- NEW: Required for Safaricom Daraja API
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- MIDDLEWARE ---
app.use(express.json()); // Allows server to accept JSON data
app.use(cors()); // Allows React to connect to backend

// --- DATABASE CONNECTION ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/wonderhealth';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// --- ROUTES ---
// This line connects your login logic to the server
app.use('/api/auth', require('./routes/auth')); 

// --- ADMIN ROUTES ---
const User = require('./models/User'); // Make sure the path matches your User model!

// 1. GET ALL USERS (Excluding passwords for security!)
app.get('/api/admin/users', async (req, res) => {
  try {
    const users = await User.find().select('-password'); 
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// 2. UPDATE USER ROLE
app.put('/api/admin/users/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update role' });
  }
});

// 3. DELETE USER
app.delete('/api/admin/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// 4. SALES & LOGS PLACEHOLDERS
app.get('/api/admin/sales', (req, res) => {
  res.json([]); 
});

app.get('/api/admin/logs', (req, res) => {
  res.json([]); 
});

// ==========================================
// --- SAFARICOM M-PESA DARAJA API INTEGRATION ---
// ==========================================

// 1. Credentials (Paste your keys from the Daraja Developer Portal here!)
const CONSUMER_KEY = 'tGVKnSqaPaggA6xYMOCeBjTOJACIdUoGhr4vVf9SSTYoCtVl' || YOUR_CONSUMER_KEY_HERE;
const CONSUMER_SECRET ='P06SHEaY2Zsni4E7Fx35mC4VY83RqcNp7m5T6EpnG60YHAJIqJLq8uYEkN4rPCa5' || YOUR_CONSUMER_SECRET_HERE;
const SHORTCODE = '174379'; // Safaricom's default sandbox Paybill
const PASSKEY = 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919'; 

// 2. Middleware to generate the Safaricom Access Token
const generateToken = async (req, res, next) => {
  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
  try {
    const response = await axios.get(
      'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
      { headers: { Authorization: `Basic ${auth}` } }
    );
    req.safaricom_token = response.data.access_token;
    next();
  } catch (error) {
    console.error("Token Error:", error.response?.data || error.message);
    res.status(400).json({ error: "Failed to generate Safaricom token. Check your Consumer Key/Secret!" });
  }
};

// 3. The STK Push Route (Triggers the PIN prompt on the phone)
app.post('/api/payment/stkpush', generateToken, async (req, res) => {
  const { phone, amount } = req.body;

  // Safaricom requires a very specific timestamp format (YYYYMMDDHHmmss)
  const date = new Date();
  const timestamp = date.getFullYear() +
    ("0" + (date.getMonth() + 1)).slice(-2) +
    ("0" + date.getDate()).slice(-2) +
    ("0" + date.getHours()).slice(-2) +
    ("0" + date.getMinutes()).slice(-2) +
    ("0" + date.getSeconds()).slice(-2);

  // Generate the encrypted password
  const password = Buffer.from(SHORTCODE + PASSKEY + timestamp).toString('base64');

  // Format the phone number (Convert 07... to 2547...)
  const formattedPhone = phone.startsWith('0') ? `254${phone.slice(1)}` : phone;

  try {
    const response = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      {
        BusinessShortCode: SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: Math.ceil(amount), // Daraja only accepts whole numbers
        PartyA: formattedPhone, // The customer paying
        PartyB: SHORTCODE,      // The business receiving
        PhoneNumber: formattedPhone,
        CallBackURL: "https://mydomain.com/api/payment/callback", // We'll update this with ngrok later if needed
        AccountReference: "WonderHealth",
        TransactionDesc: "Pharmacy Order Payment"
      },
      { headers: { Authorization: `Bearer ${req.safaricom_token}` } }
    );

    res.status(200).json({ message: "STK Push sent successfully!", data: response.data });
  } catch (error) {
    console.error("STK Error:", error.response?.data || error.message);
    res.status(400).json({ error: "STK Push failed. Ensure the phone number is a valid Safaricom test number." });
  }
});

// ==========================================

// --- TEST ROUTE ---
app.get('/', (req, res) => {
  res.send('API is Running Successfully!');
});

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});