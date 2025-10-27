import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Firebase Admin
let app;

if (!admin.apps.length) {
  try {
    // Try to initialize with service account if available
    if (process.env.FIREBASE_PRIVATE_KEY) {
      const serviceAccount = {
        projectId: process.env.FIREBASE_PROJECT_ID || 'kavya-portfolio-web',
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      };

      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('🔥 Firebase Admin initialized with service account');
    } else {
      // Initialize without credentials (will use default credentials)
      app = admin.initializeApp({
        projectId: process.env.FIREBASE_PROJECT_ID || 'kavya-portfolio-web',
      });
      console.log('🔥 Firebase Admin initialized (using application default credentials)');
    }
  } catch (error) {
    console.error('❌ Firebase Admin initialization error:', error.message);
    // Continue without Firebase for now
  }
} else {
  app = admin.app();
  console.log('🔥 Using existing Firebase Admin app');
}

// Initialize Firestore
export const db = admin.firestore();

export default app;
