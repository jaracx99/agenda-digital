// Importar SDK de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.3.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.3.1/firebase-firestore.js";

// Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyACflsLO7rLyAw6BBE7_pH6-YZaYV-8EoQ",
  authDomain: "odontomart-1568c.firebaseapp.com",
  projectId: "odontomart-1568c",
  storageBucket: "odontomart-1568c.appspot.com",
  messagingSenderId: "150773569198",
  appId: "1:150773569198:web:26da1b5643a3d5e0333f3f",
  measurementId: "G-JE805ZPZJF"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
