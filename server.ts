import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

interface ContactSubmission {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone?: string;
  category: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const submissions: ContactSubmission[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // Genuine backend API endpoint for contact enquiries
  app.post('/api/contact', (req, res) => {
    try {
      const { fullName, email, phone, category, subject, message, honeypot, verificationAnswer, expectedAnswer } = req.body;

      // Anti-spam honeypot check
      if (honeypot && String(honeypot).trim().length > 0) {
        return res.status(400).json({
          success: false,
          error: 'Automated submission rejected by spam protection filter.'
        });
      }

      // Human verification check
      if (Number(verificationAnswer) !== Number(expectedAnswer)) {
        return res.status(400).json({
          success: false,
          error: 'Please enter the correct verification sum to confirm human submission.'
        });
      }

      if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
        return res.status(400).json({
          success: false,
          error: 'Please provide your full name (minimum 2 characters).'
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a valid email address.'
        });
      }

      if (!subject || typeof subject !== 'string' || subject.trim().length < 4) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a clear subject line (minimum 4 characters).'
        });
      }

      if (!message || typeof message !== 'string' || message.trim().length < 15) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a detailed message (minimum 15 characters).'
        });
      }

      const now = new Date();
      const referenceCode = `IGZ-${now.getFullYear()}-${String(1000 + submissions.length + 1)}`;
      const record: ContactSubmission = {
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
        referenceCode,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone ? String(phone).trim() : undefined,
        category: category ? String(category).trim() : 'General Enquiry',
        subject: subject.trim(),
        message: message.trim(),
        submittedAt: now.toISOString(),
      };

      submissions.unshift(record);

      return res.status(201).json({
        success: true,
        referenceCode: record.referenceCode,
        submittedAt: record.submittedAt,
        summary: {
          fullName: record.fullName,
          email: record.email,
          category: record.category,
          subject: record.subject,
        },
        message: 'Your enquiry has been formally logged in the ISKCON Ghaziabad Temple Secretariat desk register.'
      });
    } catch (error) {
      console.error('Error processing contact form submission:', error);
      return res.status(500).json({
        success: false,
        error: 'An unexpected server error occurred while recording your enquiry. Please try again or contact the temple office by telephone.'
      });
    }
  });

  // Endpoint to verify an inquiry reference code
  app.get('/api/contact/:referenceCode', (req, res) => {
    const code = String(req.params.referenceCode || '').trim().toUpperCase();
    const match = submissions.find((s) => s.referenceCode.toUpperCase() === code);
    if (!match) {
      return res.status(404).json({
        found: false,
        error: 'No enquiry found matching that reference code in the current session registry.'
      });
    }
    return res.json({
      found: true,
      enquiry: {
        referenceCode: match.referenceCode,
        fullName: match.fullName,
        category: match.category,
        subject: match.subject,
        submittedAt: match.submittedAt,
        status: 'Logged for Secretariat Review'
      }
    });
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
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ISKCON Ghaziabad Heritage Portal server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
