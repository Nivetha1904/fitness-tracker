import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  collection, addDoc, getDocs, deleteDoc,
  doc, query, where, orderBy, getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let currentUser = null;

// Auth check
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = 'index.html';
    return;
  }
  currentUser = user;

  // Get user name
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  if (userDoc.exists()) {
    const data = userDoc.data();
    const nameEl = document.getElementById('userName');
    if (nameEl) nameEl.textContent = data.name || 'Champ';
  }

  loadDashboard();
});

// Logout
window.logoutUser = async function () {
  await signOut(auth);
  window.location.href = 'index.html';
}

// Load dashboard stats + recent workouts
async function loadDashboard() {
  if (!document.getElementById('totalWorkouts')) return;

  const q = query(
    collection(db, 'workouts'),
    where('uid', '==', currentUser.uid),
    orderBy('createdAt', 'desc')
  );

  const snapshot = await getDocs(q);
  const workouts = [];
  snapshot.forEach(d => workouts.push({ id: d.id, ...d.data() }));

  // Stats
  const today = new Date().toDateString();
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const todayCount = workouts.filter(w => new Date(w.createdAt).toDateString() === today).length;
  const weekCount = workouts.filter(w => new Date(w.createdAt) >= weekAgo).length;

  document.getElementById('totalWorkouts').textContent = workouts.length;
  document.getElementById('thisWeek').textContent = weekCount;
  document.getElementById('todayWorkout').textContent = todayCount;
  document.getElementById('streak').textContent = calculateStreak(workouts);

  // Recent workouts (last 5)
  const container = document.getElementById('recentWorkouts');
  if (workouts.length === 0) {
    container.innerHTML = '<p style="color:var(--muted)">No workouts yet. Start logging! 💪</p>';
    return;
  }

  container.innerHTML = workouts.slice(0, 5).map(w => `
    <div class="workout-item">
      <div>
        <h4>${w.exercise}</h4>
        <p>${w.sets} sets × ${w.reps} reps ${w.weight > 0 ? '• ' + w.weight + ' kg' : ''} 
        • ${new Date(w.createdAt).toLocaleDateString()}</p>
      </div>
      <button class="delete-btn" onclick="deleteWorkout('${w.id}')">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

// Calculate streak
function calculateStreak(workouts) {
  if (workouts.length === 0) return 0;
  const dates = [...new Set(workouts.map(w => new Date(w.createdAt).toDateString()))];
  let streak = 0;
  let current = new Date();
  for (let i = 0; i < 30; i++) {
    if (dates.includes(current.toDateString())) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else break;
  }
  return streak;
}

// Quick log workout
window.quickLog = async function () {
  const exercise = document.getElementById('quickExercise').value;
  const sets = document.getElementById('quickSets').value;
  const reps = document.getElementById('quickReps').value;
  const weight = document.getElementById('quickWeight').value || 0;

  if (!exercise || !sets || !reps) {
    alert('Please fill exercise, sets and reps!'); return;
  }

  await addDoc(collection(db, 'workouts'), {
    uid: currentUser.uid,
    exercise, sets, reps, weight,
    createdAt: new Date().toISOString()
  });

  document.getElementById('quickExercise').value = '';
  document.getElementById('quickSets').value = '';
  document.getElementById('quickReps').value = '';
  document.getElementById('quickWeight').value = '';

  loadDashboard();
}

// Delete workout
window.deleteWorkout = async function (id) {
  await deleteDoc(doc(db, 'workouts', id));
  loadDashboard();
}

// Export for other pages
export { currentUser, db, auth };