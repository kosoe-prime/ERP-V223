import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const USE_FIREBASE = true;

export const firebaseConfig = {
  apiKey: "AIzaSyAh4Jd5mRdVtJC_xtdm29dX_0fH8OAiRjM",
  authDomain: "erp-223.firebaseapp.com",
  projectId: "erp-223",
  storageBucket: "erp-223.firebasestorage.app",
  messagingSenderId: "927611288796",
  appId: "1:927611288796:web:1d1323cefac1c793918819"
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
