import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
    apiKey: "AIzaSyBVs_vc7pYLJTmo-u9RlaoqrPyja2qeUGg",
    authDomain: "bitworks-f8ff4.firebaseapp.com",
    projectId: "bitworks-f8ff4",
    storageBucket: "bitworks-f8ff4.firebasestorage.app",
    messagingSenderId: "104514717622",
    appId: "1:104514717622:web:0357e7685bcbd40fc3e317",
    measurementId: "G-JR7FWH5CZQ"
};

// Initialise only once (important for hot-reload in dev)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);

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