/**
 * SmokeReset — Firebase Configuration
 * 
 * IMPORTANT: Replace these placeholder values with your actual Firebase
 * project credentials before deploying to production.
 * 
 * Steps:
 * 1. Go to https://console.firebase.google.com
 * 2. Create a new project or use existing one
 * 3. Enable Authentication > Google sign-in provider
 * 4. Create a Firestore database
 * 5. Copy your web app config here
 */

export const FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'smokereset-app.firebaseapp.com',
  projectId: 'smokereset-app',
  storageBucket: 'smokereset-app.appspot.com',
  messagingSenderId: '000000000000',
  appId: 'YOUR_APP_ID',
  measurementId: 'YOUR_MEASUREMENT_ID',
};

/** Firestore collection names */
export const COLLECTIONS = {
  USERS: 'users',
  USAGE_LOGS: 'usageLogs',
  PLANS: 'plans',
} as const;
