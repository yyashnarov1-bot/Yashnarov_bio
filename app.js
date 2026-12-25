const SUPABASE_URL = 'https://supabase.co';
const SUPABASE_KEY = 'sb_publishable_NsiOsjnot1nQsmpLk0FaFw_olfWansA';
const ADMIN_PASS = 'Ayyub2027';
let db = null;
const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) { tg.expand(); tg.ready(); }
const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user : { id: 999000111, first_name: 'Biolog', username: 'yashnarov' };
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
let logoClicks = 0;
function initApp() {
  const nameEl = document.getElementById('user-name');
  if (nameEl) nameEl.innerText = tgUser.first_name;
  const trigger = document.getElementById('secret-admin-trigger');
  if (trigger) {
    trigger.onclick = function() {
      logoClicks++;
      if (logoClicks >= 5) {
        logoClicks = 0;
        const pass = prompt('Admin parolini kiriting:');
        if (pass === ADMIN_PASS) {
          document.querySelectorAll('.tab-section').forEach(function(s) { s.classList.remove('active'); });
          document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
          document.getElementById('tab-admin').classList.add('active');
          loadAdminPanel();
        } else if (pass !== null) {
          alert('Parol notogri!');
        }
      }
    };
  }
  updateUI();
  loadQuestion();
  loadBlitz();
  renderStudy('problems');
  setTimeout(connectDB, 200);
}
async function connectDB() {
  try {
    if (!window.supabase) return;
    db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const res = await db.from('users').select('*').eq('telegram_id', tgUser.id).single();
    if (res.data) {
      state.coins = Math.max(state.coins, Number(res.data.coins) || 0);
      state.xp = Math.max(state.xp, Number(res.data.xp) || 0);
      state.level = Math.max(state.level, Number(res.data.level) || 1);
      state.subBonus = state.subBonus || Boolean(res.data.sub_bonus);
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
  } catch (e) {}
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
  syncTimer = setTimeout(async function() {
    try {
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
    } catch (e) {}
  }, 800);
}
function tapBio() {
  addReward(state.tapPower, 1);
  if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  const el = document.createElement('div');
  el.className = 'float-num';
  el.innerText = '+' + state.tapPower + ' ATP';
  el.style.left = (window.innerWidth / 2 - 20 + (Math.random() * 60 - 30)) + 'px';
  el.style.top = '220px';
  document.body.appendChild(el);
  setTimeout(function() { el.remove(); }, 800);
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
  document.getElementById('xp-text').innerText = state.xp + ' / ' + needed + ' XP';
  if (state.subBonus) {
    const b = document.getElementById('bonus-status');
    b.innerText = 'Olingan';
    b.style.background = '#334155';
    b.style.color = '#94a3b8';
  }
  renderUpgrades();
}
function renderUpgrades() {
  const box = document.getElementById('upgrades-container');
  box.innerHTML = '';
  const list = (typeof UPGRADES !== 'undefined') ? UPGRADES : [
    { id: 'micro', name: 'Optik Mikroskop', desc: 'Har bosishga +2 ATP', baseCost: 100, power: 2 },
    { id: 'dna_seq', name: 'DNK Sekvenatori', desc: 'Har bosishga +5 ATP', baseCost: 500, power: 5 }
  ];
  list.forEach(function(u) {
    const lvl = state.upgrades[u.id] || 0;
    const cost = Math.floor(u.baseCost * Math.pow(1.5, lvl));
    const row = document.createElement('div');
    row.className = 'upgrade-item';
    const info = document.createElement('div');
    const title = document.createElement('b');
    title.innerText = u.name + ' (Lvl ' + lvl + ')';
    const desc = document.createElement('div');
    desc.style.fontSize = '12px';
    desc.style.color = '#94a3b8';
    desc.innerText = u.desc;
    info.appendChild(title);
    info.appendChild(desc);
    const btn = document.createElement('button');
    btn.className = 'buy-btn';
    btn.innerText = cost.toLocaleString() + ' ATP';
    btn.disabled = state.coins < cost;
    btn.onclick = function() { buyUpgrade(u.id, cost, u.power); };
    row.appendChild(info);
    row.appendChild(btn);
    box.appendChild(row);
  });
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
  document.querySelectorAll('.cls-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  loadQuestion();
}
function loadQuestion() {
  const box = document.getElementById('quiz-box');
  box.innerHTML = '';
  if (typeof QUESTIONS === 'undefined') {
    box.innerText = 'data.js faylida xato bor! Claude dan tuzatilgan data.js ni GitHub ga yuklang.';
    return;
  }
  const list = QUESTIONS.filter(function(q) { return String(q.cls) === String(currentFilter); });
  if (!list.length) {
    box.innerText = currentFilter + '-sinf testlari tez orada yuklanadi!';
    return;
  }
  const q = list[currentQIndex % list.length];
  const meta = document.createElement('div');
  meta.className = 'q-meta';
  meta.innerText = (q.topic || currentFilter + '-sinf') + ' • Savol ' + ((currentQIndex % list.length) + 1) + '/' + list.length + ' • +250 ATP';
  const qText = document.createElement('div');
  qText.className = 'q-text';
  qText.innerText = q.q;
  box.appendChild(meta);
  box.appendChild(qText);
  q.options.forEach(function(opt, idx) {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerText = opt;
    btn.onclick = function() { checkAnswer(btn, idx, q.correct, 'test'); };
    box.appendChild(btn);
  });
}
function loadBlitz() {
  const box = document.getElementById('blitz-box');
  box.innerHTML = '';
  if (typeof BLITZ_QUESTIONS === 'undefined' || !BLITZ_QUESTIONS.length) {
    box.innerText = 'Blits savollar yuklanmoqda...';
    return;
  }
  const q = BLITZ_QUESTIONS[blitzIndex % BLITZ_QUESTIONS.length];
  const meta = document.createElement('div');
  meta.className = 'q-meta';
  meta.innerText = 'Blits Savol #' + ((blitzIndex % BLITZ_QUESTIONS.length) + 1) + ' • +300 ATP';
  const qText = document.createElement('div');
  qText.className = 'q-text';
  qText.innerText = q.q;
  box.appendChild(meta);
  box.appendChild(qText);
  q.options.forEach(function(opt, idx) {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerText = opt;
    btn.onclick = function() { checkAnswer(btn, idx, q.correct, 'blitz'); };
    box.appendChild(btn);
  });
}
function checkAnswer(btn, chosen, correct, mode) {
  const parent = btn.parentElement;
  const allBtns = parent.querySelectorAll('.opt-btn');
  allBtns.forEach(function(b) { b.disabled = true; });
  if (chosen === correct) {
    btn.classList.add('correct');
    addReward(mode === 'blitz' ? 300 : 250, 30);
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } else {
    btn.classList.add('wrong');
    if (allBtns[correct]) allBtns[correct].classList.add('correct');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
  }
  setTimeout(function() {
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
  document.querySelectorAll('.sub-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  renderStudy(type);
}
function renderStudy(type) {
  const box = document.getElementById('study-container');
  box.innerHTML = '';
  if (type === 'problems' && typeof PROBLEMS !== 'undefined') {
    PROBLEMS.forEach(function(p) {
      const card = document.createElement('div');
      card.className = 'study-card';
      const title = document.createElement('b');
      title.innerText = p.title;
      const text = document.createElement('p');
      text.style.fontSize = '14px';
      text.style.margin = '8px 0';
      text.innerText = p.text;
      const sol = document.createElement('div');
      sol.className = 'solution-box';
      sol.innerText = p.answer;
      const btn = document.createElement('button');
      btn.className = 'buy-btn';
      btn.style.fontSize = '12px';
      btn.style.padding = '6px 12px';
      btn.innerText = 'Yechimini korish (+100 ATP)';
      btn.onclick = function() {
        if (sol.style.display !== 'block') {
          sol.style.display = 'block';
          addReward(100, 15);
        }
      };
      card.appendChild(title);
      card.appendChild(text);
      card.appendChild(btn);
      card.appendChild(sol);
      box.appendChild(card);
    });
  } else if (typeof THEORY !== 'undefined') {
    THEORY.forEach(function(t) {
      const card = document.createElement('div');
      card.className = 'study-card';
      card.style.borderLeftColor = 'var(--neon-green)';
      const title = document.createElement('b');
      title.innerText = t.title;
      const text = document.createElement('p');
      text.style.fontSize = '14px';
      text.style.marginTop = '8px';
      text.innerText = t.text;
      card.appendChild(title);
      card.appendChild(text);
      box.appendChild(card);
    });
  }
}

async function loadLeaderboard() {
  const listEl = document.getElementById('leaderboard-list');
  listEl.innerText = 'Yuklanmoqda...';
  if (!db) { listEl.innerText = 'Baza bilan ulanmoqda...'; return; }
  const res = await db.from('users').select('*').order('coins', { ascending: false }).limit(50);
  if (!res.data) return;
  listEl.innerHTML = '';
  let myRankText = '50+';
  res.data.forEach(function(u, idx) {
    const pos = idx + 1;
    const isMe = Number(u.telegram_id) === Number(tgUser.id);
    if (isMe) myRankText = '#' + pos;
    const row = document.createElement('div');
    row.className = isMe ? 'rank-row me' : 'rank-row';
    const left = document.createElement('div');
    left.className = 'rank-left';
    const posEl = document.createElement('span');
    posEl.className = 'rank-pos';
    posEl.innerText = '#' + pos;
    const nameEl = document.createElement('b');
    nameEl.innerText = u.full_name + ' (LVL ' + u.level + ')';
    left.appendChild(posEl);
    left.appendChild(nameEl);
    const right = document.createElement('b');
    right.style.color = 'var(--neon-green)';
    right.innerText = Number(u.coins).toLocaleString() + ' ATP';
    row.appendChild(left);
    row.appendChild(right);
    listEl.appendChild(row);
  });
  document.getElementById('my-rank').innerText = myRankText;
}

async function loadAdminPanel() {
  const listEl = document.getElementById('admin-users-list');
  listEl.innerText = 'Oquvchilar yuklanmoqda...';
  if (!db) { listEl.innerText = 'Baza ulanmagan!'; return; }
  const res = await db.from('users').select('*').order('coins', { ascending: false });
  if (!res.data) return;
  document.getElementById('total-users-count').innerText = res.data.length;
  listEl.innerHTML = '';
  res.data.forEach(function(u, i) {
    const row = document.createElement('div');
    row.className = 'rank-row';
    const info = document.createElement('div');
    const title = document.createElement('b');
    title.innerText = (i + 1) + '. ' + u.full_name + (u.username ? ' (@' + u.username + ')' : '');
    const sub = document.createElement('div');
    sub.style.fontSize = '11px';
    sub.style.color = '#94a3b8';
    sub.innerText = 'ID: ' + u.telegram_id + ' | LVL ' + u.level + ' | ' + Number(u.coins).toLocaleString() + ' ATP';
    info.appendChild(title);
    info.appendChild(sub);
    const giftBtn = document.createElement('button');
    giftBtn.className = 'buy-btn';
    giftBtn.style.padding = '5px 10px';
    giftBtn.style.fontSize = '11px';
    giftBtn.innerText = '+1000 ATP';
    giftBtn.onclick = async function() {
      await db.from('users').update({ coins: Number(u.coins) + 1000 }).eq('telegram_id', u.telegram_id);
      loadAdminPanel();
    };
    row.appendChild(info);
    row.appendChild(giftBtn);
    listEl.appendChild(row);
  });
}

function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(function(s) { s.classList.remove('active'); });
  document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
  document.getElementById('tab-' + tabName).classList.add('active');
  if (btn) btn.classList.add('active');
  if (tabName === 'rank') loadLeaderboard();
}

initApp();
