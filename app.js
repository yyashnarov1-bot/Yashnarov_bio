// SIZNING SUPABASE MA'LUMOTLARINGIZ
const SUPABASE_URL = 'https://kudsavnpxzsvijamkhts.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NsiOsjnot1nQsmpLk0FaFw_olfWansA';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.expand();
  tg.ready();
}

// Foydalanuvchi ma'lumotlari
const tgUser = tg?.initDataUnsafe?.user || {
  id: 999000111, // Brauzerda test qilinganda vaqtinchalik ID
  first_name: 'Mehmon Biolog',
  username: 'yashnarov_bio'
};

let state = {
  coins: 0,
  xp: 0,
  level: 1,
  tapPower: 1,
  subBonus: false,
  upgrades: {}
};

let currentFilter = 'all';
let currentQIndex = 0;

// Boshlang'ich yuklash
async function initApp() {
  document.getElementById('user-name').innerText = tgUser.first_name;
  await loadUserFromDB();
  renderUpgrades();
  loadQuestion();
  renderStudy('problems');
  updateUI();
}

// Supabase'dan real foydalanuvchini yuklash yoki yaratish
async function loadUserFromDB() {
  const { data, error } = await db
    .from('users')
    .select('*')
    .eq('telegram_id', tgUser.id)
    .single();

  if (data) {
    state.coins = Number(data.coins) || 0;
    state.xp = Number(data.xp) || 0;
    state.level = Number(data.level) || 1;
    state.subBonus = Boolean(data.sub_bonus);
  } else {
    await db.from('users').insert([{
      telegram_id: tgUser.id,
      full_name: tgUser.first_name + (tgUser.last_name ? ' ' + tgUser.last_name : ''),
      username: tgUser.username || '',
      coins: 0,
      xp: 0,
      level: 1,
      sub_bonus: false
    }]);
  }
}

// Bazaga saqlash
let saveTimeout;
function syncDB() {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(async () => {
    await db.from('users').update({
      full_name: tgUser.first_name + (tgUser.last_name ? ' ' + tgUser.last_name : ''),
      coins: state.coins,
      xp: state.xp,
      level: state.level,
      sub_bonus: state.subBonus,
      updated_at: new Date().toISOString()
    }).eq('telegram_id', tgUser.id);
  }, 600);
}

// Hujayrani bosganda ATP yig'ish
function tapBio(e) {
  addReward(state.tapPower, 1);
  if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');

  const floatEl = document.createElement('div');
  floatEl.className = 'float-num';
  floatEl.innerText = `+${state.tapPower} ⚡`;
  floatEl.style.left = (window.innerWidth / 2 - 20 + (Math.random() * 60 - 30)) + 'px';
  floatEl.style.top = '230px';
  document.body.appendChild(floatEl);
  setTimeout(() => floatEl.remove(), 800);
}

function addReward(coinsAmt, xpAmt) {
  state.coins += coinsAmt;
  state.xp += xpAmt;
  const neededXP = state.level * 100;
  if (state.xp >= neededXP) {
    state.xp -= neededXP;
    state.level += 1;
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  }
  updateUI();
  syncDB();
}

// @yashnarov_bio obuna bonusi
function claimSocialBonus() {
  if (state.subBonus) return;
  state.subBonus = true;
  addReward(5000, 150);
  confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  updateUI();
}

function updateUI() {
  document.getElementById('coins-display').innerText = state.coins.toLocaleString();
  document.getElementById('level-display').innerText = state.level;
  document.getElementById('tap-power-val').innerText = state.tapPower;

  const neededXP = state.level * 100;
  const pct = Math.min(100, (state.xp / neededXP) * 100);
  document.getElementById('xp-bar').style.width = pct + '%';
  document.getElementById('xp-text').innerText = `${state.xp} / ${neededXP} XP`;

  if (state.subBonus) {
    const b = document.getElementById('bonus-status');
    b.innerText = '✅ Olingan';
    b.style.background = '#334155';
    b.style.color = '#94a3b8';
  }
  renderUpgrades();
}

// Laboratoriya jihozlari
function renderUpgrades() {
  const box = document.getElementById('upgrades-container');
  box.innerHTML = UPGRADES.map(u => {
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
  if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  updateUI();
  syncDB();
}

// Testlar bo'limi
function selectClass(cls, btn) {
  currentFilter = cls;
  currentQIndex = 0;
  document.querySelectorAll('.cls-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadQuestion();
}

function loadQuestion() {
  const list = currentFilter === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.cls === currentFilter);
  const box = document.getElementById('quiz-box');
  if (!list.length) {
    box.innerHTML = '<p>Bu sinf uchun savollar tez orada yuklanadi!</p>';
    return;
  }
  const q = list[currentQIndex % list.length];
  box.innerHTML = `
    <div class="q-meta">${q.topic} • +250 ⚡ | +30 XP</div>
    <div class="q-text">${q.q}</div>
    ${q.options.map((opt, idx) => `
      <button class="opt-btn" onclick="checkAnswer(this, ${idx}, ${q.correct})">${opt}</button>
    `).join('')}
    <div style="text-align:center; margin-top:10px; font-size:11px; color:#64748b;">
      Tayyorladi: @yashnarov_bio
    </div>
  `;
}

function checkAnswer(btn, chosen, correct) {
  const allBtns = document.querySelectorAll('.opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (chosen === correct) {
    btn.classList.add('correct');
    addReward(250, 30);
    confetti({ particleCount: 50, spread: 55, origin: { y: 0.7 } });
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } else {
    btn.classList.add('wrong');
    allBtns[correct].classList.add('correct');
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
  }

  setTimeout(() => {
    currentQIndex++;
    loadQuestion();
  }, 1300);
}

// Masalalar va Nazariya
function switchStudy(type, btn) {
  document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStudy(type);
}

function renderStudy(type) {
  const box = document.getElementById('study-container');
  if (type === 'problems') {
    box.innerHTML = PROBLEMS.map((p, i) => `
      <div class="study-card">
        <b>${p.title}</b>
        <p style="font-size:14px; margin:8px 0;">${p.text}</p>
        <button class="buy-btn" style="font-size:12px; padding:6px 12px;" onclick="toggleSol(${i})">👁 Yechimini ko‘rish (+100 ⚡)</button>
        <div class="solution-box" id="sol-${i}">${p.answer}</div>
      </div>
    `).join('');
  } else {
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
  if (el.style.display !== 'block') {
    el.style.display = 'block';
    addReward(100, 15);
  }
}

// JONLI REYTING (FAQAT REAL FOYDALANUVCHILAR)
async function loadLeaderboard() {
  const listEl = document.getElementById('leaderboard-list');
  listEl.innerHTML = '<div class="loader">Jonli reyting yangilanmoqda...</div>';

  const { data, error } = await db
    .from('users')
    .select('telegram_id, full_name, coins, level')
    .order('coins', { ascending: false })
    .limit(50);

  if (error || !data) {
    listEl.innerHTML = '<p>Reytingni yuklashda xatolik yuz berdi.</p>';
    return;
  }

  let myRankText = '50+';
  listEl.innerHTML = data.map((u, idx) => {
    const pos = idx + 1;
    const isMe = Number(u.telegram_id) === Number(tgUser.id);
    if (isMe) myRankText = `#${pos}`;
    const medal = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : `#${pos}`;

    return `
      <div class="rank-row ${isMe ? 'me' : ''}">
        <div class="rank-left">
          <span class="rank-pos">${medal}</span>
          <div>
            <b>${u.full_name}</b>
            <div style="font-size:11px; color:#94a3b8;">Daraja: LVL ${u.level}</div>
          </div>
        </div>
        <div style="font-weight:800; color:var(--neon-green);">⚡ ${Number(u.coins).toLocaleString()}</div>
      </div>
    `;
  }).join('');

  document.getElementById('my-rank').innerText = myRankText;
}

// Sahifalar almashinuvi
function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  btn.classList.add('active');

  if (tabName === 'rank') {
    loadLeaderboard();
  }
}

initApp();
