import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const USE_FIREBASE = true;

export const firebaseConfig = {
  apiKey: "AIzaSyA1-y_hL7uXYK4mxyEuc3pIYFMrs4Pnhg0",
  authDomain: "erp-v223.firebaseapp.com",
  projectId: "erp-v223",
  storageBucket: "erp-v223.firebasestorage.app",
  messagingSenderId: "251757232908",
  appId: "1:251757232908:web:835e811fc01e15563fff29"
};

let app = null, firestore = null, auth = null;

if (USE_FIREBASE) {
  app = initializeApp(firebaseConfig);
  firestore = initializeFirestore(app, {
    experimentalForceLongPolling: true,
    useFetchStreams: false
  });
  auth = getAuth(app);
}

export { app, firestore, auth };
