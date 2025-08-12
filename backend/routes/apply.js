const express = require('express');
const router = express.Router();
const multer = require('multer');
const Application = require('../models/Application');
const Job = require('../models/Job');
const s3 = require('../utils/s3');
const mailer = require('../utils/mailer');

const upload = multer({ dest: 'tmp/' , limits:{ fileSize: 5*1024*1024 }});

router.post('/apply', upload.single('resume'), async (req,res)=>{
  try{
    const { jobId, name, email, phone, cover } = req.body;
    if(!jobId||!name||!email) return res.status(400).json({ error:'Missing fields' });
    const job = await Job.findById(jobId);
    if(!job) return res.status(404).json({ error:'Job not found' });
    let resumeInfo = null;
    if(req.file){
      resumeInfo = await s3.upload(req.file);
    }
    const app = new Application({ jobId, name, email, phone, cover, resumeUrl: resumeInfo ? resumeInfo.url : null, resumeKey: resumeInfo ? resumeInfo.key : null });
    await app.save();
    // send email to job contact if available
    if(job.contact){
      const subject = New application for ;
      const html = <p> applied for . Contact: </p>;
      mailer.send(job.contact, subject, html).catch(console.error);
    }
    res.json({ success:true, application: app });
  }catch(err){ console.error(err); res.status(500).json({error:'Server error'}); }
});

module.exports = router;
