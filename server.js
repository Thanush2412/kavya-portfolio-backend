import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(helmet());

// Rate limiting to prevent abuse
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Max 5 requests per 15 minutes per IP
  message: 'Too many requests from this IP, please try again after 15 minutes',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/contact', apiLimiter);

// Import email service
import { sendEmailViaBrevo } from './src/services/emailService.js';

// Get required environment variables
const getEnvVar = (key, optional = false) => {
  const value = process.env[key];
  if (!value && !optional) {
    console.error(`❌ Missing required environment variable: ${key}`);
    if (!optional) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
  return value;
};

const CONTACT_EMAIL = getEnvVar('CONTACT_EMAIL');
const FROM_EMAIL = getEnvVar('FROM_EMAIL', true) || getEnvVar('CONTACT_EMAIL');

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Portfolio Backend',
    brevo: 'Configured'
  });
});

// Contact form submission endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email format.' });
  }

  try {
    console.log('📧 Processing contact form submission...');
    console.log('📧 From:', name, `<${email}>`);
    console.log('📧 To:', CONTACT_EMAIL);

    // Email to portfolio owner
    const ownerEmailData = {
      sender: {
        name: name,
        email: email
      },
      to: [
        {
          email: CONTACT_EMAIL,
          name: 'Kavya\'s Portfolio'
        }
      ],
      subject: `New Contact Form Message from ${name}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #ff6b35;">New Message from Your Portfolio</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="border: 1px solid #eee; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">${message}</p>
          <p>This message was sent from your portfolio contact form.</p>
          <p>Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
      textContent: `New Message from Your Portfolio\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n\nThis message was sent from your portfolio contact form. Reply directly to this email to respond to ${name}.`
    };

    // Send email to owner
    console.log('📧 Sending email to portfolio owner...');
    const ownerResult = await sendEmailViaBrevo(ownerEmailData);
    console.log('✅ Email sent to owner successfully!');
    console.log('📧 Message ID:', ownerResult.messageId);

    // Send confirmation email to user
    const confirmationEmailData = {
      sender: {
        name: process.env.FROM_NAME || 'Kavya\'s Portfolio',
        email: FROM_EMAIL
      },
      to: [
        {
          email: email,
          name: name
        }
      ],
      subject: `Confirmation: Your message to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'} has been received`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #ff6b35;">Hello ${name},</h2>
          <p>Thank you for reaching out to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'}!</p>
          <p>This is an automatic confirmation that your message has been received and I will get back to you as soon as possible.</p>
          <p><strong>Your Message:</strong></p>
          <p style="border: 1px solid #eee; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">${message}</p>
          <p>In the meantime, feel free to explore more of my work at <a href="${process.env.CORS_ORIGIN || 'http://localhost:3000'}" style="color: #ff6b35; text-decoration: none;">${process.env.CORS_ORIGIN || 'http://localhost:3000'}</a>.</p>
          <p>Best regards,</p>
          <p>${process.env.FROM_NAME || 'Kavya\'s Portfolio'}</p>
        </div>
      `,
      textContent: `Hello ${name},\n\nThank you for reaching out to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'}!\n\nThis is an automatic confirmation that your message has been received and I will get back to you as soon as possible.\n\nYour Message:\n${message}\n\nIn the meantime, feel free to explore more of my work at ${process.env.CORS_ORIGIN || 'http://localhost:3000'}.\n\nBest regards,\n${process.env.FROM_NAME || 'Kavya\'s Portfolio'}`
    };

    console.log('📧 Sending confirmation email to user...');
    const confirmationResult = await sendEmailViaBrevo(confirmationEmailData);
    console.log('✅ Confirmation email sent successfully!');
    console.log('📧 Confirmation Message ID:', confirmationResult.messageId);

    res.json({
      success: true,
      message: 'Message sent successfully!',
      messageId: ownerResult.messageId,
      confirmationMessageId: confirmationResult.messageId
    });

  } catch (error) {
    console.error('❌ Error sending message:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to send message.' 
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Brevo API configured`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 CORS Origin: ${process.env.CORS_ORIGIN || 'http://localhost:3000'}`);
});