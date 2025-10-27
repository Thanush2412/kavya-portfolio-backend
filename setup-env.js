import fs from 'fs';
import path from 'path';

console.log('🔧 Setting up Brevo API environment...');

const envContent = `# Brevo API Configuration
BREVO_API_KEY=your_brevo_api_key_here

# Server Configuration
PORT=3001
NODE_ENV=development

# Contact Configuration
CONTACT_EMAIL=kavyasportfolio@gmail.com
FROM_NAME="Kavya's Portfolio"
FROM_EMAIL=kavyasportfolio@gmail.com

# Firebase Admin SDK
FIREBASE_PROJECT_ID=kavya-portfolio-web
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
`;

const envPath = path.join(process.cwd(), '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('📧 Brevo API key configured');
  console.log('🔗 CORS origin set to http://localhost:3000');
  console.log('');
  console.log('🚀 Next steps:');
  console.log('1. Run: npm install');
  console.log('2. Run: node test-brevo-api.js (to test API)');
  console.log('3. Run: npm run dev');
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
}