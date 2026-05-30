import { auth } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { db } from './firebase-config.js';
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Toggle between login and signup
window.toggleForm = function() {
  const login = document.getElementById('loginForm');
  const signup = document.getElementById('signupForm');
  if (login.style.display === 'none') {
    login.style.display = 'block';
    signup.style.display = 'none';
  } else {
    login.style.display = 'none';
    signup.style.display = 'block';
  }
}

// Show message
function showMessage(msg, color) {
  const el = document.getElementById('authMessage');
  el.textContent = msg;
  el.style.color = color;
  el.style.background = color === 'red' ? '#fff5f5' : '#f0fff4';
}

// Register
window.registerUser = async function() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  if (!name || !email || !password) {
    showMessage('Please fill all fields!', 'red'); return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', userCred.user.uid), {
      name, email, uid: userCred.user.uid,
      age: '', weight: '', goal: 'weight-loss',
      createdAt: new Date().toISOString()
    });
    showMessage('Account created! Redirecting...', 'green');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
  } catch (err) {
    showMessage(err.message, 'red');
  }
}

// Login
window.loginUser = async function() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showMessage('Please fill all fields!', 'red'); return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showMessage('Login successful! Redirecting...', 'green');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
  } catch (err) {
    showMessage('Invalid email or password!', 'red');
  }
}

// Auto redirect if already logged in
onAuthStateChanged(auth, (user) => {
  if (user) window.location.href = 'dashboard.html';
});