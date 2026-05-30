export function renderSidebar(activePage) {
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-icon"><i class="fas fa-dumbbell"></i></div>
      <h2>FitTrack</h2>
    </div>
    <a class="nav-item ${activePage==='dashboard'?'active':''}" href="dashboard.html">
      <i class="fas fa-home"></i><span>Dashboard</span></a>
    <a class="nav-item ${activePage==='workout'?'active':''}" href="workout.html">
      <i class="fas fa-dumbbell"></i><span>Workouts</span></a>
    <a class="nav-item ${activePage==='log'?'active':''}" href="log-workout.html">
      <i class="fas fa-plus-circle"></i><span>Log Workout</span></a>
    <a class="nav-item ${activePage==='progress'?'active':''}" href="progress.html">
      <i class="fas fa-chart-line"></i><span>Progress</span></a>
    <a class="nav-item ${activePage==='profile'?'active':''}" href="profile.html">
      <i class="fas fa-user"></i><span>Profile</span></a>
    <a class="nav-item ${activePage==='timer'?'active':''}" href="timer.html">
      <i class="fas fa-stopwatch"></i><span>Timer</span></a>
    <a class="nav-item ${activePage==='ai'?'active':''}" href="ai-coach.html">
      <i class="fas fa-robot"></i><span>AI Coach</span></a>
    <div class="sidebar-spacer"></div>
    <div class="sidebar-user">
      <div class="user-avatar" id="userInitial">?</div>
      <div class="user-info">
        <p id="sidebarName">Loading...</p>
        <span>Pro Member</span>
      </div>
    </div>
    <a class="nav-item" href="#" id="logoutBtn" style="margin-top:8px;color:#ff1744">
      <i class="fas fa-sign-out-alt"></i><span>Logout</span></a>
  `;
}

export const sidebarCSS = `
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Poppins',sans-serif;}
  :root{
    --bg:#0d0d14;--sidebar:#111118;--card:#16161f;--card2:#1c1c28;
    --primary:#7b2fff;--primary-light:#9b5fff;--cyan:#00f5ff;
    --text:#e2e8f0;--muted:#555570;--success:#00e676;--danger:#ff1744;--border:#ffffff08;
  }
  body{background:var(--bg);color:var(--text);min-height:100vh;display:flex;}
  .sidebar{width:220px;min-height:100vh;background:var(--sidebar);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:24px 16px;position:fixed;left:0;top:0;bottom:0;z-index:100;}
  .sidebar-logo{display:flex;align-items:center;gap:10px;margin-bottom:36px;padding:0 8px;}
  .sidebar-logo .logo-icon{width:36px;height:36px;background:var(--primary);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1rem;color:white;}
  .sidebar-logo h2{font-size:1.1rem;font-weight:700;background:linear-gradient(135deg,#7b2fff,#00f5ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .nav-item{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:10px;color:var(--muted);text-decoration:none;font-size:0.85rem;font-weight:500;transition:0.2s;margin-bottom:4px;cursor:pointer;}
  .nav-item:hover{color:var(--text);background:#ffffff08;}
  .nav-item.active{color:white;background:var(--primary);}
  .nav-item i{width:18px;font-size:0.9rem;}
  .sidebar-spacer{flex:1;}
  .sidebar-user{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--card2);margin-top:8px;}
  .user-avatar{width:34px;height:34px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:0.85rem;color:white;font-weight:600;}
  .user-info p{font-size:0.78rem;font-weight:600;color:var(--text);}
  .user-info span{font-size:0.7rem;color:var(--muted);}
  .main{margin-left:220px;flex:1;padding:28px 32px;min-height:100vh;}
  .page-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;}
  .page-header h1{font-size:1.4rem;font-weight:700;}
  .page-header h1 span{color:var(--primary);}
  .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:24px;margin-bottom:20px;}
  .card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;}
  .card-header h3{font-size:0.95rem;font-weight:600;display:flex;align-items:center;gap:8px;}
  .card-header h3 i{color:var(--primary);}
  .form-group{margin-bottom:14px;}
  .form-group label{display:block;font-size:0.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;}
  .form-group input,.form-group select{width:100%;padding:11px 14px;background:#0a0a0f;border:1px solid #ffffff15;border-radius:8px;color:var(--text);font-size:0.88rem;font-family:'Poppins',sans-serif;outline:none;transition:0.3s;}
  .form-group input:focus,.form-group select:focus{border-color:var(--primary);box-shadow:0 0 0 3px #7b2fff15;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .btn-primary{padding:12px 24px;background:var(--primary);color:white;border:none;border-radius:10px;font-size:0.9rem;font-weight:600;cursor:pointer;font-family:'Poppins',sans-serif;transition:0.3s;}
  .btn-primary:hover{background:var(--primary-light);transform:translateY(-2px);}
  .btn-outline{padding:10px 20px;background:transparent;border:1px solid #ffffff20;border-radius:10px;color:var(--muted);cursor:pointer;font-family:'Poppins',sans-serif;transition:0.3s;}
  .btn-outline:hover{border-color:var(--danger);color:var(--danger);}
  .badge{font-size:0.7rem;padding:3px 10px;border-radius:20px;}
  .badge-success{color:var(--success);background:#00e67615;}
  .badge-primary{color:var(--primary);background:#7b2fff15;}
  .workout-item{background:#0a0a0f;border-left:2px solid var(--primary);border-radius:8px;padding:12px 16px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;transition:0.2s;}
  .workout-item:hover{background:#7b2fff08;}
  .workout-item h4{font-size:0.88rem;margin-bottom:2px;}
  .workout-item p{font-size:0.75rem;color:var(--muted);}
  .del-btn{background:none;border:none;color:var(--muted);cursor:pointer;font-size:0.9rem;padding:4px 8px;transition:0.3s;}
  .del-btn:hover{color:var(--danger);}
  .progress-bar{height:8px;background:#ffffff10;border-radius:10px;overflow:hidden;}
  .progress-fill{height:100%;background:linear-gradient(90deg,var(--primary),var(--cyan));border-radius:10px;transition:width 1s ease;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-thumb{background:var(--primary);border-radius:4px;}
  @media(max-width:900px){
    .sidebar{width:60px;padding:16px 8px;}
    .sidebar-logo h2,.nav-item span,.user-info{display:none;}
    .main{margin-left:60px;padding:16px;}
  }
`;