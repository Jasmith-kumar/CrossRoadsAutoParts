import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import cors from 'cors';
import nodemailer from 'nodemailer';

dotenv.config({ path: ['.env.local', '.env'] });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/send-email', async (req, res) => {
    try {
      const { name, email, phone, notes, subject, partInfo } = req.body;

      if (!process.env.SMTP_PASS) {
        throw new Error('SMTP_PASS is not set in environment variables');
      }

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '465'),
        secure: parseInt(process.env.SMTP_PORT || '465') === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const body = `
Hello Sales Team,

You have received a new inquiry from the website.

Customer Details:
Name: ${name}
Email: ${email}
Phone: ${phone}

${partInfo ? `Part Requested:\n${partInfo}\n` : ''}
Additional Notes / Message:
${notes || 'None provided'}
      `.trim();

      await transporter.sendMail({
        from: `"Crossroads Auto Parts Website" <${process.env.SMTP_USER}>`,
        to: process.env.SMTP_USER,
        replyTo: email,
        subject: subject || (partInfo ? `Quote Request: ${partInfo}` : 'General Website Inquiry'),
        text: body,
      });

      res.json({ success: true, message: 'Email sent successfully' });
    } catch (error: any) {
      console.error('Error sending email:', error);
      res.status(500).json({ success: false, message: error.message || 'Failed to send email' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
