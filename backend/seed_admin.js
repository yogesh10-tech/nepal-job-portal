/*
Seed script to create an Admin user.
Usage:
  1. Copy .env.example to .env and set MONGODB_URI (or run local mongo).
  2. Run: node seed_admin.js
Default admin credentials created:
  email: admin@jobportal.com
  password: Admin@123
Change the password after first login.
*/

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

async function run(){
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/job_portal';
  await mongoose.connect(mongoURI);
  const email = 'admin@jobportal.com';
  const existing = await User.findOne({ email });
  if(existing){
    console.log('Admin already exists:', email);
    process.exit(0);
  }
  const hash = await bcrypt.hash('Admin@123', 10);
  const u = new User({ name: 'Admin', email, passwordHash: hash, role: 'Admin' });
  await u.save();
  console.log('Admin created:', email, 'password: Admin@123');
  process.exit(0);
}

run().catch(err=>{ console.error(err); process.exit(1); });
