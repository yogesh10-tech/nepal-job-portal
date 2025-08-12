require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const jobRoutes = require('./routes/jobs');
const applyRoutes = require('./routes/apply');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api', applyRoutes);
app.use('/api/admin', adminRoutes);

// DB connect
const mongoURI = process.env.MONGODB_URI || 'mongodb://mongo:27017/job_portal';
mongoose.connect(mongoURI).then(()=>console.log('Mongo connected')).catch(err=>console.error(err));

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log('Backend running on', PORT));
