import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBbiTHI11T3IuorG3y8KDpFoVz_fquru2k",
  authDomain: "fitness-tracker-98cb7.firebaseapp.com",
  projectId: "fitness-tracker-98cb7",
  storageBucket: "fitness-tracker-98cb7.firebasestorage.app",
  messagingSenderId: "315793095880",
  appId: "1:315793095880:web:febd7b43a5cf9a588439fd"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);