import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function testConnection() {
  console.log('Testing SMTP Connection with the following settings:');
  console.log('Host:', process.env.SMTP_HOST);
  console.log('Port:', process.env.SMTP_PORT);
  console.log('User:', process.env.SMTP_USER);
  console.log('Pass:', process.env.SMTP_PASS ? '*** (Password is set)' : 'MISSING!');

  if (!process.env.SMTP_PASS) {
    console.error('\nERROR: You must put your password in .env.local first!');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.titan.email',
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: parseInt(process.env.SMTP_PORT || '465') === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    debug: true, // This will print exactly what Titan Mail says back
  });

  try {
    console.log('\nAttempting to verify connection to Titan Mail...');
    await transporter.verify();
    console.log('\n✅ SUCCESS! The credentials are correct and the server accepted the login.');
  } catch (error) {
    console.error('\n❌ FAILED to connect. Error details:');
    console.error(error);
  }
}

testConnection();
