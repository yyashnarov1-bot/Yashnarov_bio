const FIREBASE_URL = 'https://' + 'yashnarov-577a1-default-rtdb' + '.firebaseio.com';
const ADMIN_PASS = 'Ayyub2027';

const tg = window.Telegram ? window.Telegram.WebApp : null;
if (tg) { tg.expand(); tg.ready(); }

let fallbackId = localStorage.getItem('bio_unique_uid');
if (!fallbackId) {
  fallbackId = String(Date.now()) + String(Math.floor(Math.random() * 10000));
  localStorage.setItem('bio_unique_uid', fallbackId);
}

const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id)
  ? tg.initDataUnsafe.user
  : { id: fallbackId, first_name: 'Oquvchi_' + fallbackId.slice(-4), username: '' };

let state = {
  coins: Number(localStorage.getItem('bio_coins')) || 0,
  xp: Number(localStorage.getItem('bio_xp')) || 0,
  level: Number(localStorage.getItem('bio_level')) || 1,
  hp: localStorage.getItem('bio_hp') !== null ? Number(localStorage.getItem('bio_hp')) : 100,
  tapPower: Number(localStorage.getItem('bio_power')) || 1,
  subBonus: localStorage.getItem('bio_bonus') === 'true',
  upgrades: JSON.parse(localStorage.getItem('bio_upgrades') || '{}'),
  correctCount: Number(localStorage.getItem('bio_correct')) || 0,
  wrongCount: Number(localStorage.getItem('bio_wrong')) || 0,
  age: localStorage.getItem('bio_age') || '',
  customName: localStorage.getItem('bio_cname') || tgUser.first_name,
  lastDaily: localStorage.getItem('bio_daily') || '',
  solvedProblems: JSON.parse(localStorage.getItem('bio_solved_p') || '[]')
};

let currentFilter = '6';
let classProgress = JSON.parse(localStorage.getItem('bio_cls_prog') || '{"6":0,"7":0,"8":0,"9":0,"10":0,"11":0,"sertifikat":0}');
let blitzIndex = Number(localStorage.getItem('bio_b_idx')) || 0;
let logoClicks = 0;

async function fbFetch(path, method, body) {
  const opts = { method: method || 'GET' };
  if (body) {
    opts.headers = { 'Content-Type': 'application/json' };
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(FIREBASE_URL + '/' + path + '.json', opts);
  if (!res.ok) return null;
  return await res.json();
}

function getRankTitle(lvl) {
  if (lvl >= 20) return 'Akademik (@yashnarov_bio)';
  if (lvl >= 12) return 'Professor Biolog';
  if (lvl >= 7) return 'Genetik Tadqiqotchi';
  if (lvl >= 3) return 'Bio-Laborant';
  return 'Yosh Botanik';
}

function initApp() {
  checkDailyBonus();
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
        }
      }
    };
  }
  updateUI();
  loadQuestion();
  loadBlitz();
  renderStudy('problems');
  renderProfile();
  connectDB();
}

function checkDailyBonus() {
  const today = new Date().toDateString();
  if (state.lastDaily !== today) {
    state.lastDaily = today;
    state.coins += 200;
    state.hp = 100;
    saveLocal();
    setTimeout(function() { alert('Kunlik tashrif bonusi: +200 ATP va 100 HP berildi!'); }, 600);
  }
}

async function connectDB() {
  try {
    const u = await fbFetch('users/' + tgUser.id, 'GET');
    if (u) {
      state.coins = Math.max(state.coins, Number(u.coins) || 0);
      state.xp = Math.max(state.xp, Number(u.xp) || 0);
      state.level = Math.max(state.level, Number(u.level) || 1);
      state.correctCount = Math.max(state.correctCount, Number(u.correct_count) || 0);
      state.wrongCount = Math.max(state.wrongCount, Number(u.wrong_count) || 0);
      state.subBonus = state.subBonus || Boolean(u.sub_bonus);
      if (u.class_progress) {
        Object.keys(u.class_progress).forEach(function(k) {
          classProgress[k] = Math.max(classProgress[k] || 0, Number(u.class_progress[k]) || 0);
        });
      }
      saveLocal();
      updateUI();
      loadQuestion();
    } else {
      await fbFetch('users/' + tgUser.id, 'PUT', {
        telegram_id: tgUser.id,
        full_name: state.customName,
        username: tgUser.username || '',
        coins: state.coins,
        correct_count: state.correctCount,
        wrong_count: state.wrongCount,
        class_progress: classProgress,
        xp: state.xp,
        level: state.level,
        sub_bonus: state.subBonus
      });
    }
  } catch (e) {}
}

function saveLocal() {
  localStorage.setItem('bio_coins', state.coins);
  localStorage.setItem('bio_xp', state.xp);
  localStorage.setItem('bio_level', state.level);
  localStorage.setItem('bio_hp', state.hp);
  localStorage.setItem('bio_power', state.tapPower);
  localStorage.setItem('bio_bonus', state.subBonus);
  localStorage.setItem('bio_upgrades', JSON.stringify(state.upgrades));
  localStorage.setItem('bio_correct', state.correctCount);
  localStorage.setItem('bio_wrong', state.wrongCount);
  localStorage.setItem('bio_age', state.age);
  localStorage.setItem('bio_cname', state.customName);
  localStorage.setItem('bio_daily', state.lastDaily);
  localStorage.setItem('bio_solved_p', JSON.stringify(state.solvedProblems));
  localStorage.setItem('bio_cls_prog', JSON.stringify(classProgress));
  localStorage.setItem('bio_b_idx', blitzIndex);
}

let syncTimer;
function syncDB() {
  saveLocal();
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async function() {
    try {
      await fbFetch('users/' + tgUser.id, 'PATCH', {
        telegram_id: tgUser.id,
        full_name: state.customName,
        username: tgUser.username || '',
        coins: state.coins,
        correct_count: state.correctCount,
        wrong_count: state.wrongCount,
        class_progress: classProgress,
        xp: state.xp,
        level: state.level,
        sub_bonus: state.subBonus,
        updated_at: new Date().toISOString()
      });
    } catch (e) {}
  }, 500);
}

function changeHP(amount) {
  state.hp = Math.max(0, Math.min(100, state.hp + amount));
  updateUI();
  saveLocal();
}

function healHP() {
  if (state.hp >= 100) { alert('Joningiz allaqachon 100 HP!'); return; }
  if (state.coins < 300) { alert('Kamida 300 ATP kerak!'); return; }
  state.coins -= 300;
  state.hp = 100;
  updateUI();
  syncDB();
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
    state.hp = 100;
  }
  updateUI();
  syncDB();
}

function claimSocialBonus() {
  if (state.subBonus) return;
  state.subBonus = true;
  addReward(1000, 100);
  updateUI();
}

function updateUI() {
  document.getElementById('user-name').innerText = state.customName + ' • ' + getRankTitle(state.level);
  document.getElementById('hp-display').innerText = state.hp;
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
  const list = (typeof UPGRADES !== 'undefined') ? UPGRADES : [];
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
  currentFilter = String(cls);
  document.querySelectorAll('.cls-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  loadQuestion();
}

function loadQuestion() {
  const box = document.getElementById('quiz-box');
  box.innerHTML = '';
  if (state.hp <= 0) {
    box.innerText = 'Joningiz tugadi (0 HP)! Lab bolimidan 300 ATP ga jon toldiring.';
    return;
  }
  let list = [];
  if (currentFilter === 'sertifikat') {
    list = (typeof SERTIFIKAT_QUESTIONS !== 'undefined') ? SERTIFIKAT_QUESTIONS : [];
  } else if (typeof QUESTIONS !== 'undefined') {
    list = QUESTIONS.filter(function(q) { return String(q.cls) === String(currentFilter); });
  }
  if (!list.length) {
    box.innerText = (currentFilter === 'sertifikat' ? 'Milliy Sertifikat' : currentFilter + '-sinf') + ' testlari yuklanmoqda...';
    return;
  }

  const idx = classProgress[currentFilter] || 0;
  const q = list[idx % list.length];
  const meta = document.createElement('div');
  meta.className = 'q-meta';
  const rewardTxt = currentFilter === 'sertifikat' ? '+250 ATP' : '+100 ATP';
  meta.innerText = (q.topic || currentFilter) + ' • Savol ' + ((idx % list.length) + 1) + '/' + list.length + ' • ' + rewardTxt;
  const qText = document.createElement('div');
  qText.className = 'q-text';
  qText.innerText = q.q;
  box.appendChild(meta);
  box.appendChild(qText);

  q.options.forEach(function(opt, optIdx) {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerText = opt;
    btn.onclick = function() { checkAnswer(btn, optIdx, q.correct, 'test'); };
    box.appendChild(btn);
  });
}

function loadBlitz() {
  const box = document.getElementById('blitz-box');
  box.innerHTML = '';
  if (state.hp <= 0) { box.innerText = 'Joningiz tugadi! Jonni toldiring.'; return; }
  if (typeof BLITZ_QUESTIONS === 'undefined' || !BLITZ_QUESTIONS.length) return;
  const q = BLITZ_QUESTIONS[blitzIndex % BLITZ_QUESTIONS.length];
  const meta = document.createElement('div');
  meta.className = 'q-meta';
  meta.innerText = 'Blits Savol #' + ((blitzIndex % BLITZ_QUESTIONS.length) + 1) + ' • +150 ATP';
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
    state.correctCount++;
    const coinsWon = mode === 'blitz' ? 150 : (currentFilter === 'sertifikat' ? 250 : 100);
    const xpWon = currentFilter === 'sertifikat' ? 50 : 25;
    addReward(coinsWon, xpWon);
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } else {
    btn.classList.add('wrong');
    state.wrongCount++;
    changeHP(-15);
    if (allBtns[correct]) allBtns[correct].classList.add('correct');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
  }

  setTimeout(function() {
    if (mode === 'blitz') {
      blitzIndex++;
      loadBlitz();
    } else {
      classProgress[currentFilter] = (classProgress[currentFilter] || 0) + 1;
      loadQuestion();
    }
    syncDB();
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
  if (type === 'problems') {
    const baseProbs = (typeof PROBLEMS !== 'undefined') ? PROBLEMS : [];
    const certProbs = (typeof SERTIFIKAT_PROBLEMS !== 'undefined') ? SERTIFIKAT_PROBLEMS : [];
    const allProbs = certProbs.concat(baseProbs);
    allProbs.forEach(function(p, idx) {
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

      const btnWrap = document.createElement('div');
      btnWrap.style.display = 'flex';
      btnWrap.style.gap = '8px';
      btnWrap.style.flexWrap = 'wrap';

      const solveBtn = document.createElement('button');
      solveBtn.className = 'buy-btn';
      solveBtn.style.fontSize = '12px';
      solveBtn.innerText = state.solvedProblems.includes(idx) ? 'Yechilgan' : 'Javob yozish (+500 ATP)';
      solveBtn.onclick = function() {
        if (state.solvedProblems.includes(idx)) { sol.style.display = 'block'; return; }
        const ans = prompt('Masalaning javobini (sonini) yozing:');
        if (!ans) return;
        const cleanAns = ans.trim().toLowerCase();
        if (p.answer.toLowerCase().includes(cleanAns) && cleanAns.length >= 1) {
          state.solvedProblems.push(idx);
          sol.style.display = 'block';
          solveBtn.innerText = 'Yechilgan';
          addReward(500, 80);
          alert('Barakalla! Togri javob uchun +500 ATP va +80 XP berildi!');
        } else {
          alert('Javob notogri, yana bir bor hisoblab koring!');
        }
      };

      const buySolBtn = document.createElement('button');
      buySolBtn.className = 'buy-btn';
      buySolBtn.style.background = '#334155';
      buySolBtn.style.color = '#fff';
      buySolBtn.style.fontSize = '12px';
      buySolBtn.innerText = 'Yechimini korish (-300 ATP)';
      buySolBtn.onclick = function() {
        if (sol.style.display === 'block') return;
        if (state.coins < 300) { alert('Yechimni korish uchun kamida 300 ATP kerak!'); return; }
        state.coins -= 300;
        sol.style.display = 'block';
        updateUI();
        syncDB();
      };

      btnWrap.appendChild(solveBtn);
      btnWrap.appendChild(buySolBtn);
      card.appendChild(title);
      card.appendChild(text);
      card.appendChild(btnWrap);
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

function switchRankSub(sub, btn) {
  document.querySelectorAll('#tab-rank .sub-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  document.getElementById('rank-sub-board').style.display = sub === 'board' ? 'block' : 'none';
  document.getElementById('rank-sub-profile').style.display = sub === 'profile' ? 'block' : 'none';
  if (sub === 'profile') renderProfile();
}

function renderProfile() {
  const card = document.getElementById('profile-card');
  if (!card) return;
  const total = state.correctCount + state.wrongCount;
  const acc = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
  card.innerHTML = '';

  const h = document.createElement('h3');
  h.innerText = 'Talaba Profili';
  const p0 = document.createElement('p');
  p0.style.color = '#00d2ff';
  p0.style.fontWeight = '700';
  p0.innerText = 'Unvon: ' + getRankTitle(state.level);
  const p1 = document.createElement('p');
  p1.style.margin = '8px 0';
  p1.innerText = 'Ism: ' + state.customName + ' | Yoshi: ' + (state.age ? state.age + ' yosh' : 'Kiritilmagan');
  const p2 = document.createElement('p');
  p2.style.color = '#00f59b';
  p2.innerText = 'Togri topilgan testlar: ' + state.correctCount + ' ta';
  const p3 = document.createElement('p');
  p3.style.color = '#ff4d6d';
  p3.innerText = 'Xato topilgan testlar: ' + state.wrongCount + ' ta';
  const p4 = document.createElement('p');
  p4.style.margin = '6px 0 12px';
  p4.innerText = 'Aniqlik: ' + acc + '% | HP: ' + state.hp + '/100';

  const editBtn = document.createElement('button');
  editBtn.className = 'buy-btn';
  editBtn.innerText = 'Ism va Yoshni kiritish';
  editBtn.onclick = function() {
    const newName = prompt('Ismingizni kiriting:', state.customName);
    const newAge = prompt('Yoshingizni kiriting:', state.age);
    if (newName) state.customName = newName;
    if (newAge) state.age = newAge;
    updateUI();
    syncDB();
    renderProfile();
  };

  const shareBtn = document.createElement('button');
  shareBtn.className = 'buy-btn';
  shareBtn.style.marginTop = '8px';
  shareBtn.style.marginLeft = '8px';
  shareBtn.style.background = '#229ED9';
  shareBtn.style.color = '#fff';
  shareBtn.innerText = 'Dostni taklif qilish (+500 ATP)';
  shareBtn.onclick = function() {
    const shareUrl = 'https://' + 't.me/share/url?url=https://' + 't.me/yashnarov_bio_bot&text=' + encodeURIComponent('Men @yashnarov_bio biologiya oyinida ' + state.correctCount + ' ta testni togri yechdim! Sen ham sinab kor!');
    window.open(shareUrl, '_blank');
    addReward(500, 30);
  };

  card.appendChild(h);
  card.appendChild(p0);
  card.appendChild(p1);
  card.appendChild(p2);
  card.appendChild(p3);
  card.appendChild(p4);
  card.appendChild(editBtn);
  card.appendChild(shareBtn);
}

async function loadLeaderboard() {
  const listEl = document.getElementById('leaderboard-list');
  listEl.innerText = 'Yuklanmoqda...';
  const data = await fbFetch('users', 'GET');
  if (!data) { listEl.innerText = 'Hozircha oquvchilar yoq.'; return; }
  const rows = Object.values(data).sort(function(a, b) {
    return (Number(b.correct_count) || 0) - (Number(a.correct_count) || 0);
  }).slice(0, 50);
  listEl.innerHTML = '';
  let myRankText = '50+';
  rows.forEach(function(u, idx) {
    const pos = idx + 1;
    const isMe = String(u.telegram_id) === String(tgUser.id);
    if (isMe) myRankText = '#' + pos;
    const row = document.createElement('div');
    const pos = idx + 1;
    const isMe = String(u.telegram_id) === String(tgUser.id);
    if (isMe) myRankText = '#' + pos;
    const row = document.createElement('div');
    row.className = isMe ? 'rank-row me' : 'rank-row';
    const left = document.createElement('div');
    left.className = 'rank-left';
    const posEl = document.createElement('span');
    posEl.className = 'rank-pos';
    posEl.innerText = '#' + pos;
    const nameEl = document.createElement('b');
    nameEl.innerText = u.full_name + ' (LVL ' + (u.level || 1) + ')';
    left.appendChild(posEl);
    left.appendChild(nameEl);
    const right = document.createElement('b');
    right.style.color = 'var(--neon-green)';
    right.innerText = '✅ ' + (Number(u.correct_count) || 0) + ' ta test';
    row.appendChild(left);
    row.appendChild(right);
    listEl.appendChild(row);
  });
  document.getElementById('my-rank').innerText = myRankText;
}

async function loadAdminPanel() {
  const listEl = document.getElementById('admin-users-list');
  listEl.innerText = 'Oquvchilar yuklanmoqda...';
  const data = await fbFetch('users', 'GET');
  if (!data) { listEl.innerText = 'Hozircha oquvchilar yoq.'; return; }
  const rows = Object.values(data).sort(function(a, b) {
    return (Number(b.correct_count) || 0) - (Number(a.correct_count) || 0);
  });
  document.getElementById('total-users-count').innerText = rows.length;
  listEl.innerHTML = '';
  rows.forEach(function(u, i) {
    const row = document.createElement('div');
    row.className = 'rank-row';
    const info = document.createElement('div');
    const title = document.createElement('b');
    title.innerText = (i + 1) + '. ' + u.full_name + (u.username ? ' (@' + u.username + ')' : '');
    const sub = document.createElement('div');
    sub.style.fontSize = '11px';
    sub.style.color = '#94a3b8';
    sub.innerText = '✅ ' + (Number(u.correct_count) || 0) + ' test | LVL ' + (u.level || 1) + ' | ' + Number(u.coins || 0).toLocaleString() + ' ATP';
    info.appendChild(title);
    info.appendChild(sub);
    const giftBtn = document.createElement('button');
    giftBtn.className = 'buy-btn';
    giftBtn.style.padding = '5px 10px';
    giftBtn.style.fontSize = '11px';
    giftBtn.innerText = '+500 ATP';
    giftBtn.onclick = async function() {
      await fbFetch('users/' + u.telegram_id, 'PATCH', { coins: Number(u.coins || 0) + 500 });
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
