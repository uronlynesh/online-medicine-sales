const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs'); // <--- Declared ONCE at the top
const User = require('../models/User'); 

// Register Route
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password, role: role || 'customer' });

    const salt = await bcrypt.genSalt(10); 
    user.password = await bcrypt.hash(password, salt); 

    await user.save();
    
    res.json({ 
      msg: 'User Registered Successfully!', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Account not found. Please register first.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials. Incorrect password.' });
    }

    res.json({ 
      msg: 'Login Successful', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- SECURE PASSWORD RESET ---
router.post('/reset-password', async (req, res) => {
  try {
    const { email, secretKey, newPassword } = req.body;

    const MASTER_SECRET = "wonderhealth2026";
    
    if (secretKey !== MASTER_SECRET) {
      return res.status(401).json({ msg: "Invalid Secret Reset Key. Please contact the Admin." });
    }

    let user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ msg: "Account not found." });
    }

    // --- CYBERSECURITY FIX: Removed duplicate 'const bcrypt' here! ---
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();
    res.json({ success: true, msg: "Password successfully reset!" });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;