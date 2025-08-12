const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const jwt = require('jsonwebtoken');

// Public: list jobs, filter by location
router.get('/', async (req,res)=>{
  try{
    const { location, q, page=1, limit=10 } = req.query;
    const filter = {};
    if(location) filter.location = location;
    if(q) filter. = [{ title: new RegExp(q,'i') }, { company: new RegExp(q,'i') }, { description: new RegExp(q,'i') }];
    const skip = (parseInt(page)-1)*parseInt(limit);
    const jobs = await Job.find(filter).sort({ createdAt:-1 }).skip(skip).limit(parseInt(limit));
    const total = await Job.countDocuments(filter);
    res.json({ jobs, total });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}); }
});

// Protected route example: create job (expects Authorization: Bearer <token>)
router.post('/', async (req,res)=>{
  try{
    const auth = req.headers.authorization;
    if(!auth) return res.status(401).json({error:'Unauthorized'});
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    // basic role check
    const { title, company, location, description, deadline, contact } = req.body;
    const job = new Job({ title, company, location, description, deadline, contact, postedBy: payload.id });
    await job.save();
    res.json({ success:true, job });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}); }
});

module.exports = router;
