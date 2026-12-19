/* ==================================================================
   ICONS
================================================================== */
const ICONS = {
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  crown:'<path d="M2 18h20M2 7l5 5 5-9 5 9 5-5v11H2z"/>',
  rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  wallet:'<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  megaphone:'<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  coin:'<circle cx="12" cy="12" r="10"/><path d="M12 6v12"/><path d="M15 9.5a2.5 2.5 0 0 0-2.5-2.5h-1a2.5 2.5 0 0 0 0 5h1a2.5 2.5 0 0 1 0 5h-1A2.5 2.5 0 0 1 9 14.5"/>',
  heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  gift:'<path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
  lock:'<rect x="5" y="11" width="14" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
  edit:'<path d="M11 4H4v16h16v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  send:'<path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  loader:'<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>'
};
function icon(name, size=18){
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`;
}

/* ==================================================================
   CONFIG
================================================================== */
const AI_API = 'https://xeontecnology.online/openai/v1/chat/completions';
const AI_KEY = 'sk-cayle-b5c2e8fb5c1b270b6754b48c9031d6e7b9bfb709';
const AI_MODEL = 'gpt-5.4-mini';

const PAYGATE_BASE = 'https://payget.marilang.com';
const PAYGATE_CREATE = PAYGATE_BASE + '/v1/payments';
const PAYGATE_STATUS = (id) => `${PAYGATE_BASE}/v1/payments/${encodeURIComponent(id)}`;

const ROLES = {
  user:     { name:'User',      color:'#64748b', icon:'user'   },
  vip:      { name:'VIP',       color:'#f59e0b', icon:'crown'  },
  pro:      { name:'Pro',       color:'#8b5cf6', icon:'rocket' },
  eksklusif:{ name:'Eksklusif', color:'#ec4899', icon:'star'   },
  admin:    { name:'Admin',     color:'#ef4444', icon:'shield' }
};
const ROLE_ORDER = { user:0, vip:1, pro:2, eksklusif:3, admin:4 };

const PACKAGES = [
  { id:'p1', name:'Starter',   price:10000,  reaction:50,  ai:5,        role:'user',      tag:'',         desc:'Paket awal untuk mencoba' },
  { id:'p2', name:'Basic',     price:20000,  reaction:70,  ai:14,       role:'user',      tag:'',         desc:'Lebih hemat, lebih banyak' },
  { id:'p3', name:'Plus',      price:25000,  reaction:85,  ai:20,       role:'user',      tag:'',         desc:'Paling seimbang' },
  { id:'p4', name:'VIP',       price:100000, reaction:150, ai:250,      role:'vip',       tag:'POPULER',  desc:'Akses fitur VIP' },
  { id:'p5', name:'VIP+',      price:170000, reaction:250, ai:500,      role:'vip',       tag:'',         desc:'VIP dengan limit besar' },
  { id:'p6', name:'Pro',       price:250000, reaction:350, ai:1000000,  role:'pro',       tag:'BEST',     desc:'Limit AI 1 juta' },
  { id:'p7', name:'Eksklusif', price:350000, reaction:450, ai:2000000,  role:'eksklusif', tag:'TERMURAH', desc:'Semua fitur + limit 2 juta' }
];

const DEFAULT_ANNOUNCEMENT = '🎉 Selamat datang di NexusPorto! Dapatkan paket Eksklusif untuk limit AI 2 juta.';

/* ==================================================================
   STORAGE
================================================================== */
const store = {
  users:      () => JSON.parse(localStorage.getItem('np_users') || '[]'),
  saveUsers:  u  => localStorage.setItem('np_users', JSON.stringify(u)),
  ann:        () => localStorage.getItem('np_ann') ?? DEFAULT_ANNOUNCEMENT,
  setAnn:     a  => localStorage.setItem('np_ann', a),
  broadcasts: () => JSON.parse(localStorage.getItem('np_broadcasts') || '[]'),
  saveBroadcasts: b => localStorage.setItem('np_broadcasts', JSON.stringify(b)),
  session:    () => localStorage.getItem('np_session'),
  setSession: id => localStorage.setItem('np_session', id),
  clearSession:() => localStorage.removeItem('np_session'),
  pendingOrders: () => JSON.parse(localStorage.getItem('np_pending_orders') || '[]'),
  savePendingOrders: o => localStorage.setItem('np_pending_orders', JSON.stringify(o)),
  reactionHistory: () => JSON.parse(localStorage.getItem('np_reaction_history') || '[]'),
  saveReactionHistory: h => localStorage.setItem('np_reaction_history', JSON.stringify(h))
};

/* ==================================================================
   HELPERS
================================================================== */
function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function fmt(n){ return Number(n||0).toLocaleString('id-ID'); }
function rupiah(n){ return 'Rp ' + fmt(n); }
function uid(){ return 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function hashPw(s){ let h=5381; for(let i=0;i<s.length;i++) h=((h<<5)+h)+s.charCodeAt(i); return 'h'+(h>>>0).toString(36)+'_'+s.length; }
function initials(name){ return (name||'U').trim().slice(0,2).toUpperCase(); }

function toast(msg, type='info'){
  const el = document.createElement('div');
  el.className = 'toast-item ' + type;
  const ic = type==='success'?'check': type==='error'?'x':'info';
  el.innerHTML = icon(ic,16) + '<span>' + esc(msg) + '</span>';
  document.getElementById('toast').appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(20px)'; el.style.transition='.3s'; setTimeout(()=>el.remove(),300); }, 3200);
}

/* ==================================================================
   APP STATE
================================================================== */
const app = {
  user: null,
  page: 'dashboard',
  chat: [],
  adminRoleFilter: 'all',
  adminSearch: ''
};

/* ==================================================================
   AUTH
================================================================== */
function showTab(tab){
  document.querySelectorAll('.auth-tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  ['formLogin','formRegister','formForgot'].forEach(f=>document.getElementById(f).classList.add('hidden'));
  if(tab==='forgot'){
    document.getElementById('formForgot').classList.remove('hidden');
    document.getElementById('authTitle').textContent = 'Lupa Password';
    document.getElementById('authSub').textContent = 'Masukkan email & password baru kamu.';
    document.getElementById('authTabs').style.display = 'none';
  } else {
    document.getElementById('authTabs').style.display = 'flex';
    document.getElementById(tab==='login'?'formLogin':'formRegister').classList.remove('hidden');
    document.getElementById('authTitle').textContent = tab==='login' ? 'Masuk ke NexusPorto' : 'Buat Akun Baru';
    document.getElementById('authSub').textContent = tab==='login' ? 'Selamat datang kembali! Silakan masuk.' : 'Daftar gratis, mulai berlangganan kapan saja.';
  }
  authMsg('');
}
document.querySelectorAll('.auth-tab').forEach(b=>b.addEventListener('click', ()=>showTab(b.dataset.tab)));

function authMsg(text, type='error'){
  const el = document.getElementById('authMsg');
  if(!text){ el.className='auth-msg'; el.textContent=''; return; }
  el.className = 'auth-msg show ' + type;
  el.innerHTML = icon(type==='error'?'x':'check',16) + '<span>'+esc(text)+'</span>';
}

function doLogin(e){
  e.preventDefault();
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  const found = store.users().find(x => x.username.toLowerCase()===u.toLowerCase() || x.email.toLowerCase()===u.toLowerCase());
  if(!found){ authMsg('Username/email tidak ditemukan.'); return false; }
  if(found.password !== hashPw(p)){ authMsg('Password salah.'); return false; }
  store.setSession(found.id);
  app.user = found;
  authMsg('');
  enterApp();
  return false;
}

function doRegister(e){
  e.preventDefault();
  const username = document.getElementById('regUser').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  if(username.length < 3){ authMsg('Username minimal 3 karakter.'); return false; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ authMsg('Email tidak valid.'); return false; }
  if(pass.length < 6){ authMsg('Password minimal 6 karakter.'); return false; }
  const users = store.users();
  if(users.some(u=>u.username.toLowerCase()===username.toLowerCase())){ authMsg('Username sudah dipakai.'); return false; }
  if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){ authMsg('Email sudah terdaftar.'); return false; }
  const nu = { id:uid(), username, email, password:hashPw(pass), role:'user', limitReaction:5, limitAI:2, balance:0, createdAt:Date.now() };
  users.push(nu);
  store.saveUsers(users);
  store.setSession(nu.id);
  app.user = nu;
  authMsg('Akun berhasil dibuat!', 'success');
  setTimeout(()=>{ authMsg(''); enterApp(); }, 500);
  return false;
}

function doForgot(e){
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value.trim();
  const pass = document.getElementById('forgotPass').value;
  if(pass.length < 6){ authMsg('Password baru minimal 6 karakter.'); return false; }
  const users = store.users();
  const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
  if(idx < 0){ authMsg('Email tidak terdaftar.'); return false; }
  users[idx].password = hashPw(pass);
  store.saveUsers(users);
  authMsg('Password berhasil direset! Silakan masuk.', 'success');
  setTimeout(()=>{ showTab('login'); }, 900);
  return false;
}

function doLogout(){
  store.clearSession();
  app.user = null;
  document.getElementById('app').classList.add('hidden');
  document.getElementById('auth').classList.remove('hidden');
  document.getElementById('loginUser').value = '';
  document.getElementById('loginPass').value = '';
  showTab('login');
}

function ensureAdmin(){
  const users = store.users();
  if(!users.some(u => u.role === 'admin')){
    users.push({
      id:uid(), username:'admin', email:'admin@nexus.id', password:hashPw('admin123'),
      role:'admin', limitReaction:999999, limitAI:999999, balance:0, createdAt:Date.now()
    });
    store.saveUsers(users);
  }
}
/* ==================================================================
   ENTER APP
================================================================== */
function enterApp(){
  document.getElementById('auth').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  updateUserUI();
  renderNav();
  navigate('dashboard');
  updateAnnouncementBar();
}

function updateUserUI(){
  const u = app.user;
  if(!u) return;
  const r = ROLES[u.role] || ROLES.user;
  document.getElementById('sideAvatar').textContent = initials(u.username);
  document.getElementById('topAvatar').textContent = initials(u.username);
  document.getElementById('sideName').textContent = u.username;
  document.getElementById('sideRole').textContent = r.name;
  document.getElementById('topName').textContent = u.username;
  const pill = document.getElementById('topRole');
  pill.style.background = r.color + '22';
  pill.style.color = r.color;
  pill.innerHTML = icon(r.icon,11) + ' ' + r.name;
}

function refreshUser(){
  const fresh = store.users().find(x=>x.id === app.user.id);
  if(fresh){ app.user = fresh; updateUserUI(); }
}

function saveUser(u){
  const users = store.users();
  const idx = users.findIndex(x=>x.id===u.id);
  if(idx >= 0){ users[idx] = u; store.saveUsers(users); }
}

/* ==================================================================
   SIDEBAR & NAV
================================================================== */
function toggleSidebar(){
  const sb = document.getElementById('sidebar');
  const main = document.getElementById('main');
  if(window.innerWidth <= 900){ sb.classList.toggle('open'); }
  else { sb.classList.toggle('collapsed'); main.classList.toggle('full'); }
}

function renderNav(){
  const u = app.user;
  const isAdmin = u.role === 'admin';
  const items = [
    { sec:'Menu Utama' },
    { id:'dashboard',   label:'Dashboard',        icon:'home' },
    { id:'langganan',   label:'Langganan',        icon:'gift' },
    { id:'reaction',    label:'Reaction Channel', icon:'heart' },
    { id:'emoji',       label:'Emoji',            icon:'smile' },
    { id:'member',      label:'Member',           icon:'users' },
    { id:'ai',          label:'AI Chat',          icon:'bolt' },
    { id:'topup',       label:'Top Up',           icon:'coin' },
    { id:'settings',    label:'Pengaturan',       icon:'settings' }
  ];
  if(isAdmin){
    items.push({ sec:'Admin' });
    items.push({ id:'admin',     label:'Admin Panel', icon:'shield' });
    items.push({ id:'broadcast', label:'Broadcast',   icon:'megaphone' });
  }
  document.getElementById('nav').innerHTML = items.map(it=>{
    if(it.sec) return `<div class="nav-section">${it.sec}</div>`;
    return `<button class="nav-item ${app.page===it.id?'active':''}" onclick="navigate('${it.id}')">
      ${icon(it.icon,18)}<span>${it.label}</span>
    </button>`;
  }).join('');
}

function navigate(page){
  app.page = page;
  if(page !== 'admin'){ app.adminRoleFilter = 'all'; app.adminSearch = ''; }
  renderNav();
  renderPage();
  if(window.innerWidth <= 900) document.getElementById('sidebar').classList.remove('open');
}

/* ==================================================================
   PAGE RENDERER
================================================================== */
function renderPage(){
  const pages = {
    dashboard: renderDashboard, langganan: renderLangganan,
    reaction:  renderReaction,  emoji:     renderEmoji,
    member:    renderMember,    ai:        renderAI,
    topup:     renderTopup,     settings:  renderSettings,
    admin:     renderAdmin,     broadcast: renderBroadcast
  };
  document.getElementById('content').innerHTML = (pages[app.page] || renderDashboard)();
  if(app.page === 'ai') scrollChatToBottom();
}

/* ---------- DASHBOARD ---------- */
function renderDashboard(){
  const u = app.user;
  const r = ROLES[u.role] || ROLES.user;
  const isAdmin = u.role === 'admin';
  return `
    <div class="page-header"><h1>Dashboard</h1><p>Selamat datang, ${esc(u.username)} 👋</p></div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="color:${r.color}">${icon(r.icon,22)}</div>
        <div class="stat-value">${r.name}</div>
        <div class="stat-label">Role Akun</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="color:#ec4899">${icon('heart',22)}</div>
        <div class="stat-value">${fmt(u.limitReaction)}</div>
        <div class="stat-label">Limit Reaction Ch</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="color:#8b5cf6">${icon('bolt',22)}</div>
        <div class="stat-value">${fmt(u.limitAI)}</div>
        <div class="stat-label">Limit AI</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="color:#22c55e">${icon('wallet',22)}</div>
        <div class="stat-value">${rupiah(u.balance)}</div>
        <div class="stat-label">Saldo</div>
      </div>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <div class="stat-icon" style="color:${r.color};margin:0">${icon(r.icon,24)}</div>
        <div style="flex:1;min-width:200px">
          <div style="font-weight:700;font-size:16px;margin-bottom:2px">Status Langganan</div>
          <div style="color:var(--muted);font-size:13px">${isAdmin ? 'Anda adalah Administrator sistem.' : `Role aktif: ${r.name} — limit berlaku kumulatif.`}</div>
        </div>
        ${isAdmin ? '' : `<button class="btn btn-primary" onclick="navigate('langganan')">${icon('gift',16)} Lihat Paket</button>`}
      </div>
    </div>
    ${isAdmin ? `
    <div class="card">
      <h3 style="font-size:16px;margin-bottom:12px">${icon('shield',18)} Ringkasan Sistem</h3>
      <div style="display:flex;gap:24px;flex-wrap:wrap;color:var(--muted);font-size:13px">
        <div>Total User: <b style="color:var(--text)">${store.users().length}</b></div>
        <div>Total Broadcast: <b style="color:var(--text)">${store.broadcasts().length}</b></div>
        <div>Paket: <b style="color:var(--text)">${PACKAGES.length}</b></div>
      </div>
    </div>` : ''}
  `;
}

/* ---------- LANGGANAN ---------- */
function renderLangganan(){
  const u = app.user;
  const pending = store.pendingOrders().filter(o => o.userId === u.id && o.type==='package');
  const pendingHtml = pending.length ? `
    <div class="card" style="margin-bottom:20px;border-color:var(--warn)">
      <h3 style="font-size:15px;margin-bottom:12px">${icon('info',17)} Pembayaran Tertunda</h3>
      ${pending.map(o=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
          <div style="flex:1">
            <div style="font-weight:600">${rupiah(o.amount)}</div>
            <div style="font-size:11.5px;color:var(--muted)">${esc(o.reference)}</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="resumePayment('${o.reference}')">Lanjutkan</button>
          <button class="btn btn-danger btn-sm" onclick="cancelPending('${o.reference}')">Batalkan</button>
        </div>`).join('')}
    </div>` : '';
  const cards = PACKAGES.map(p=>{
    const r = ROLES[p.role];
    return `
      <div class="pkg-card ${p.tag ? 'featured' : ''}">
        ${p.tag ? `<div class="pkg-tag">${p.tag}</div>` : ''}
        <div class="pkg-icon" style="color:${r.color}">${icon(r.icon,24)}</div>
        <div class="pkg-name">${p.name}</div>
        <div style="font-size:12px;color:var(--muted);margin-bottom:10px">${p.desc}</div>
        <div class="pkg-price">${rupiah(p.price)}</div>
        <ul class="pkg-features">
          <li>${icon('heart',15)} ${fmt(p.reaction)} Limit Reaction</li>
          <li>${icon('bolt',15)} ${fmt(p.ai)} Limit AI</li>
          <li>${icon(r.icon,15)} Role ${r.name}</li>
        </ul>
        <button class="btn btn-primary btn-block" onclick="buyPackage('${p.id}')">${icon('gift',16)} Beli Sekarang</button>
      </div>`;
  }).join('');
  return `
    <div class="page-header"><h1>Langganan</h1><p>Pilih paket — limit langsung masuk otomatis setelah pembayaran berhasil.</p></div>
    <div class="card" style="margin-bottom:22px;background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(139,92,246,.1));border-color:rgba(99,102,241,.3)">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <div style="color:var(--accent2)">${icon('info',20)}</div>
        <div style="font-size:13.5px;color:#c7d2fe">
          Limit saat ini: <b>${fmt(u.limitReaction)} Reaction</b> · <b>${fmt(u.limitAI)} AI</b> ·
          Role: <b>${(ROLES[u.role]||ROLES.user).name}</b>
        </div>
      </div>
    </div>
    ${pendingHtml}
    <div class="pkg-grid">${cards}</div>
  `;
}

function resumePayment(reference){
  const order = store.pendingOrders().find(o => o.reference === reference);
  if(!order){ toast('Order tidak ditemukan.', 'error'); return; }
  showPaymentModal(order.reference, order.paymentId, order.amount, order.pay, order.type, order.pkgId);
}

function cancelPending(reference){
  const list = store.pendingOrders().filter(o => o.reference !== reference);
  store.savePendingOrders(list);
  toast('Pembayaran dibatalkan.', 'info');
  renderPage();
}

/* ---------- REACTION CHANNEL ---------- */
function renderReaction(){
  const u = app.user;
  const history = store.reactionHistory();
  const emojis = ['👍','❤️','🔥','💩','😂','😢','🤭','😵','💦','🎲','💪','❌','👎','☝️','😡'];
  const log = history.length
    ? history.slice().reverse().map(h=>`
        <div class="log-item">
          <span style="font-size:16px">${h.emoji}</span>
          <span style="flex:1">
            <b>${esc(h.channel)}</b> · <span style="color:var(--muted)">${esc(h.postId||'-')}</span><br>
            <small style="color:var(--muted)">${h.count} reaction · ${esc(h.status)}</small>
          </span>
          <span style="color:var(--muted);font-size:11px">${new Date(h.time).toLocaleString('id-ID')}</span>
        </div>`).join('')
    : `<div style="color:var(--muted);font-size:13px">Belum ada reaction channel. Isi form di atas lalu kirim.</div>`;
  return `
    <div class="page-header">
      <h1>Reaction Channel</h1>
      <p>Kirim reaction ke postingan Saluran WhatsApp (WhatsApp Channel). 1 limit = 1 reaction.</p>
    </div>
    <div class="card" style="margin-bottom:20px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;font-size:13.5px">
        <span style="color:#ec4899">${icon('heart',18)}</span>
        <span>Limit Reaction Ch tersisa: <b>${fmt(u.limitReaction)}</b></span>
      </div>
      <div class="field">
        <label>Link / ID Channel WhatsApp</label>
        <input type="text" id="rcChannel" placeholder="https://whatsapp.com/channel/... atau 120363xxxx@newsletter">
      </div>
      <div class="field">
        <label>Link / ID Postingan (Server ID)</label>
        <input type="text" id="rcPost" placeholder="Link pesan channel atau server_id">
      </div>
      <div class="field">
        <label>Pilih Emoji Reaction (boleh lebih dari satu)</label>
        <div class="emoji-pick">
          ${emojis.map(e=>`
            <label>
              <input type="checkbox" class="rc-emoji" value="${e}">
              <span>${e}</span>
            </label>`).join('')}
        </div>
      </div>
      <div class="field">
        <label>Jumlah Reaction per Emoji (1 limit = 1 reaction)</label>
        <input type="number" id="rcCount" value="1" min="1" max="${u.limitReaction || 1}">
        <small style="color:var(--muted);font-size:12px">Contoh: pilih 4 emoji × 10 reaction = 40 limit terpakai.</small>
      </div>
      <button class="btn btn-primary" onclick="applyReaction()">${icon('heart',16)} Kirim Reaction Channel</button>
    </div>
    <div class="card">
      <h3 style="font-size:15px;margin-bottom:14px">${icon('chat',17)} Riwayat Reaction Channel</h3>
      <div class="reaction-log" id="rcLog">${log}</div>
    </div>
  `;
}

async function applyReaction(){
  refreshUser();
  const u = app.user;
  if(u.limitReaction <= 0){ toast('Limit reaction habis. Beli paket dulu.', 'error'); return; }
  const channel = document.getElementById('rcChannel').value.trim();
  const postId  = document.getElementById('rcPost').value.trim();
  const count   = Math.max(1, parseInt(document.getElementById('rcCount').value) || 1);
  const selected = [...document.querySelectorAll('.rc-emoji:checked')].map(el=>el.value);
  if(!channel){ toast('Isi link/ID channel dulu.', 'error'); return; }
  if(!selected.length){ toast('Pilih minimal 1 emoji reaction.', 'error'); return; }
  const totalNeeded = selected.length * count;
  if(totalNeeded > u.limitReaction){ toast(`Limit tidak cukup. Butuh ${totalNeeded}, tersisa ${u.limitReaction}.`, 'error'); return; }

  const btn = document.querySelector('button[onclick="applyReaction()"]');
  if(btn){ btn.disabled = true; btn.innerHTML = icon('loader',16) + ' Mengirim...'; }

  const targetLink = postId.startsWith('http') ? postId : (channel.startsWith('http') && postId ? channel.replace(/\/$/, '') + '/' + postId.replace(/^\//, '') : channel);
  let sent = 0;
  const errors = [];
  try {
    for (const emoji of selected) {
      for (let i = 0; i < count; i++) {
        const response = await fetch('/api/reaction', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: 'react', link: targetLink, rest: emoji })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false || result.error) {
          throw new Error(result.message || result.error || `API Reaction CH HTTP ${response.status}`);
        }
        sent++;
        if (sent < totalNeeded) await new Promise(resolve => setTimeout(resolve, 2100));
      }
    }
    u.limitReaction = Math.max(0, (u.limitReaction || 0) - sent);
    saveUser(u);
    const hist = store.reactionHistory();
    hist.push({ channel, postId, emoji:selected.join(' '), count:sent, status:'Terkirim via API', time:Date.now() });
    store.saveReactionHistory(hist);
    toast(`${sent} reaction berhasil dikirim melalui API.`, 'success');
  } catch (err) {
    if (sent > 0) {
      u.limitReaction = Math.max(0, (u.limitReaction || 0) - sent);
      saveUser(u);
      const hist = store.reactionHistory();
      hist.push({ channel, postId, emoji:selected.join(' '), count:sent, status:`Sebagian terkirim: ${err.message}`, time:Date.now() });
      store.saveReactionHistory(hist);
    }
    toast(`Reaction terkirim ${sent}/${totalNeeded}. ${err.message}`, 'error');
  } finally {
    updateUserUI();
    renderPage();
  }
}

/* ---------- EMOJI ---------- */
function renderEmoji(){
  const list = ['😀','😂','🥰','😎','🤩','😍','🤔','😴','😭','😡','🥳','🤯','❤️','🔥','👍','👏','🎉','✨','💯','🚀','💎','👑','⭐','🌟','💖','💘','🎁','🎯','⚡','🌈','🍀','🌸','🌺','🍕','🍔','☕','🎵','🎮','🏆','🥇'];
  return `
    <div class="page-header"><h1>Emoji Library</h1><p>Klik emoji untuk menyalin ke clipboard.</p></div>
    <div class="card">
      <div class="emoji-grid">
        ${list.map(e=>`<div class="emoji-item" onclick="copyEmoji('${e}')">${e}<small>klik</small></div>`).join('')}
      </div>
    </div>
  `;
}
function copyEmoji(e){
  navigator.clipboard?.writeText(e).then(()=>toast(`Emoji ${e} disalin!`, 'success')).catch(()=>toast('Gagal menyalin', 'error'));
}

/* ---------- MEMBER ---------- */
function renderMember(){
  const users = store.users().filter(u=>u.role !== 'admin');
  if(!users.length) return `
    <div class="page-header"><h1>Member</h1><p>Daftar member yang terdaftar.</p></div>
    <div class="card"><div class="empty">${icon('users',40)}<p>Belum ada member terdaftar.</p></div></div>`;
  const rows = users.map(u=>{
    const r = ROLES[u.role] || ROLES.user;
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:10px">
        <div class="side-avatar" style="width:32px;height:32px;font-size:12px">${initials(u.username)}</div>
        <div><div style="font-weight:600">${esc(u.username)}</div>
        <div style="font-size:11.5px;color:var(--muted)">${esc(u.email)}</div></div>
      </div></td>
      <td><span class="role-pill" style="background:${r.color}22;color:${r.color}">${icon(r.icon,11)} ${r.name}</span></td>
      <td>${fmt(u.limitReaction)}</td>
      <td>${fmt(u.limitAI)}</td>
      <td>${rupiah(u.balance)}</td>
    </tr>`;
  }).join('');
  return `
    <div class="page-header"><h1>Member</h1><p>${users.length} member terdaftar.</p></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Member</th><th>Role</th><th>Reaction</th><th>AI</th><th>Saldo</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  `;
}
/* ---------- AI CHAT ---------- */
function renderAI(){
  const u = app.user;
  const msgs = app.chat.length ? app.chat.map(m=>`
    <div class="msg ${m.role}">
      <div class="msg-avatar">${m.role==='user'?initials(u.username):'AI'}</div>
      <div class="msg-bubble">${esc(m.content)}</div>
    </div>`).join('')
    : `<div class="empty">${icon('bolt',40)}<p>Mulai percakapan dengan AI. Setiap pesan memakai 1 limit AI.</p></div>`;
  return `
    <div class="page-header">
      <h1>AI Chat</h1>
      <p>Asisten AI bertenaga ${AI_MODEL}. Limit tersisa: <b style="color:#c7d2fe">${fmt(u.limitAI)}</b></p>
    </div>
    <div class="chat-box">
      <div class="chat-messages" id="chatMessages">${msgs}</div>
      <div class="chat-input">
        <input type="text" id="chatInput" placeholder="Tulis pesan..." onkeydown="if(event.key==='Enter')sendAI()">
        <button class="btn btn-primary" onclick="sendAI()">${icon('send',16)} Kirim</button>
      </div>
    </div>
  `;
}
function scrollChatToBottom(){
  const el = document.getElementById('chatMessages');
  if(el) el.scrollTop = el.scrollHeight;
}
async function sendAI(){
  refreshUser();
  const u = app.user;
  if(u.limitAI <= 0){ toast('Limit AI habis. Beli paket dulu.', 'error'); return; }
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if(!text) return;
  input.value = '';
  app.chat.push({ role:'user', content:text });
  renderPage(); scrollChatToBottom();

  const box = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'msg ai';
  typing.innerHTML = `<div class="msg-avatar">AI</div><div class="msg-bubble typing"><span></span><span></span><span></span></div>`;
  box.appendChild(typing);
  scrollChatToBottom();

  try{
    const messages = [
      { role:'system', content:'Kamu adalah NexusPorto AI, asisten ramah dan ringkas. Jawab dalam bahasa Indonesia.' },
      ...app.chat.slice(-10)
    ];
    const res = await fetch(AI_API, {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+AI_KEY },
      body: JSON.stringify({ model: AI_MODEL, temperature:0.7, max_tokens:1024, messages })
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || 'Maaf, tidak ada respons.';
    app.chat.push({ role:'assistant', content: reply });
    u.limitAI -= 1;
    saveUser(u);
    updateUserUI();
  }catch(err){
    app.chat.push({ role:'assistant', content:'⚠️ Gagal menghubungi AI: ' + err.message });
    toast('Gagal koneksi AI: ' + err.message, 'error');
  }
  renderPage(); scrollChatToBottom();
}

/* ---------- TOP UP ---------- */
function renderTopup(){
  const u = app.user;
  const options = [
    { amt:10000,  bonus:0 },
    { amt:25000,  bonus:1000 },
    { amt:50000,  bonus:3000 },
    { amt:100000, bonus:8000 }
  ];
  return `
    <div class="page-header"><h1>Top Up</h1><p>Isi saldo untuk membeli paket langganan.</p></div>
    <div class="card" style="margin-bottom:22px;background:linear-gradient(135deg,rgba(34,197,94,.08),rgba(16,185,129,.08));border-color:rgba(34,197,94,.3)">
      <div style="display:flex;align-items:center;gap:14px">
        <div class="stat-icon" style="color:#22c55e;margin:0">${icon('wallet',22)}</div>
        <div>
          <div style="font-size:12px;color:var(--muted)">Saldo Saat Ini</div>
          <div style="font-size:26px;font-weight:800">${rupiah(u.balance)}</div>
        </div>
      </div>
    </div>
    <div class="pkg-grid">
      ${options.map(o=>`
        <div class="pkg-card">
          <div class="pkg-icon" style="color:#22c55e">${icon('coin',24)}</div>
          <div class="pkg-name">Top Up</div>
          <div class="pkg-price">${rupiah(o.amt)}</div>
          <ul class="pkg-features">
            <li>${icon('check',15)} Saldo masuk ${rupiah(o.amt)}</li>
            ${o.bonus? `<li>${icon('gift',15)} Bonus ${rupiah(o.bonus)}</li>` : ''}
            <li>${icon('bolt',15)} Instan & otomatis</li>
          </ul>
          <button class="btn btn-primary btn-block" onclick="doTopup(${o.amt}, ${o.bonus})">${icon('plus',16)} Top Up</button>
        </div>`).join('')}
    </div>
  `;
}

async function doTopup(amt, bonus){
  refreshUser();
  const u = app.user;
  const reference = 'topup-' + Date.now().toString(36);
  const total = amt + bonus;
  try{
    const pay = await paygateCreatePayment({ reference, amount: total });
    const paymentId = pay.id || pay.payment_id || pay.data?.id;
    if(!paymentId) throw new Error('Respons tidak berisi payment id');
    const list = store.pendingOrders();
    list.push({ reference, paymentId, amount:total, type:'topup', userId:u.id, status:'pending', createdAt:Date.now(), pay });
    store.savePendingOrders(list);
    showPaymentModal(reference, paymentId, total, pay, 'topup');
  }catch(err){
    toast('Gagal membuat pembayaran: ' + err.message, 'error');
  }
}

/* ---------- SETTINGS ---------- */
function renderSettings(){
  const u = app.user;
  const isAdmin = u.role === 'admin';
  const r = ROLES[u.role] || ROLES.user;
  return `
    <div class="page-header"><h1>Pengaturan</h1><p>Kelola profil dan pengaturan sistem.</p></div>

    <div class="card" style="margin-bottom:20px">
      <h3 style="font-size:16px;margin-bottom:18px">${icon('user',18)} Profil Saya</h3>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px">
        <div class="side-avatar" style="width:56px;height:56px;font-size:20px">${initials(u.username)}</div>
        <div>
          <div style="font-weight:700;font-size:17px">${esc(u.username)}</div>
          <div style="color:var(--muted);font-size:13px">${esc(u.email)}</div>
          <span class="role-pill" style="margin-top:5px;background:${r.color}22;color:${r.color}">${icon(r.icon,11)} ${r.name}</span>
        </div>
      </div>
      <div class="field"><label>Username</label><input type="text" id="setUsername" value="${esc(u.username)}"></div>
      <div class="field"><label>Email</label><input type="email" id="setEmail" value="${esc(u.email)}"></div>
      <div class="field"><label>Password Baru (kosongkan jika tidak ganti)</label><input type="password" id="setPassword" placeholder="••••••••"></div>
      <button class="btn btn-primary" onclick="saveProfile()">${icon('check',16)} Simpan Perubahan</button>
    </div>

    <div class="card" style="margin-bottom:20px">
      <h3 style="font-size:16px;margin-bottom:18px">${icon('crown',18)} Role & Hak Akses</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">
        ${Object.entries(ROLES).map(([key,val])=>`
          <div style="padding:14px;border-radius:12px;background:var(--surface2);border:1px solid ${key===u.role?val.color:'var(--border)'};display:flex;align-items:center;gap:10px">
            <div style="color:${val.color}">${icon(val.icon,20)}</div>
            <div>
              <div style="font-weight:700;font-size:13px;color:${val.color}">${val.name}</div>
              <div style="font-size:11px;color:var(--muted)">${key===u.role?'Role Anda saat ini':'Tersedia'}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>

    ${isAdmin ? `
    <div class="card" style="margin-bottom:20px">
      <h3 style="font-size:16px;margin-bottom:18px">${icon('settings',18)} Pengaturan Website (Admin)</h3>
      <div class="field">
        <label>Pengumuman di Atas Website</label>
        <textarea id="setAnnouncement">${esc(store.ann())}</textarea>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="saveAnnouncement()">${icon('check',16)} Simpan Pengumuman</button>
        <button class="btn btn-ghost" onclick="resetAnnouncement()">${icon('back',16)} Reset Default</button>
      </div>
    </div>

    <div class="card">
      <h3 style="font-size:16px;margin-bottom:12px">${icon('wallet',18)} Payment Gateway (PayGate)</h3>
      <p style="color:var(--muted);font-size:13px">API Key PayGate disimpan di environment variable backend Vercel, bukan di browser. Atur PAYGATE_API_KEY pada Project Settings → Environment Variables.</p>
    </div>` : ''}
  `;
}

function saveProfile(){
  const users = store.users();
  const idx = users.findIndex(x=>x.id === app.user.id);
  if(idx < 0) return;
  const username = document.getElementById('setUsername').value.trim();
  const email = document.getElementById('setEmail').value.trim();
  const password = document.getElementById('setPassword').value;
  if(username.length < 3){ toast('Username minimal 3 karakter.', 'error'); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast('Email tidak valid.', 'error'); return; }
  if(users.some((x,i)=> i!==idx && x.username.toLowerCase()===username.toLowerCase())){ toast('Username sudah dipakai.', 'error'); return; }
  if(users.some((x,i)=> i!==idx && x.email.toLowerCase()===email.toLowerCase())){ toast('Email sudah terdaftar.', 'error'); return; }
  users[idx].username = username;
  users[idx].email = email;
  if(password) users[idx].password = hashPw(password);
  store.saveUsers(users);
  refreshUser();
  toast('Profil berhasil disimpan!', 'success');
  renderPage();
}

function saveAnnouncement(){
  const v = document.getElementById('setAnnouncement').value.trim();
  store.setAnn(v || DEFAULT_ANNOUNCEMENT);
  updateAnnouncementBar();
  toast('Pengumuman disimpan!', 'success');
}
function resetAnnouncement(){
  store.setAnn(DEFAULT_ANNOUNCEMENT);
  document.getElementById('setAnnouncement').value = DEFAULT_ANNOUNCEMENT;
  updateAnnouncementBar();
  toast('Pengumuman direset.', 'info');
}
/* ==================================================================
   ADMIN PANEL
================================================================== */
function renderAdmin(){
  if(app.user.role !== 'admin')
    return `<div class="card"><div class="empty">${icon('lock',40)}<p>Akses ditolak. Halaman ini hanya untuk Admin.</p></div></div>`;

  const users = store.users();
  const counts = { all:users.length, user:0, vip:0, pro:0, eksklusif:0, admin:0 };
  users.forEach(u => { if(counts[u.role] !== undefined) counts[u.role]++; });

  const filter = app.adminRoleFilter;
  const tabs = [
    { key:'all',       label:'Semua',    color:'#6366f1' },
    { key:'user',      label:'User',     color:ROLES.user.color },
    { key:'vip',       label:'VIP',      color:ROLES.vip.color },
    { key:'pro',       label:'Pro',      color:ROLES.pro.color },
    { key:'eksklusif', label:'Eksklusif',color:ROLES.eksklusif.color },
    { key:'admin',     label:'Admin',    color:ROLES.admin.color }
  ];

  const tabHtml = tabs.map(t=>{
    const active = filter === t.key;
    return `<button class="role-tab ${active?'active':''}"
      style="${active ? `border-color:${t.color};color:${t.color};background:${t.color}18` : ''}"
      onclick="setAdminFilter('${t.key}')">
      ${t.key!=='all' ? `<span style="color:${t.color}">${icon(ROLES[t.key].icon,13)}</span>` : icon('users',13)}
      <span>${t.label}</span>
      <span class="role-tab-count">${counts[t.key]||0}</span>
    </button>`;
  }).join('');

  return `
    <div class="page-header">
      <h1>Admin Panel</h1>
      <p>Kelola pengguna, role, dan limit. Filter berdasarkan role di bawah ini.</p>
    </div>

    <div class="role-tabs">${tabHtml}</div>

    <div class="field" style="margin-bottom:18px">
      <input type="text" id="adminSearch" placeholder="🔍 Cari username atau email..."
        value="${esc(app.adminSearch)}" oninput="setAdminSearch(this.value)">
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>User</th><th>Role</th><th>Reaction</th><th>AI</th><th>Saldo</th><th>Aksi</th></tr>
        </thead>
        <tbody id="adminTableBody">${buildAdminRows()}</tbody>
      </table>
    </div>
  `;
}

function buildAdminRows(){
  const users = store.users();
  const filter = app.adminRoleFilter || 'all';
  const search = (app.adminSearch || '').toLowerCase().trim();
  let filtered = users.filter(u => {
    if(filter !== 'all' && u.role !== filter) return false;
    if(search && !u.username.toLowerCase().includes(search) && !u.email.toLowerCase().includes(search)) return false;
    return true;
  });
  if(!filtered.length){
    return `<tr><td colspan="6"><div class="empty">${icon('users',36)}<p>Tidak ada user yang cocok.</p></div></td></tr>`;
  }
  return filtered.map(u=>{
    const r = ROLES[u.role] || ROLES.user;
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="side-avatar" style="width:32px;height:32px;font-size:12px">${initials(u.username)}</div>
          <div>
            <div style="font-weight:600">${esc(u.username)}</div>
            <div style="font-size:11.5px;color:var(--muted)">${esc(u.email)}</div>
          </div>
        </div>
      </td>
      <td>
        <span class="role-pill" style="background:${r.color}22;color:${r.color}">${icon(r.icon,11)} ${r.name}</span>
      </td>
      <td>${fmt(u.limitReaction)}</td>
      <td>${fmt(u.limitAI)}</td>
      <td>${rupiah(u.balance)}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-ghost btn-sm" onclick="openEditUser('${u.id}')">${icon('edit',13)} Edit</button>
          ${u.role!=='admin' ? `<button class="btn btn-danger btn-sm" onclick="deleteUser('${u.id}')">${icon('trash',13)}</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function setAdminFilter(role){ app.adminRoleFilter = role; renderPage(); }
function setAdminSearch(val){
  app.adminSearch = val;
  const tbody = document.getElementById('adminTableBody');
  if(tbody) tbody.innerHTML = buildAdminRows();
}

function openEditUser(id){
  const users = store.users();
  const u = users.find(x=>x.id===id);
  if(!u) return;
  const roleOpts = Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${k===u.role?'selected':''}>${v.name}</option>`).join('');
  openModal(`
    <div class="modal-title">${icon('edit',18)} Edit User: ${esc(u.username)}</div>
    <div class="field"><label>Role</label><select id="editRole">${roleOpts}</select></div>
    <div class="field"><label>Limit Reaction</label><input type="number" id="editReaction" value="${u.limitReaction}" min="0"></div>
    <div class="field"><label>Limit AI</label><input type="number" id="editAI" value="${u.limitAI}" min="0"></div>
    <div class="field"><label>Saldo (Rp)</label><input type="number" id="editBalance" value="${u.balance}" min="0"></div>
    <div style="display:flex;gap:10px;justify-content:flex-end">
      <button class="btn btn-ghost" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveEditUser('${u.id}')">${icon('check',16)} Simpan</button>
    </div>
  `);
}

function saveEditUser(id){
  const users = store.users();
  const idx = users.findIndex(x=>x.id===id);
  if(idx < 0) return;
  users[idx].role = document.getElementById('editRole').value;
  users[idx].limitReaction = Math.max(0, parseInt(document.getElementById('editReaction').value)||0);
  users[idx].limitAI = Math.max(0, parseInt(document.getElementById('editAI').value)||0);
  users[idx].balance = Math.max(0, parseInt(document.getElementById('editBalance').value)||0);
  store.saveUsers(users);
  closeModal();
  toast('User diperbarui!', 'success');
  refreshUser();
  renderPage();
}

function deleteUser(id){
  const u = store.users().find(x=>x.id===id);
  if(!u) return;
  if(u.role === 'admin'){ toast('Tidak bisa menghapus admin.', 'error'); return; }
  openModal(`
    <div class="modal-title">${icon('trash',18)} Hapus User</div>
    <p style="color:var(--muted);font-size:14px;margin-bottom:20px">
      Yakin ingin menghapus <b style="color:var(--text)">${esc(u.username)}</b>? Tindakan ini tidak bisa dibatalkan.
    </p>
    <div style="display:flex;gap:10px;justify-content:flex-end">
      <button class="btn btn-ghost" onclick="closeModal()">Batal</button>
      <button class="btn btn-danger" onclick="confirmDelete('${u.id}')">${icon('trash',16)} Hapus</button>
    </div>
  `);
}
function confirmDelete(id){
  const users = store.users().filter(x=>x.id!==id);
  store.saveUsers(users);
  closeModal();
  toast('User dihapus.', 'success');
  renderPage();
}

/* ---------- BROADCAST ---------- */
function renderBroadcast(){
  if(app.user.role !== 'admin')
    return `<div class="card"><div class="empty">${icon('lock',40)}<p>Akses ditolak.</p></div></div>`;
  const bcs = store.broadcasts();
  const list = bcs.length ? bcs.slice().reverse().map(b=>`
    <div style="padding:14px;border-radius:12px;background:var(--surface2);border:1px solid var(--border);margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;font-size:11.5px;color:var(--muted)">
        ${icon('megaphone',13)} ${new Date(b.time).toLocaleString('id-ID')}
      </div>
      <div style="font-size:14px;line-height:1.5">${esc(b.text)}</div>
    </div>`).join('')
    : `<div class="empty" style="padding:30px">${icon('megaphone',36)}<p>Belum ada broadcast.</p></div>`;
  return `
    <div class="page-header"><h1>Broadcast</h1><p>Kirim pengumuman ke semua user.</p></div>
    <div class="card" style="margin-bottom:20px">
      <div class="field"><label>Isi Broadcast</label><textarea id="bcText" placeholder="Tulis pesan broadcast..."></textarea></div>
      <button class="btn btn-primary" onclick="sendBroadcast()">${icon('send',16)} Kirim Broadcast</button>
    </div>
    <div class="card">
      <h3 style="font-size:15px;margin-bottom:14px">${icon('chat',17)} Riwayat Broadcast</h3>
      ${list}
    </div>
  `;
}
function sendBroadcast(){
  const text = document.getElementById('bcText').value.trim();
  if(!text){ toast('Isi broadcast dulu.', 'error'); return; }
  const bcs = store.broadcasts();
  bcs.push({ text, time: Date.now() });
  store.saveBroadcasts(bcs);
  store.setAnn(text);
  updateAnnouncementBar();
  document.getElementById('bcText').value = '';
  toast('Broadcast terkirim!', 'success');
  renderPage();
}

/* ==================================================================
   PAYGATE
================================================================== */
async function paygateCreatePayment(order){
  const res = await fetch('/api/paygate/create', {
    method:'POST', headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify({ reference: order.reference, amount: order.amount })
  });
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.message || data.error || ('HTTP '+res.status));
  return data;
}
async function paygateCheckStatus(paymentId){
  const res = await fetch('/api/paygate/status', {
    method:'POST', headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify({ paymentId })
  });
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.message || data.error || ('HTTP '+res.status));
  return data;
}

function showPaymentModal(reference, paymentId, amount, pay, type, extraId){
  const url = pay?.payment_url || pay?.url || pay?.invoice_url || pay?.checkout_url || '';
  const qr  = pay?.qr_string || pay?.qr_code || pay?.qr || '';
  const va  = pay?.va_number || pay?.virtual_account || pay?.va || '';
  const raw = JSON.stringify(pay, null, 2);
  openModal(`
    <div class="modal-title">${icon('wallet',18)} Pembayaran</div>
    <div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:16px;font-size:13.5px">
      <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Reference</span><b>${esc(reference)}</b></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Payment ID</span><b style="font-family:monospace;font-size:12px">${esc(paymentId)}</b></div>
      <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Total</span><b>${rupiah(amount)}</b></div>
      ${va ? `<div style="padding:8px 0;border-top:1px dashed var(--border);margin-top:8px"><div style="font-size:12px;color:var(--muted);margin-bottom:4px">Virtual Account</div><div style="font-size:16px;font-weight:700;letter-spacing:1px">${esc(va)}</div></div>` : ''}
    </div>
    ${url ? `<a class="btn btn-primary btn-block" href="${esc(url)}" target="_blank" rel="noopener" style="text-decoration:none;margin-bottom:10px">${icon('bolt',16)} Buka Halaman Pembayaran</a>` : ''}
    ${qr ? `<div style="text-align:center;padding:14px;background:#fff;border-radius:12px;margin-bottom:10px;color:#111;font-family:monospace;word-break:break-all;font-size:11px">${esc(qr)}</div>` : ''}
    <details style="margin-bottom:14px">
      <summary style="cursor:pointer;font-size:12px;color:var(--muted)">Lihat respons mentah</summary>
      <pre style="background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:10px;font-size:11px;overflow:auto;max-height:180px;margin-top:8px">${esc(raw)}</pre>
    </details>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">${icon('info',13)} Setelah selesai bayar, klik tombol di bawah untuk cek status.</p>
    <div style="display:flex;gap:10px;justify-content:flex-end">
      <button class="btn btn-ghost" onclick="closeModal()">Tutup</button>
      <button class="btn btn-primary" id="checkPayBtn" onclick="checkPaymentStatus('${reference}','${esc(paymentId)}','${type}','${extraId||''}')">${icon('check',16)} Cek Status</button>
    </div>
  `);
}

async function checkPaymentStatus(reference, paymentId, type, extraId){
  const btn = document.getElementById('checkPayBtn');
  if(btn){ btn.disabled = true; btn.innerHTML = icon('loader',16) + ' Mengecek...'; }
  const order = store.pendingOrders().find(o => o.reference === reference);
  if(!order){ toast('Order tidak ditemukan.', 'error'); return; }
  try{
    const data = await paygateCheckStatus(paymentId);
    const status = (data.status || data.payment_status || data.data?.status || '').toLowerCase();
    const isPaid = ['paid','success','settlement','completed','capture'].includes(status) || data.paid === true || data.data?.paid === true;
    if(isPaid){ await completeOrder(order); return; }
    if(['expired','failed','canceled','cancelled','deny'].includes(status)){
      const list = store.pendingOrders().filter(o=>o.reference!==reference);
      store.savePendingOrders(list);
      closeModal();
      toast('Pembayaran gagal/kedaluwarsa.', 'error');
      return;
    }
    if(btn){ btn.disabled = false; btn.innerHTML = icon('check',16) + ' Cek Status Lagi'; }
    toast('Pembayaran masih pending. Coba lagi beberapa saat.', 'info');
  }catch(err){
    if(btn){ btn.disabled = false; btn.innerHTML = icon('check',16) + ' Cek Status'; }
    toast('Gagal cek status: ' + err.message, 'error');
  }
}

async function completeOrder(order){
  const users = store.users();
  const idx = users.findIndex(x=>x.id === order.userId);
  if(idx < 0){ closeModal(); return; }
  const u = users[idx];

  if(order.type === 'package'){
    const pkg = PACKAGES.find(p=>p.id === order.pkgId);
    if(pkg){
      u.limitReaction = (u.limitReaction||0) + pkg.reaction;
      u.limitAI = (u.limitAI||0) + pkg.ai;
      if(ROLE_ORDER[pkg.role] > ROLE_ORDER[u.role]) u.role = pkg.role;
    }
  } else if(order.type === 'topup'){
    u.balance = (u.balance||0) + order.amount;
  }

  store.saveUsers(users);
  const list = store.pendingOrders().filter(o => o.reference !== order.reference);
  store.savePendingOrders(list);
  app.user = u;
  updateUserUI();
  closeModal();
  toast('Pembayaran berhasil! Limit/saldo sudah masuk.', 'success');
  renderPage();
}

/* ==================================================================
   PACKAGE PURCHASE
================================================================== */
function buyPackage(pkgId){
  const pkg = PACKAGES.find(p=>p.id===pkgId);
  if(!pkg) return;
  refreshUser();
  const r = ROLES[pkg.role];
  openModal(`
    <div class="modal-title">${icon('gift',18)} Konfirmasi Pembayaran</div>
    <div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:18px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div class="pkg-icon" style="margin:0;color:${r.color}">${icon(r.icon,22)}</div>
        <div>
          <div style="font-weight:700">${pkg.name}</div>
          <div style="font-size:12px;color:var(--muted)">${pkg.desc}</div>
        </div>
      </div>
      <div style="border-top:1px dashed var(--border);padding-top:12px;font-size:13.5px">
        <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Limit Reaction</span><b>+${fmt(pkg.reaction)}</b></div>
        <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Limit AI</span><b>+${fmt(pkg.ai)}</b></div>
        <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Role</span><b style="color:${r.color}">${r.name}</b></div>
        <div style="display:flex;justify-content:space-between;padding:10px 0 4px;border-top:1px dashed var(--border);margin-top:8px;font-size:16px"><span>Total</span><b>${rupiah(pkg.price)}</b></div>
      </div>
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end">
      <button class="btn btn-ghost" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" id="payBtn" onclick="confirmBuy('${pkg.id}')">${icon('check',16)} Bayar Sekarang</button>
    </div>
  `);
}

async function confirmBuy(pkgId){
  const pkg = PACKAGES.find(p=>p.id===pkgId);
  if(!pkg) return;
  refreshUser();
  const u = app.user;
  const reference = 'pkg-' + pkg.id + '-' + Date.now().toString(36);
  const amount = pkg.price;
  const btn = document.getElementById('payBtn');
  if(btn){ btn.disabled = true; btn.innerHTML = icon('loader',16) + ' Membuat tagihan...'; }
  try{
    const pay = await paygateCreatePayment({ reference, amount });
    const paymentId = pay.id || pay.payment_id || pay.data?.id;
    if(!paymentId) throw new Error('Respons tidak berisi payment id');
    const list = store.pendingOrders();
    list.push({ reference, paymentId, amount, type:'package', pkgId: pkg.id, userId: u.id, status:'pending', createdAt: Date.now(), pay });
    store.savePendingOrders(list);
    closeModal();
    showPaymentModal(reference, paymentId, amount, pay, 'package', pkg.id);
  }catch(err){
    if(btn){ btn.disabled = false; btn.innerHTML = icon('check',16) + ' Bayar Sekarang'; }
    toast('Gagal membuat pembayaran: ' + err.message, 'error');
  }
}

/* ==================================================================
   MODAL
================================================================== */
function openModal(html){
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="modal-backdrop" onclick="closeModal(event)"><div class="modal-content" onclick="event.stopPropagation()">${html}</div></div>`;
  m.classList.add('open');
}
function closeModal(e){
  if(e && e.target !== e.currentTarget) return;
  document.getElementById('modal').classList.remove('open');
}

/* ==================================================================
   ANNOUNCEMENT
================================================================== */
function updateAnnouncementBar(){
  const el = document.getElementById('annText');
  if(el) el.textContent = store.ann() || DEFAULT_ANNOUNCEMENT;
}

/* ==================================================================
   INIT
================================================================== */
(function init(){
  ensureAdmin();
  const sid = store.session();
  if(sid){
    const u = store.users().find(x=>x.id === sid);
    if(u){ app.user = u; enterApp(); return; }
    store.clearSession();
  }
  showTab('login');
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
})();

window.addEventListener('resize', ()=>{
  if(window.innerWidth > 900){
    document.getElementById('sidebar')?.classList.remove('open');
  }
});