// =========================================================
// @yashnarov_bio — DO'KON, IMTIHON, BARABAN, DUEL VA SERTIFIKAT
// =========================================================

const SHOP_AVATARS = [
  { id: '🦠', name: 'Klassik Hujayra', cost: 0 },
  { id: '🧬', name: 'DNK Spirali', cost: 400 },
  { id: '🔬', name: 'Optik Mikroskop', cost: 800 },
  { id: '🧠', name: 'Neyron (Bosh Miya)', cost: 1500 },
  { id: '🦅', name: 'Cho‘l Burguti', cost: 2500 },
  { id: '🐆', name: 'Qor Qoploni', cost: 4000 },
  { id: '🦉', name: 'Akademik Boyo‘g‘li', cost: 6000 }
];

const SHOP_FRAMES = [
  { id: 'none', name: 'Oddiy Yashil Ramka', cost: 0 },
  { id: 'frame-gold', name: '✨ Oltin DNK Ramka', cost: 1000 },
  { id: 'frame-fire', name: '🔥 Olovli Krossingover', cost: 2500 },
  { id: 'frame-royal', name: '👑 Qirollik VIP Toji', cost: 5000 }
];

const SHOP_VOUCHERS = [
  { id: 'v_group', name: '🎫 Guruh kursiga 50 000 so‘m skidka', cost: 3500 },
  { id: 'v_indiv', name: '👑 Individual kursga 100 000 so‘m skidka', cost: 6000 },
  { id: 'v_trial', name: '🎓 1 ta Bepul Sinov Darsi (@yashnarov)', cost: 2000 }
];

const PROMO_CODES = {
  'YASHNAROV2027': 1000,
  'BIOLOGIYA': 500,
  'SERTIFIKAT': 800,
  'GENETIKA': 600
};

let gameState = {
  avatar: localStorage.getItem('bio_avatar') || '🦠',
  frame: localStorage.getItem('bio_frame') || 'none',
  ownedAvatars: JSON.parse(localStorage.getItem('bio_own_av') || '["🦠"]'),
  ownedFrames: JSON.parse(localStorage.getItem('bio_own_fr') || '["none"]'),
  lastSpin: localStorage.getItem('bio_last_spin') || '',
  usedPromos: JSON.parse(localStorage.getItem('bio_promos') || '[]'),
  wrongBank: JSON.parse(localStorage.getItem('bio_wrong_bank') || '[]'),
  dailyDate: localStorage.getItem('bio_m_date') || '',
  dailyTests: Number(localStorage.getItem('bio_m_tests')) || 0,
  dailyTaps: Number(localStorage.getItem('bio_m_taps')) || 0,
  dailyClaimed: localStorage.getItem('bio_m_claim') === 'true',
  region: localStorage.getItem('bio_region') || 'Qashqadaryo'
};

function saveGameState() {
  localStorage.setItem('bio_avatar', gameState.avatar);
  localStorage.setItem('bio_frame', gameState.frame);
  localStorage.setItem('bio_own_av', JSON.stringify(gameState.ownedAvatars));
  localStorage.setItem('bio_own_fr', JSON.stringify(gameState.ownedFrames));
  localStorage.setItem('bio_last_spin', gameState.lastSpin);
  localStorage.setItem('bio_promos', JSON.stringify(gameState.usedPromos));
  localStorage.setItem('bio_wrong_bank', JSON.stringify(gameState.wrongBank));
  localStorage.setItem('bio_m_date', gameState.dailyDate);
  localStorage.setItem('bio_m_tests', gameState.dailyTests);
  localStorage.setItem('bio_m_taps', gameState.dailyTaps);
  localStorage.setItem('bio_m_claim', gameState.dailyClaimed);
  localStorage.setItem('bio_region', gameState.region);
  applyAvatarVisuals();
}

function applyAvatarVisuals() {
  const el = document.getElementById('main-bio-btn');
  if (!el) return;
  el.innerText = gameState.avatar;
  el.className = 'avatar-ring ' + (gameState.frame !== 'none' ? gameState.frame : '');
}

function trackMission(type) {
  const today = new Date().toDateString();
  if (gameState.dailyDate !== today) {
    gameState.dailyDate = today;
    gameState.dailyTests = 0;
    gameState.dailyTaps = 0;
    gameState.dailyClaimed = false;
  }
  if (type === 'test') gameState.dailyTests++;
  if (type === 'tap') gameState.dailyTaps++;
  saveGameState();
}

function recordWrongQuestion(qObj) {
  if (!qObj || !qObj.q) return;
  const exists = gameState.wrongBank.some(function(item) { return item.q === qObj.q; });
  if (!exists) {
    gameState.wrongBank.unshift(qObj);
    if (gameState.wrongBank.length > 50) gameState.wrongBank.pop();
    saveGameState();
  }
}

// 1. DO'KON (AVATARLAR, RAMKALAR, VAUCHERLAR, PROMOKOD)
function openShopModal() {
  switchTab('arena', null);
  renderArenaView('shop');
}

function renderArenaView(view) {
  document.querySelectorAll('#tab-arena .sub-btn').forEach(function(b) {
    b.classList.toggle('active', b.getAttribute('data-view') === view);
  });
  const box = document.getElementById('arena-container');
  if (!box) return;
  box.innerHTML = '';

  if (view === 'shop') {
    let html = '<div class="quiz-card"><h3>🎫 Promokod Kiritish</h3><input type="text" id="promo-input" class="lab-input" placeholder="Masalan: YASHNAROV2027"><button class="buy-btn" style="width:100%;" onclick="redeemPromo()">🎁 Kodni faollashtirish</button></div>';
    html += '<h4 class="section-title">🖼️ Biologik Avatarlar</h4>';
    SHOP_AVATARS.forEach(function(a) {
      const owned = gameState.ownedAvatars.includes(a.id);
      const active = gameState.avatar === a.id;
      html += `<div class="upgrade-item"><div><span style="font-size:24px;">${a.id}</span> <b>${a.name}</b></div><button class="buy-btn" onclick="buyAvatar('${a.id}', ${a.cost})">${active ? '✅ Tanlangan' : (owned ? 'Tanlash' : a.cost + ' ⚡')}</button></div>`;
    });
    html += '<h4 class="section-title">✨ Profil Ramkalari</h4>';
    SHOP_FRAMES.forEach(function(f) {
      const owned = gameState.ownedFrames.includes(f.id);
      const active = gameState.frame === f.id;
      html += `<div class="upgrade-item"><div><b>${f.name}</b></div><button class="buy-btn" onclick="buyFrame('${f.id}', ${f.cost})">${active ? '✅ Faol' : (owned ? 'Taqish' : f.cost + ' ⚡')}</button></div>`;
    });
    html += '<h4 class="section-title">🎓 @yashnarov Kurs Chegirmalari</h4>';
    SHOP_VOUCHERS.forEach(function(v) {
      html += `<div class="upgrade-item"><div><b>${v.name}</b><div style="font-size:11px; color:#94a3b8;">Sotib olib @yashnarov ga yuboring</div></div><button class="buy-btn" onclick="buyVoucher('${v.name}', ${v.cost})">${v.cost} ⚡</button></div>`;
    });
    box.innerHTML = html;
  } else if (view === 'wheel') {
    const today = new Date().toDateString();
    const canSpin = gameState.lastSpin !== today;
    box.innerHTML = `
      <div class="quiz-card" style="text-align:center;">
        <h3>🎰 Kunlik Omad Barabani</h3>
        <p style="font-size:13px; color:#94a3b8; margin:8px 0;">Har 24 soatda 1 marta aylantiring va ATP yoki kurs skidkasi yuting!</p>
        <div style="font-size:64px; margin:16px 0;" id="wheel-emoji">🎡</div>
        <button class="buy-btn" style="width:100%; padding:12px;" ${canSpin ? '' : 'disabled'} onclick="spinWheel()">
          ${canSpin ? '🎯 Barabanni Aylantirish!' : '⏳ Bugun aylantirildi (Ertaga keling)'}
        </button>
      </div>
    `;
  } else if (view === 'missions') {
    const tDone = gameState.dailyTests >= 10;
    const tapDone = gameState.dailyTaps >= 50;
    const allDone = tDone && tapDone;
    box.innerHTML = `
      <div class="quiz-card">
        <h3>🎯 Kunlik Missiyalar</h3>
        <div class="upgrade-item" style="margin-top:10px;">
          <div><b>1. 10 ta test yechish</b><div style="font-size:12px; color:#94a3b8;">Bajarildi: ${Math.min(10, gameState.dailyTests)} / 10</div></div>
          <span>${tDone ? '✅' : '⏳'}</span>
        </div>
        <div class="upgrade-item">
          <div><b>2. Bio-reaktorni 50 marta bosish</b><div style="font-size:12px; color:#94a3b8;">Bajarildi: ${Math.min(50, gameState.dailyTaps)} / 50</div></div>
          <span>${tapDone ? '✅' : '⏳'}</span>
        </div>
        <button class="buy-btn" style="width:100%; margin-top:10px;" ${allDone && !gameState.dailyClaimed ? '' : 'disabled'} onclick="claimDailyMission()">
          ${gameState.dailyClaimed ? '✅ Bugungi mukofot olingan' : (allDone ? '🎁 +500 ATP Mukofotni Olish!' : 'Vazifalarni bajaring')}
        </button>
      </div>
    `;
  } else if (view === 'exam') {
    startExamIntro(box);
  } else if (view === 'mistakes') {
    renderMistakesBank(box);
  } else if (view === 'duel') {
    startDuelIntro(box);
  }
}

function buyAvatar(id, cost) {
  if (gameState.ownedAvatars.includes(id)) {
    gameState.avatar = id;
    saveGameState();
    renderArenaView('shop');
    return;
  }
  if (state.coins < cost) { alert('ATP yetarli emas!'); return; }
  state.coins -= cost;
  gameState.ownedAvatars.push(id);
  gameState.avatar = id;
  saveGameState();
  updateUI();
  syncDB();
  renderArenaView('shop');
}

function buyFrame(id, cost) {
  if (gameState.ownedFrames.includes(id)) {
    gameState.frame = id;
    saveGameState();
    renderArenaView('shop');
    return;
  }
  if (state.coins < cost) { alert('ATP yetarli emas!'); return; }
  state.coins -= cost;
  gameState.ownedFrames.push(id);
  gameState.frame = id;
  saveGameState();
  updateUI();
  syncDB();
  renderArenaView('shop');
}

function buyVoucher(title, cost) {
  if (state.coins < cost) { alert('ATP yetarli emas!'); return; }
  if (!confirm(title + ' vaucherini ' + cost + ' ATP ga sotib olasizmi?')) return;
  state.coins -= cost;
  updateUI();
  syncDB();
  const code = 'BIO-' + Math.floor(100000 + Math.random() * 900000);
  alert('🎉 Tabriklaymiz! Vaucher kodingiz: ' + code + '\n\nUshbu kodni skrinshot qilib @yashnarov ga yuboring!');
}

function redeemPromo() {
  const raw = (document.getElementById('promo-input')?.value || '').trim().toUpperCase();
  if (!raw) return;
  if (gameState.usedPromos.includes(raw)) { alert('Bu promokod allaqachon ishlatilgan!'); return; }
  if (!PROMO_CODES[raw]) { alert('❌ Bunday promokod mavjud emas!'); return; }
  const prize = PROMO_CODES[raw];
  gameState.usedPromos.push(raw);
  saveGameState();
  addReward(prize, 50);
  alert('🎉 Promokod faollashdi! +' + prize + ' ⚡ ATP qo‘shildi!');
}

function spinWheel() {
  const today = new Date().toDateString();
  if (gameState.lastSpin === today) return;
  gameState.lastSpin = today;
  saveGameState();
  const prizes = [
    { txt: '+300 ⚡ ATP yutdingiz!', coins: 300 },
    { txt: '+500 ⚡ ATP yutdingiz!', coins: 500 },
    { txt: '+1,000 ⚡ MEGA ATP yutdingiz!', coins: 1000 },
    { txt: '❤️ To‘liq 100 HP + 250 ⚡ ATP yutdingiz!', coins: 250 }
  ];
  const win = prizes[Math.floor(Math.random() * prizes.length)];
  state.hp = 100;
  addReward(win.coins, 40);
  alert('🎰 ' + win.txt);
  renderArenaView('wheel');
}

function claimDailyMission() {
  if (gameState.dailyClaimed) return;
  gameState.dailyClaimed = true;
  saveGameState();
  addReward(500, 60);
  alert('🎉 Kunlik missiya mukofoti: +500 ⚡ ATP!');
  renderArenaView('missions');
}

// 2. DTM / MILLIY SERTIFIKAT VAQTLI IMTIHON SIMULYATORI (20 SAVOL / 20 DAQIQA)
let examQuestions = [], examIdx = 0, examScore = 0, examTimer = null, examSec = 1200;

function startExamIntro(box) {
  box.innerHTML = `
    <div class="quiz-card" style="text-align:center;">
      <h3>⏰ Milliy Sertifikat / DTM Simulyatori</h3>
      <p style="font-size:13px; color:#cbd5e1; margin:10px 0;">
        Barcha sinflar va Milliy Sertifikat bazasidan <b>20 ta aralash savol</b> va <b>20 daqiqa vaqt</b> beriladi.<br>
        Natijada sizga <b>A+, A, B+, B</b> darajasi hamda <b>@yashnarov_bio Elektron Sertifikati</b> beriladi!
      </p>
      <button class="buy-btn" style="width:100%; padding:12px;" onclick="runExam()">🚀 Imtihonni Boshlash</button>
    </div>
  `;
}

function runExam() {
  const pool = [];
  if (typeof QUESTIONS !== 'undefined') pool.push.apply(pool, QUESTIONS);
  if (typeof SERTIFIKAT_QUESTIONS !== 'undefined') pool.push.apply(pool, SERTIFIKAT_QUESTIONS);
  if (pool.length < 5) { alert('Savollar bazasi yuklanmoqda...'); return; }
  examQuestions = pool.sort(function() { return 0.5 - Math.random(); }).slice(0, 20);
  examIdx = 0; examScore = 0; examSec = 1200;
  clearInterval(examTimer);
  examTimer = setInterval(function() {
    examSec--;
    const tEl = document.getElementById('exam-timer-txt');
    if (tEl) {
      const m = Math.floor(examSec / 60);
      const s = examSec % 60;
      tEl.innerText = m + ':' + (s < 10 ? '0' + s : s);
    }
    if (examSec <= 0) finishExam();
  }, 1000);
  renderExamQ();
}

function renderExamQ() {
  const box = document.getElementById('arena-container');
  if (examIdx >= examQuestions.length) { finishExam(); return; }
  const q = examQuestions[examIdx];
  let html = `<div class="quiz-card"><div class="q-meta">⏰ Vaqt: <span id="exam-timer-txt">20:00</span> | Savol ${examIdx + 1}/${examQuestions.length}</div><div class="q-text">${q.q}</div>`;
  q.options.forEach(function(opt, i) {
    html += `<button class="opt-btn" onclick="answerExam(${i})">${opt}</button>`;
  });
  html += '</div>';
  box.innerHTML = html;
}

function answerExam(chosen) {
  if (chosen === examQuestions[examIdx].correct) examScore++;
  examIdx++;
  renderExamQ();
}

function finishExam() {
  clearInterval(examTimer);
  const pct = Math.round((examScore / examQuestions.length) * 100);
  let grade = 'C';
  if (pct >= 90) grade = 'A+ (Oliy Daraja)';
  else if (pct >= 80) grade = 'A';
  else if (pct >= 70) grade = 'B+';
  else if (pct >= 60) grade = 'B';
  addReward(examScore * 50, examScore * 10);
  const box = document.getElementById('arena-container');
  box.innerHTML = `
    <div class="quiz-card" style="text-align:center; border:2px solid #facc15; background:linear-gradient(135deg, rgba(250,204,21,0.12), rgba(0,245,155,0.1));">
      <h3>📜 @yashnarov_bio Rasmiy Natija</h3>
      <p style="margin:8px 0;">O‘quvchi: <b>${state.customName}</b></p>
      <div style="font-size:26px; font-weight:900; color:#facc15; margin:8px 0;">${grade} (${pct}%)</div>
      <p style="font-size:13px; margin-bottom:12px;">To‘g‘ri javoblar: <b>${examScore} / ${examQuestions.length}</b></p>
      <p style="font-size:11px; color:#94a3b8; margin-bottom:10px;">Ustoz: @yashnarov | Kanal: @yashnarov_bio</p>
      <button class="buy-btn" style="width:100%;" onclick="runExam()">🔄 Qayta topshirish</button>
    </div>
  `;
}

// 3. XATOLAR USTIDA ISHLASH SAVATI
function renderMistakesBank(box) {
  if (!gameState.wrongBank.length) {
    box.innerHTML = '<div class="quiz-card" style="text-align:center;">🎉 Sizda xato qilingan savollar yo‘q!</div>';
    return;
  }
  const q = gameState.wrongBank[0];
  let html = `<div class="quiz-card"><div class="q-meta">🧩 Xatolar savati (Qoldi: ${gameState.wrongBank.length} ta savol)</div><div class="q-text">${q.q}</div>`;
  q.options.forEach(function(opt, i) {
    html += `<button class="opt-btn" onclick="checkMistakeAns(this, ${i}, ${q.correct})">${opt}</button>`;
  });
  html += '</div>';
  box.innerHTML = html;
}

function checkMistakeAns(btn, chosen, correct) {
  if (chosen === correct) {
    btn.classList.add('correct');
    gameState.wrongBank.shift();
    saveGameState();
    addReward(100, 20);
    setTimeout(function() { renderArenaView('mistakes'); }, 900);
  } else {
    btn.classList.add('wrong');
    alert('❌ Yana xato! Yaxshilab o‘ylab qayta urinib ko‘ring.');
  }
}

// 4. 1v1 BELLASHUV (BIO-BOT BILAN TEZKOR DUEL)
let duelQ = [], duelIdx = 0, myDuelScore = 0, botDuelScore = 0;

function startDuelIntro(box) {
  box.innerHTML = `
    <div class="quiz-card" style="text-align:center;">
      <h3>⚔️ 1v1 Biologik Bellashuv</h3>
      <p style="font-size:13px; color:#cbd5e1; margin:10px 0;">
        5 ta tezkor savolda <b>Professor Bio-Bot</b> bilan bellashing!<br>
        G‘olibga: <b style="color:#00f59b;">+400 ⚡ ATP</b>!
      </p>
      <button class="buy-btn" style="width:100%; padding:12px;" onclick="runDuel()">⚔️ Jangni Boshlash</button>
    </div>
  `;
}

function runDuel() {
  const pool = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS : [];
  if (pool.length < 5) return;
  duelQ = pool.sort(function() { return 0.5 - Math.random(); }).slice(0, 5);
  duelIdx = 0; myDuelScore = 0; botDuelScore = 0;
  renderDuelQ();
}

function renderDuelQ() {
  const box = document.getElementById('arena-container');
  if (duelIdx >= 5) {
    const won = myDuelScore >= botDuelScore;
    if (won) addReward(400, 50);
    box.innerHTML = `<div class="quiz-card" style="text-align:center;"><h3>${won ? '🏆 G‘ALABA! +400 ⚡' : '😔 Mag‘lubiyat'}</h3><p style="margin:10px 0;">Siz: <b>${myDuelScore}</b> — Raqib: <b>${botDuelScore}</b></p><button class="buy-btn" style="width:100%;" onclick="runDuel()">🔄 Yana bellashish</button></div>`;
    return;
  }
  const q = duelQ[duelIdx];
  let html = `<div class="quiz-card"><div class="q-meta">⚔️ Raund ${duelIdx + 1}/5 | Siz: ${myDuelScore} — Raqib: ${botDuelScore}</div><div class="q-text">${q.q}</div>`;
  q.options.forEach(function(opt, i) {
    html += `<button class="opt-btn" onclick="ansDuel(${i})">${opt}</button>`;
  });
  html += '</div>';
  box.innerHTML = html;
}

function ansDuel(chosen) {
  if (chosen === duelQ[duelIdx].correct) myDuelScore++;
  if (Math.random() > 0.45) botDuelScore++;
  duelIdx++;
  renderDuelQ();
}
