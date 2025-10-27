# Portfolio Backend API

Node.js Express backend server for Kavya's Portfolio with Firebase Firestore integration and Brevo email service.

## 🚀 Features

- **Contact Form Handling**: Process contact form submissions with email notifications
- **Email Service**: Brevo API integration for reliable email delivery
- **Firebase Integration**: Store contact submissions and portfolio data in Firestore
- **Security**: Helmet.js, Rate Limiting, CORS protection
- **Error Handling**: Comprehensive error handling and logging

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Firestore enabled
- Brevo account with API key

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp env.example .env
```

Edit `.env` with your credentials:

```env
# Server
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

### 3. Run the Server

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

## 📡 API Endpoints

### Contact Form

**POST** `/api/contact`

Submit a contact form submission.

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in working with you."
}
```

Response:
```json
{
  "success": true,
  "message": "Contact form submitted successfully"
}
```

### Health Check

**GET** `/api/health`

Check if the server is running.

Response:
```json
{
  "status": "ok",
  "timestamp": "2025-01-27T10:00:00.000Z"
}
```

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── firebase.js         # Firebase Admin SDK configuration
│   ├── middleware/
│   │   └── index.js            # Middleware (helmet, cors, rate limit, error handler)
│   ├── models/
│   │   └── index.js            # Firestore data models
│   ├── routes/
│   │   ├── contactRoutes.js    # Contact form routes
│   │   └── adminRoutes.js     # Admin routes
│   └── services/
│       ├── index.js            # Contact service logic
│       └── emailService.js     # Brevo email service
├── server.js                   # Main server file
├── package.json                # Dependencies and scripts
├── env.example                 # Environment variables template
└── README.md                   # This file
```

## 🚢 Deployment

See [DEPLOY_INSTRUCTIONS.md](./DEPLOY_INSTRUCTIONS.md) for detailed deployment instructions.

### Quick Deploy

Using PM2:
```bash
npm install -g pm2
pm2 start server.js --name portfolio-backend
pm2 save
```

## 🔒 Security

- **Helmet.js**: Security HTTP headers
- **Rate Limiting**: 100 requests per 15 minutes
- **CORS**: Configured for specific origins
- **Input Validation**: Email and data validation
- **Error Handling**: No sensitive data in error messages

## 📝 License

Copyright © 2025 - All rights reserved

## 👤 Developer

Made with ❤️ by Thanush
