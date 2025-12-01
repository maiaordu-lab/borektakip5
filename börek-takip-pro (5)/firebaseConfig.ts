
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// --- ÖNEMLİ AYARLAR ---
// 1. https://console.firebase.google.com adresine gidin.
// 2. 'borektaki1' projenizi seçin.
// 3. Sol menüden "Build" -> "Firestore Database" seçeneğine tıklayın.
// 4. "Create Database" butonuna basın.
// 5. Konum seçin (eur3 önerilir) ve "Start in Test Mode" seçerek ilerleyin.
// BU ADIMI YAPMAZSANIZ "Cloud Firestore API has not been used" HATASI ALIRSINIZ.

const firebaseConfig = {
  apiKey: "AIzaSyA8kvaUiRXygm17oSPcBqart-S1VvsUEzo",
  authDomain: "borektaki1.firebaseapp.com",
  projectId: "borektaki1",
  storageBucket: "borektaki1.firebasestorage.app",
  messagingSenderId: "678376886450",
  appId: "1:678376886450:web:ab8e6462a84ed832e879ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
