const SUPABASE_URL = 'https://kudsavnpxzsvijamkhts.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NsiOsjnot1nQsmpLk0FaFw_olfWansA';
const ADMIN_PASS = 'Ayyub2027';

let db = null;
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.expand();
  tg.ready();
}

const tgUser = tg?.initDataUnsafe?.user || {
  id: 999000111,
  first_name: 'Biolog',
  username: 'yashnarov'
};

let state = {
  coins: Number(localStorage.getItem('bio_coins')) || 0,
  xp: Number(localStorage.getItem('bio_xp')) || 0,
  level: Number(localStorage.getItem('bio_level')) || 1,
  tapPower: Number(localStorage.getItem('bio_power')) || 1,
  subBonus: localStorage.getItem('bio_bonus') === 'true',
  upgrades: JSON.parse(localStorage.getItem('bio_upgrades') || '{}')
};

let currentFilter = '6';
let currentQIndex = 0;
let blitzIndex = 0;

function initApp() {
  document.getElementById('user-name').innerText = tgUser.first_name;
  const uname = (tgUser.username || '').toLowerCase();
  if (uname === 'yashnarov' || localStorage.getItem('is_yashnarov_admin') === 'true') {
    document.getElementById('admin-nav-btn').style.display = 'flex';
  }
  updateUI();
  loadQuestion();
  loadBlitz();
  renderStudy('problems');
  setTimeout(connectDB, 200);
}

// @yashnarov_bio logotipini 5 marta bosganda Admin kirish oynasi
let logoClicks = 0;
document.querySelector('.brand').addEventListener('click', () => {
  logoClicks++;
  if (logoClicks >= 5) {
    logoClicks = 0;
    const pass = prompt('Admin parolini kiriting:');
    if (pass === ADMIN_PASS) {
      localStorage.setItem('is_yashnarov_admin', 'true');
      document.getElementById('admin-nav-btn').style.display = 'flex';
      alert('Admin panel ochildi!');
    } else if (pass !== null) {
      alert('Parol noto‘g‘ri!');
    }
  }
});

async function connectDB() {
  if (!window.supabase) return;
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const { data } = await db.from('users').select('*').eq('telegram_id', tgUser.id).single();
  if (data) {
    state.coins = Math.max(state.coins, Number(data.coins) || 0);
    state.xp = Math.max(state.xp, Number(data.xp) || 0);
    state.level = Math.max(state.level, Number(data.level) || 1);
    state.subBonus = state.subBonus || Boolean(data.sub_bonus);
    saveLocal();
    updateUI();
  } else {
    await db.from('users').insert([{
      telegram_id: tgUser.id,
      full_name: tgUser.first_name + (tgUser.last_name ? ' ' + tgUser.last_name : ''),
      username: tgUser.username || '',
      coins: state.coins,
      xp: state.xp,
      level: state.level,
      sub_bonus: state.subBonus
    }]);
  }
}

function saveLocal() {
  localStorage.setItem('bio_coins', state.coins);
  localStorage.setItem('bio_xp', state.xp);
  localStorage.setItem('bio_level', state.level);
  localStorage.setItem('bio_power', state.tapPower);
  localStorage.setItem('bio_bonus', state.subBonus);
  localStorage.setItem('bio_upgrades', JSON.stringify(state.upgrades));
}

let syncTimer;
function syncDB() {
  saveLocal();
  if (!db) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    await db.from('users').upsert({
      telegram_id: tgUser.id,
      full_name: tgUser.first_name + (tgUser.last_name ? ' ' + tgUser.last_name : ''),
      username: tgUser.username || '',
      coins: state.coins,
      xp: state.xp,
      level: state.level,
      sub_bonus: state.subBonus,
      updated_at: new Date().toISOString()
    });
  }, 800);
}

function tapBio() {
  addReward(state.tapPower, 1);
  if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  const el = document.createElement('div');
  el.className = 'float-num';
  el.innerText = `+${state.tapPower} ⚡`;
  el.style.left = (window.innerWidth / 2 - 20 + (Math.random() * 60 - 30)) + 'px';
  el.style.top = '220px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

function addReward(coinsAmt, xpAmt) {
  state.coins += coinsAmt;
  state.xp += xpAmt;
  const needed = state.level * 100;
  if (state.xp >= needed) {
    state.xp -= needed;
    state.level += 1;
  }
  updateUI();
  syncDB();
}

function claimSocialBonus() {
  if (state.subBonus) return;
  state.subBonus = true;
  addReward(5000, 150);
  updateUI();
}

function updateUI() {
  document.getElementById('coins-display').innerText = state.coins.toLocaleString();
  document.getElementById('level-display').innerText = state.level;
  document.getElementById('tap-power-val').innerText = state.tapPower;
  const needed = state.level * 100;
  document.getElementById('xp-bar').style.width = Math.min(100, (state.xp / needed) * 100) + '%';
  document.getElementById('xp-text').innerText = `${state.xp} / ${needed} XP`;

  if (state.subBonus) {
    const b = document.getElementById('bonus-status');
    b.innerText = '✅ Olingan';
    b.style.background = '#334155';
    b.style.color = '#94a3b8';
  }
  renderUpgrades();
}

function renderUpgrades() {
  if (typeof UPGRADES === 'undefined') return;
  document.getElementById('upgrades-container').innerHTML = UPGRADES.map(u => {
    const lvl = state.upgrades[u.id] || 0;
    const cost = Math.floor(u.baseCost * Math.pow(1.5, lvl));
    return `
      <div class="upgrade-item">
        <div>
          <b>${u.name}</b> <small>(Lvl ${lvl})</small>
          <div style="font-size:12px; color:#94a3b8">${u.desc}</div>
        </div>
        <button class="buy-btn" ${state.coins < cost ? 'disabled' : ''} onclick="buyUpgrade('${u.id}', ${cost}, ${u.power})">
          ⚡ ${cost.toLocaleString()}
        </button>
      </div>
    `;
  }).join('');
}

function buyUpgrade(id, cost, power) {
  if (state.coins < cost) return;
  state.coins -= cost;
  state.upgrades[id] = (state.upgrades[id] || 0) + 1;
  state.tapPower += power;
  updateUI();
  syncDB();
}

function selectClass(cls, btn) {
  currentFilter = cls;
  currentQIndex = 0;
  document.querySelectorAll('.cls-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadQuestion();
}

function loadQuestion() {
  const box = document.getElementById('quiz-box');
  if (typeof QUESTIONS === 'undefined') {
    box.innerHTML = '<p style="text-align:center; padding:20px; color:#ff4d6d;">⚠️ data.js faylida xato bor! Claude’ga yozib faylni yangilang.</p>';
    return;
  }
  const list = QUESTIONS.filter(q => String(q.cls) === String(currentFilter));
  if (!list.length) {
    box.innerHTML = `<p style="text-align:center; padding:20px;">📚 <b>${currentFilter}-sinf</b> testlari tez orada yuklanadi!</p>`;
    return;
  }
  const q = list[currentQIndex % list.length];
  box.innerHTML = `
    <div class="q-meta">${q.topic} • Savol ${(currentQIndex % list.length) + 1}/${list.length} • +250 ⚡</div>
    <div class="q-text">${q.q}</div>
    ${q.options.map((opt, idx) => `
      <button class="opt-btn" onclick="checkAnswer(this, ${idx}, ${q.correct}, 'test')">${opt}</button>
    `).join('')}
    <div style="text-align:center; margin-top:10px; font-size:11px; color:#64748b;">Tayyorladi: @yashnarov_bio</div>
  `;
}

function loadBlitz() {
  const box = document.getElementById('blitz-box');
  if (typeof BLITZ_QUESTIONS === 'undefined' || !BLITZ_QUESTIONS.length) return;
  const q = BLITZ_QUESTIONS[blitzIndex % BLITZ_QUESTIONS.length];
  box.innerHTML = `
    <div class="q-meta">⚡ Blits Savol #${(blitzIndex % BLITZ_QUESTIONS.length) + 1} • +300 ⚡</div>
    <div class="q-text">${q.q}</div>
    ${q.options.map((opt, idx) => `
      <button class="opt-btn" onclick="checkAnswer(this, ${idx}, ${q.correct}, 'blitz')">${opt}</button>
    `).join('')}
    <div style="text-align:center; margin-top:10px; font-size:11px; color:#64748b;">@yashnarov_bio</div>
  `;
}

function checkAnswer(btn, chosen, correct, mode) {
  const parent = btn.parentElement;
  const allBtns = parent.querySelectorAll('.opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (chosen === correct) {
    btn.classList.add('correct');
    addReward(mode === 'blitz' ? 300 : 250, 30);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } else {
    btn.classList.add('wrong');
    if (allBtns[correct]) allBtns[correct].classList.add('correct');
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
  }

  setTimeout(() => {
    if (mode === 'blitz') {
      blitzIndex++;
      loadBlitz();
    } else {
      currentQIndex++;
      loadQuestion();
    }
  }, 1100);
}

function switchStudy(type, btn) {
  document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStudy(type);
}

function renderStudy(type) {
  const box = document.getElementById('study-container');
  if (type === 'problems' && typeof PROBLEMS !== 'undefined') {
    box.innerHTML = PROBLEMS.map((p, i) => `
      <div class="study-card">
        <b>${p.title}</b>
        <p style="font-size:14px; margin:8px 0;">${p.text}</p>
        <button class="buy-btn" style="font-size:12px; padding:6px 12px;" onclick="toggleSol(${i})">👁 Yechimini ko‘rish (+100 ⚡)</button>
        <div class="solution-box" id="sol-${i}">${p.answer}</div>
      </div>
    `).join('');
  } else if (typeof THEORY !== 'undefined') {
    box.innerHTML = THEORY.map(t => `
      <div class="study-card" style="border-left-color: var(--neon-green);">
        <b>${t.title}</b>
        <p style="font-size:14px; margin-top:8px; line-height:1.5;">${t.text}</p>
      </div>
    `).join('');
  }
}

function toggleSol(idx) {
  const el = document.getElementById(`sol-${idx}`);
  if (el && el.style.display !== 'block') {
    el.style.display = 'block';
    addReward(100, 15);
  }
}

async function loadLeaderboard() {
  const listEl = document.getElementById('leaderboard-list');
  if (!db) { listEl.innerHTML = '<p>Internet bilan ulanmoqda...</p>'; return; }
  const { data } = await db.from('users').select('*').order('coins', { ascending: false }).limit(50);
  if (!data) return;

  let myRankText = '50+';
