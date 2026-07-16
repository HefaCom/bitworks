import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBnAcN_ydEV7fPsbT4JJQlTLs6Px65TP4o",
  authDomain: "bitworks-ke.firebaseapp.com",
  projectId: "bitworks-ke",
  storageBucket: "bitworks-ke.firebasestorage.app",
  messagingSenderId: "725216711775",
  appId: "1:725216711775:web:51c2bd0e78dd1188ffb7ea",
  measurementId: "G-484E0DD3H6"
};

import { getAuth } from 'firebase/auth';

// Initialise only once (important for hot-reload in dev)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);
export const auth = getAuth(app);

// Analytics is only available in the browser
export const initAnalytics = async () => {
    if (typeof window !== 'undefined' && await isSupported()) {
        return getAnalytics(app);
    }
    return null;
};



// rules_version = '2';

// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /{document=**} {
//       allow read, write: if true;
//     }
//   }
// }