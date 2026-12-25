const UPGRADES = [
  { id: 'micro', name: '🔬 Optik Mikroskop', desc: 'Har bosishga +2 ATP', baseCost: 100, power: 2 },
  { id: 'dna_seq', name: '🧬 DNK Sekvenatori', desc: 'Har bosishga +5 ATP', baseCost: 500, power: 5 },
  { id: 'atp_gen', name: '⚡ Mitoxondriya Reaktori', desc: 'Har bosishga +15 ATP', baseCost: 2000, power: 15 },
  { id: 'crispr', name: '🧪 CRISPR-Cas9 Tizimi', desc: 'Har bosishga +50 ATP', baseCost: 10000, power: 50 }
];

// Namuna savollar (PDF faylingizni yuborganingizdan so'ng yuzlab savollar shu yerga qo'shiladi)
const QUESTIONS = [
  {
    cls: '5',
    topic: '5-sinf • Botanika',
    q: 'O‘simliklarda fotosintez jarayoni hujayraning qaysi organoidida kechadi?',
    options: ['Xloroplast', 'Mitoxondriya', 'Ribosoma', 'Vakuola'],
    correct: 0
  },
  {
    cls: '6',
    topic: '6-sinf • Botanika',
    q: 'Qaysi o‘simlik oilasining guli kapalaksimon tuzilishga ega?',
    options: ['Burchoqdoshlar', 'Atirguldoshlar', 'Murakkabguldoshlar', 'Ituzumdoshlar'],
    correct: 0
  },
  {
    cls: '7',
    topic: '7-sinf • Zoologiya',
    q: 'Qaysi hayvonlar sinfida yurak to‘liq 4 kamerali bo‘ladi?',
    options: ['Qushlar va Sutemizuvchilar', 'Sudralib yuruvchilar', 'Amfibiyalar', 'Baliqlar'],
    correct: 0
  },
  {
    cls: '8',
    topic: '8-sinf • Odam anatomiyasi',
    q: 'Odam qonidagi kislorodni tashuvchi oqsil nima deb ataladi?',
    options: ['Gemoglobin', 'Fibrinogen', 'Insulin', 'Pepsin'],
    correct: 0
  },
  {
    cls: '9-11',
    topic: '9–11-sinf • Sitologiya',
    q: 'DNK molekulasida Adenin (A) nukleotidiga komplementar nukleotid qaysi?',
    options: ['Timin (T)', 'Uratsil (U)', 'Guanin (G)', 'Sitozin (S)'],
    correct: 0
  }
];

const PROBLEMS = [
  {
    title: '🧬 Genetika masalasi #1 (Mendel qonuni)',
    text: 'No‘xatning sariq (A) donli geterozigota o‘simliklari o‘zaro chatishtirilganda, olingan avlodning necha foizi yashil (aa) donli bo‘ladi?',
    answer: 'Yechimi: Aa × Aa → 1 AA : 2 Aa : 1 aa. Yashil donli (aa) avlod 1/4 qismni, ya’ni 25% ni tashkil qiladi.'
  },
  {
    title: '⚡ Sitologiya masalasi #2 (ATF energiyasi)',
    text: '10 mol glyukoza to‘liq kislorodli parchalanganda jami necha mol ATF sintezlanadi?',
    answer: 'Yechimi: 1 mol glyukoza to‘liq parchalanganda 38 mol ATF hosil bo‘ladi (2 mol glikoliz + 36 mol kislorodli bosqich). 10 × 38 = 380 mol ATF.'
  }
];

const THEORY = [
  {
    title: '📖 Chargaff qoidasi (DNK formulalari)',
    text: 'DNK qo‘sh zanjirida: A = T, G = S. Purin asoslari (A + G) yig‘indisi pirimidin asoslari (T + S) yig‘indisiga teng: A + G = T + S (50% / 50%).'
  },
  {
    title: '📖 Mitoxondriya va Xloroplast farqi',
    text: 'Ikkalasi ham qo‘sh membranali organoid bo‘lib, o‘z DNK si va 70S ribosomasiga ega. Mitoxondriya ATF sintezlaydi, xloroplast esa organik modda (glyukoza) hosil qiladi.'
  }
];
