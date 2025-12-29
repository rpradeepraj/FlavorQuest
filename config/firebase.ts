// Firebase Configuration
// Get these values from your Firebase Console:
// 1. Go to https://console.firebase.google.com
// 2. Create or select a project
// 3. Go to Project Settings > General > Your apps > Web app
// 4. Copy the config values below

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Firebase configuration object
// IMPORTANT: Replace these placeholder values with your actual Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAu7F9UhLKx0cGjU2pK1eZsK6tS7Q1E-VE",
    authDomain: "pradeep67-d3a53.firebaseapp.com",
    projectId: "pradeep67-d3a53",
    storageBucket: "pradeep67-d3a53.firebasestorage.app",
    messagingSenderId: "53063510088",
    appId: "1:53063510088:web:5da38b5eb5ee6cc0fed07d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Add scopes if needed
googleProvider.addScope('profile');
googleProvider.addScope('email');

// Set custom parameters
googleProvider.setCustomParameters({
    prompt: 'select_account'
});

export default app;
