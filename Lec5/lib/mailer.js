const nodemailer = require('nodemailer');
require('dotenv').config();

// EMAIL_HOST set → custom SMTP (on Render free set EMAIL_PORT=2525: it blocks 25/465/587); unset → Gmail
const transporter = nodemailer.createTransport({
  ...(process.env.EMAIL_HOST
    ? {
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: Number(process.env.EMAIL_PORT) === 465, // 465 = SSL from the start, others upgrade via STARTTLS
      }
    : { service: 'gmail' }),
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 10000,
});

const sendEmail = async (to, subject, text, html) => {
  const mailOptions = {
    from: `Lec5 Feeds <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);
    return { success: true, info };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};

module.exports = sendEmail;
