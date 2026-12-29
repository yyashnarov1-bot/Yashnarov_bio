// =========================================================
// @yashnarov_bio — VIRTUAL BIOLOGIYA LABORATORIYALARI MODULI
// =========================================================

const BIO_FLASHCARDS = [
  { term: 'Krossingover', def: 'Meyoz I profazasida gomologik xromosomalarning o‘zaro genlar almashinuvi.' },
  { term: 'Komplementariya', def: 'Ikki noallel dominant genning birgalikda yangi belgi yuzaga chiqarishi (9:7, 9:3:3:1).' },
  { term: 'Epistaz', def: 'Bir genning (ingibitor) boshqa noallel gen ta’sirini bo‘g‘ib qo‘yishi (13:3, 12:3:1).' },
  { term: 'Polimeriya', def: 'Bir necha noallel genlarning bitta miqdoriy belgiga bir xilda ta’sir etishi (15:1).' },
  { term: 'Pleyotropiya', def: 'Bitta genning bir vaqtning o‘zida bir nechta belgilar rivojlanishiga ta’sir etishi.' },
  { term: 'Transkripsiya', def: 'DNK molekulasining bir zanjiridan i-RNK sintezlanish jarayoni (yadroda kechadi).' },
  { term: 'Translyatsiya', def: 'i-RNK dagi genetik axborot asosida ribosomada oqsil sintezlanishi.' },
  { term: 'Fotoliz', def: 'Yorug‘lik ta’sirida suv molekulasining H+ va O2 ga parchalanishi (tilakoidda).' },
  { term: 'Glikoliz', def: '1 mol glyukozaning kislorodsiz parchalanib, 2 mol sut kislota va 2 mol ATF berishi.' },
  { term: 'Geterozis', def: 'Duragaylarning birinchi avlodida (F1) ota-onaga nisbatan hayotchanlik va hosildorlikning oshishi.' },
  { term: 'Aromorfoz', def: 'Organizmlar tuzilishini umumiy murakkablashtiruvchi yirik evolyutsion o‘zgarish.' },
  { term: 'Idioadaptatsiya', def: 'Organizmlarning muayyan yashash muhitiga xususiy moslashishi.' },
  { term: 'Konvergensiya', def: 'Turli sistematik guruhlarga mansub organizmlarda o‘xshash muhit tufayli o‘xshash belgilar paydo bo‘lishi.' },
  { term: 'Divergensiya', def: 'Bir ajdoddan tarqalgan turlarda belgilarning uzoqlashishi (gomologik organlar hosil bo‘ladi).' },
  { term: 'Analogik organlar', def: 'Kelib chiqishi har xil, lekin bajaradigan vazifasi bir xil bo‘lgan organlar (kapalak va qush qanoti).' }
];

const VITAMINS_DB = [
  { name: 'A (Retinol)', hypo: 'Shabko‘rlik (tunda ko‘rmaslik), teri qurishi', source: 'Sabzi, baliq yog‘i, tuxum sarig‘i' },
  { name: 'B1 (Tiamin)', hypo: 'Beri-beri (asab tizimi falaji)', source: 'Kepakli non, dukkaklilar' },
  { name: 'C (Askorbin kislota)', hypo: 'Singa (milk qonashi, tish to‘kilishi)', source: 'Na’matak, limon, karam' },
  { name: 'D (Kalsiferol)', hypo: 'Raxit (suyaklar yumshashi va qiyshayishi)', source: 'Quyosh nuri, baliq yog‘i' },
  { name: 'Somatotropin (Gipofiz)', hypo: 'Gipofunksiya: Pakana bo‘ylilik | Giperfunksiya: Gigantizm, Akromegaliya', source: 'Oldingi gipofiz bezi' },
  { name: 'Tiroksin (Qalqonsimon)', hypo: 'Gipofunksiya: Kretinizm, Miksedema | Giperfunksiya: Bazedov kasalligi', source: 'Qalqonsimon bez (Yod)' },
  { name: 'Insulin (Oshqozon osti)', hypo: 'Gipofunksiya: Qandli diabet (qonda glyukoza ortadi)', source: 'Langergans orolchalari' },
  { name: 'Adrenalin (Buyrak usti)', hypo: 'Yurak urishini tezlashtiradi, qon tomirlarni toraytiradi', source: 'Buyrak usti mag‘iz qavati' }
];

const PLANT_FAMILIES = [
  { name: 'Karamguldoshlar (Butguldoshlar)', formula: 'Gk4 Gt4 Ch2+4 U1', fruit: 'Qo‘zoq yoki qo‘zoqcha', ex: 'Karam, rediska, jag‘-jag‘' },
  { name: 'Ra’noguldoshlar', formula: 'Gk5 Gt5 Ch∞ U∞ (yoki U1)', fruit: 'To‘pmeva, danakmeva, olma', ex: 'Na’matak, olma, olcha, qulupnay' },
  { name: 'Dukkakdoshlar (Kapalakguldoshlar)', formula: 'Gk(5) Gt1+2+(2) Ch(9)+1 U1', fruit: 'Dukkak', ex: 'No‘xat, loviya, beda, yeryong‘oq' },
  { name: 'Ituzumdoshlar', formula: 'Gk(5) Gt(5) Ch5 U1', fruit: 'Rezavor yoki ko‘sak', ex: 'Kartoshka, pomidor, baqlajon, bangidevona' },
  { name: 'Qoqio‘tdoshlar (Murakkabguldoshlar)', formula: 'Gk0 Gt(5) Ch(5) U1', fruit: 'Pista', ex: 'Kungaboqar, qoqio‘t, shuvoq' },
  { name: 'Loladoshlar', formula: 'Og3+3 Ch3+3 U1', fruit: 'Ko‘sak yoki rezavor', ex: 'Lola, boychechak, piyoz, sarimsoq' },
  { name: 'Bug‘doydoshlar (Boshoqdoshlar)', formula: 'Og(2)+2 Ch3 U1', fruit: 'Don', ex: 'Bug‘doy, sholi, makkajo‘xori, qamish' }
];

let flashIdx = 0;
let flashFlipped = false;

function openVirtualLabs() {
  switchTab('labs', null);
  renderLabTool('dna');
}

function renderLabTool(tool) {
  document.querySelectorAll('#tab-labs .sub-btn').forEach(function(b) {
    b.classList.toggle('active', b.getAttribute('data-tool') === tool);
  });
  const box = document.getElementById('lab-tool-container');
  if (!box) return;
  box.innerHTML = '';

  if (tool === 'dna') {
    box.innerHTML = `
      <div class="quiz-card">
        <h3>🧬 DNK → i-RNK → Oqsil Sintezatori</h3>
        <p style="font-size:12px; color:#94a3b8; margin:6px 0;">DNK ning 1-zanjirini kiriting (masalan: ATG-CGT-TAA-GGC):</p>
        <input type="text" id="dna-in" class="lab-input" placeholder="A, T, G, C harflarini yozing..." value="ATG-CGT-GCA-TAA">
        <button class="buy-btn" style="width:100%;" onclick="calcDNA()">⚡ Sintez qilish va Hisoblash</button>
        <div id="dna-out" class="solution-box" style="display:block; margin-top:12px;">Natija shu yerda chiqadi...</div>
      </div>
    `;
    calcDNA();
  } else if (tool === 'blood') {
    box.innerHTML = `
      <div class="quiz-card">
        <h3>🩸 Qon Guruhi va Rezus Simulyatori</h3>
        <label style="font-size:12px; color:#94a3b8;">Otaning qon guruhi:</label>
        <select id="p1-blood" class="lab-input">
          <option value="0">I (00)</option>
          <option value="A">II (AA yoki A0)</option>
          <option value="B">III (BB yoki B0)</option>
          <option value="AB">IV (AB)</option>
        </select>
        <label style="font-size:12px; color:#94a3b8;">Onaning qon guruhi:</label>
        <select id="p2-blood" class="lab-input">
          <option value="0">I (00)</option>
          <option value="A" selected>II (AA yoki A0)</option>
          <option value="B">III (BB yoki B0)</option>
          <option value="AB">IV (AB)</option>
        </select>
        <button class="buy-btn" style="width:100%;" onclick="calcBlood()">🔬 Ehtimollikni hisoblash</button>
        <div id="blood-out" class="solution-box" style="display:block; margin-top:12px;"></div>
      </div>
    `;
    calcBlood();
  } else if (tool === 'atp') {
    box.innerHTML = `
      <div class="quiz-card">
        <h3>⚡ Energiya Almashinuvi & ATF Kalkulyatori</h3>
        <p style="font-size:12px; color:#94a3b8; margin:6px 0;">Parchalangan glyukoza molekulalari sonini kiriting:</p>
        <input type="number" id="gluc-in" class="lab-input" value="5" min="1">
        <button class="buy-btn" style="width:100%;" onclick="calcATP()">🔋 ATF va CO₂ ni hisoblash</button>
        <div id="atp-out" class="solution-box" style="display:block; margin-top:12px;"></div>
      </div>
    `;
    calcATP();
  } else if (tool === 'mitoz') {
    box.innerHTML = `
      <div class="quiz-card">
        <h3>🔬 Mitoz va Meyoz Xromosoma Kalkulyatori</h3>
        <p style="font-size:12px; color:#94a3b8; margin:6px 0;">Diploid to‘plam (2n) sonini kiriting (masalan, odamda 46):</p>
        <input type="number" id="chrom-in" class="lab-input" value="46" min="2" step="2">
        <button class="buy-btn" style="width:100%;" onclick="calcMitosis()">🧬 Bosqichlarni hisoblash</button>
        <div id="mitoz-out" class="solution-box" style="display:block; margin-top:12px;"></div>
      </div>
    `;
    calcMitosis();
  } else if (tool === 'cards') {
    renderFlashcard();
  } else if (tool === 'atlas') {
    renderAtlas();
  }
}

function calcDNA() {
  const raw = (document.getElementById('dna-in')?.value || '').toUpperCase().replace(/[^ATGC]/g, '');
  const out = document.getElementById('dna-out');
  if (!raw) { out.innerText = 'Faqat A, T, G, C harflarini kiriting!'; return; }
  const compMap = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const rnaMap = { A: 'U', T: 'A', G: 'C', C: 'G' };
  let dna2 = '', mrna = '', hbonds = 0;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    dna2 += compMap[ch];
    mrna += rnaMap[ch];
    hbonds += (ch === 'A' || ch === 'T') ? 2 : 3;
  }
  const totalNuc = raw.length * 2;
  const codons = Math.floor(raw.length / 3);
  const dnaMass = totalNuc * 345;
  const lengthNm = (raw.length * 0.34).toFixed(2);
  out.innerHTML = `
    <b>1-zanjir (DNK):</b> ${raw.match(/.{1,3}/g).join('-')}<br>
    <b>2-zanjir (DNK):</b> ${dna2.match(/.{1,3}/g).join('-')}<br>
    <b>i-RNK zanjiri:</b> <span style="color:#00f59b">${mrna.match(/.{1,3}/g).join('-')}</span><br>
    • Jami nukleotidlar (2 zanjirda): <b>${totalNuc} ta</b><br>
    • Vodorod bog‘lari soni: <b>${hbonds} ta</b><br>
    • DNK uzunligi: <b>${lengthNm} nm</b> | Massasi: <b>${dnaMass.toLocaleString()} Da</b><br>
    • Kodonlar soni: <b>${codons} ta</b> (maks. ${codons} aminokislota)
  `;
}

function calcBlood() {
  const p1 = document.getElementById('p1-blood')?.value;
  const p2 = document.getElementById('p2-blood')?.value;
  const out = document.getElementById('blood-out');
  const map = {
    '0_0': '100% I (00) guruh',
    '0_A': 'I (00) yoki II (A0) guruh (50% / 50% geterozigota bo‘lsa)',
    'A_0': 'I (00) yoki II (A0) guruh',
    '0_B': 'I (00) yoki III (B0) guruh',
    'B_0': 'I (00) yoki III (B0) guruh',
    '0_AB': '50% II (A0) va 50% III (B0) guruh (I va IV bo‘lmaydi!)',
    'AB_0': '50% II (A0) va 50% III (B0) guruh (I va IV bo‘lmaydi!)',
    'A_A': 'II (AA/A0) yoki I (00) guruh',
    'B_B': 'III (BB/B0) yoki I (00) guruh',
    'A_B': 'Barcha 4 ta qon guruhi (I, II, III, IV) tug‘ilishi mumkin!',
    'B_A': 'Barcha 4 ta qon guruhi (I, II, III, IV) tug‘ilishi mumkin!',
    'A_AB': 'II, III yoki IV guruh (I guruh bo‘lmaydi!)',
    'AB_A': 'II, III yoki IV guruh (I guruh bo‘lmaydi!)',
    'B_AB': 'II, III yoki IV guruh (I guruh bo‘lmaydi!)',
    'AB_B': 'II, III yoki IV guruh (I guruh bo‘lmaydi!)',
    'AB_AB': '25% II (AA), 50% IV (AB), 25% III (BB) — I guruh bo‘lmaydi!'
  };
  out.innerHTML = `<b>Natija:</b> ${map[p1 + '_' + p2]}`;
}

function calcATP() {
  const g = Math.max(1, Number(document.getElementById('gluc-in')?.value) || 1);
  const out = document.getElementById('atp-out');
  out.innerHTML = `
    <b>${g} mol glyukoza to‘liq parchalanganda:</b><br>
    • Glikolizda (kislorodsiz): <b>${g * 2} mol ATF</b> + ${g * 2} mol sut kislota<br>
    • Kislorodli bosqichda: <b>${g * 36} mol ATF</b> + ${g * 6} mol CO₂ + ${g * 6} mol H₂O<br>
    • Jami sof energiya: <b style="color:#00f59b">${g * 38} mol ATF</b> (${(g * 38 * 40).toLocaleString()} kJ)
  `;
}

function calcMitosis() {
  const n2 = Math.max(2, Number(document.getElementById('chrom-in')?.value) || 46);
  const n = Math.floor(n2 / 2);
  const out = document.getElementById('mitoz-out');
  out.innerHTML = `
    <b>Mitoz bosqichlari (2n = ${n2}):</b><br>
    • Profaza / Metafaza: <b>${n2} xromosoma, ${n2 * 2} DNK</b> (2n4c)<br>
    • Anafaza: <b>${n2 * 2} xromosoma, ${n2 * 2} DNK</b> (4n4c)<br>
    • Telofaza (har bir qiz hujayrada): <b>${n2} xromosoma, ${n2} DNK</b> (2n2c)<br>
    <hr style="border-color:rgba(255,255,255,0.1); margin:6px 0;">
    <b>Meyoz bosqichlari:</b><br>
    • Meyoz I Anafaza: <b>${n2} xromosoma, ${n2 * 2} DNK</b> (2n4c)<br>
    • Meyoz II Metafaza: <b>${n} xromosoma, ${n2} DNK</b> (n2c)<br>
    • Gameta (Meyoz II oxiri): <b>${n} xromosoma, ${n} DNK</b> (nc)
  `;
}

function renderFlashcard() {
  const box = document.getElementById('lab-tool-container');
  const item = BIO_FLASHCARDS[flashIdx % BIO_FLASHCARDS.length];
  box.innerHTML = `
    <div class="quiz-card" style="text-align:center; padding:24px 16px;" onclick="flipCard()">
      <div class="q-meta">🃏 Flesh-Karta ${(flashIdx % BIO_FLASHCARDS.length) + 1}/${BIO_FLASHCARDS.length} (Aylantirish uchun bosing)</div>
      <div style="font-size:20px; font-weight:800; color:${flashFlipped ? '#00f59b' : '#00d2ff'}; margin:16px 0;">
        ${flashFlipped ? item.def : item.term}
      </div>
      <div style="font-size:11px; color:#94a3b8;">${flashFlipped ? 'Ta’rifi ko‘rsatildi' : 'Atama ko‘rsatildi'}</div>
    </div>
    <div style="display:flex; gap:8px;">
      <button class="buy-btn" style="flex:1;" onclick="nextCard()">Keyingi karta ➡️ (+20 ⚡)</button>
    </div>
  `;
}

function flipCard() {
  flashFlipped = !flashFlipped;
  renderFlashcard();
}

function nextCard() {
  flashIdx++;
  flashFlipped = false;
  addReward(20, 5);
  renderFlashcard();
}

function renderAtlas() {
  const box = document.getElementById('lab-tool-container');
  let html = '<h4 class="section-title">💊 Vitaminlar va Gormonlar Ensiklopediyasi</h4>';
  VITAMINS_DB.forEach(function(v) {
    html += `<div class="study-card"><b>${v.name}</b><div style="font-size:12.5px; margin-top:4px; color:#fda4af;">⚠️ ${v.hypo}</div><div style="font-size:12px; color:#94a3b8; margin-top:3px;">🥗 Manba: ${v.source}</div></div>`;
  });
  html += '<h4 class="section-title">🌿 Asosiy O‘simlik Oilalari</h4>';
  PLANT_FAMILIES.forEach(function(f) {
    html += `<div class="study-card" style="border-left-color:#00f59b;"><b>${f.name}</b> — <span style="color:#facc15;">${f.formula}</span><div style="font-size:12.5px; margin-top:4px;">Meva: ${f.fruit} | Vakillar: ${f.ex}</div></div>`;
  });
  box.innerHTML = html;
}
