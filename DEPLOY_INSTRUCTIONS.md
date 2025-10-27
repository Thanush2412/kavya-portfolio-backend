# Backend Deployment Instructions

This is the backend server for Kavya's Portfolio.

## Features
- Contact form handling with email notifications via Brevo
- Firebase Firestore integration for data persistence
- REST API endpoints for portfolio management
- CORS enabled for frontend integration
- Security middleware (Helmet, Rate Limiting)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `env.example` to `.env`
   - Fill in all required values (see below)

4. Run the server:
   ```bash
   npm start
   ```

## Environment Variables

Required environment variables (set in `.env` file):

```
# Server Configuration
PORT=5000
NODE_ENV=production

# Brevo Email Service
BREVO_API_KEY=your_brevo_api_key

# Contact Configuration
CONTACT_EMAIL=kavyasportfolio@gmail.com
FROM_EMAIL=kavyasportfolio@gmail.com

# Firebase Admin SDK
FIREBASE_PROJECT_ID=kavya-portfolio-web
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@kavya-portfolio-web.iam.gserviceaccount.com
```

## API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

## Production Deployment

1. Ensure all environment variables are set
2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name portfolio-backend
   pm2 save
   pm2 startup
   ```

3. Configure reverse proxy (nginx) if needed
4. Set up SSL certificate
5. Configure firewall rules

## Support

For issues or questions, contact the development team.

