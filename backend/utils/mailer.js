const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

module.exports = {
  send: async function(to, subject, html) {
    if (!process.env.SMTP_HOST) {
      console.log('SMTP not configured; skipping mail to', to);
      return;
    }
    await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, html });
  }
};
