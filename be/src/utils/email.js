import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendMail = async ({ to, subject, html, text }) => {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.replace(/\s+/g, '');

  if (!user || !pass || pass === 'YOUR_GMAIL_APP_PASSWORD') {
    throw new Error('Email configuration is missing. Please set EMAIL_USER and EMAIL_PASS in be/.env.');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });

  try {
    console.log('Sending mail to:', to, 'subject:', subject);
    const info = await transporter.sendMail({
      from: `"Fitora" <${user}>`,
      to,
      subject,
      html,
      text,
    });
    console.log('Mail sent:', info.messageId || info);
    return info;
  } catch (error) {
    console.error('Send mail error:', error);
    throw error;
  }
};
