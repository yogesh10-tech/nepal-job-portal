const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

function authAdmin(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({error:'Unauthorized'});
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if(payload.role !== 'Admin') return res.status(403).json({ error:'Forbidden' });
    req.user = payload;
    next();
  }catch(err){ return res.status(401).json({ error:'Unauthorized' }); }
}

// Admin: get all applications
router.get('/applications', authAdmin, async (req,res)=>{
  const apps = await Application.find().sort({ createdAt:-1 }).populate('jobId');
  res.json(apps);
});

// Admin: manage jobs
router.get('/jobs', authAdmin, async (req,res)=>{
  const jobs = await Job.find().sort({ createdAt:-1 });
  res.json(jobs);
});

// Admin: users
router.get('/users', authAdmin, async (req,res)=>{
  const users = await User.find().sort({ createdAt:-1 });
  res.json(users);
});

module.exports = router;
