require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ---------- CONTACT FORM -------------
app.post('/send-mail', async (req, res) => {
  const { name, email, message } = req.body;

  // create reusable transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,  // you receive it
    subject: `New message from ${name}`,
    text: `From: ${email}\n\nMessage:\n${message}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send('✅ Email sent successfully!');
  } catch (err) {
    console.error(err);
    res.status(500).send('❌ Failed to send email.');
  }
});

app.listen(PORT, () => {
  console.log(`BAIMBA-TECH server running at http://localhost:${PORT}`);
});
