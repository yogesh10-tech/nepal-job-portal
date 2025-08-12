const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req,res)=>{
  try{
    const { name, email, password, role } = req.body;
    if(!name||!email||!password) return res.status(400).json({error:'Missing fields'});
    const exists = await User.findOne({ email });
    if(exists) return res.status(400).json({error:'Email exists'});
    const hash = await bcrypt.hash(password, 10);
    const u = new User({ name, email, passwordHash: hash, role: role || 'JobSeeker' });
    await u.save();
    const token = jwt.sign({ id:u._id, role:u.role }, process.env.JWT_SECRET || 'secret', { expiresIn:'7d' });
    res.json({ user: { id:u._id, name:u.name, email:u.email, role:u.role }, token });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}); }
});

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    const u = await User.findOne({ email });
    if(!u) return res.status(400).json({ error:'Invalid credentials' });
    const ok = await bcrypt.compare(password, u.passwordHash);
    if(!ok) return res.status(400).json({ error:'Invalid credentials' });
    const token = jwt.sign({ id:u._id, role:u.role }, process.env.JWT_SECRET || 'secret', { expiresIn:'7d' });
    res.json({ user: { id:u._id, name:u.name, email:u.email, role:u.role }, token });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}); }
});

module.exports = router;
