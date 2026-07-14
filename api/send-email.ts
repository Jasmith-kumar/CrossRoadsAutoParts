import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { name, email, phone, notes, subject, partInfo } = req.body;

    if (!process.env.SMTP_PASS) {
      throw new Error('SMTP_PASS is not set in environment variables');
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.titan.email',
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: parseInt(process.env.SMTP_PORT || '465') === 465,
      auth: {
        user: process.env.SMTP_USER || 'sales@crossroadsautoparts.us',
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
      from: `"Crossroads Auto Parts Website" <${process.env.SMTP_USER || 'sales@crossroadsautoparts.us'}>`,
      to: process.env.SMTP_USER || 'sales@crossroadsautoparts.us',
      replyTo: email,
      subject: subject || (partInfo ? `Quote Request: ${partInfo}` : 'General Website Inquiry'),
      text: body,
    });

    res.json({ success: true, message: 'Email sent successfully' });
  } catch (error: any) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to send email' });
  }
}
