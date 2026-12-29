const SERTIFIKAT_QUESTIONS = [
  { topic: 'Milliy Sertifikat • Genetika', q: 'AB/ab genotipli organizm ab/ab bilan chatishtirildi. A va B genlari orasidagi masofa 18 sM. Avlodda Ab/ab genotiplilar ulushi qancha?', options: ['41%', '9%', '18%', '4,5%'], correct: 1 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'AB/ab × AB/ab chatishtirishda ikkala ota-onada ham krossingover chastotasi 20%. F1 da aabb genotiplilar ulushi qancha?', options: ['20%', '4%', '25%', '16%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Ab/aB × Ab/aB chatishtirishda ikkala ota-onada ham genlar orasidagi masofa 20 sM. aabb genotipli avlod ulushini toping.', options: ['4%', '16%', '10%', '1%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Drozofilada AB/ab urg‘ochi AB/ab erkak bilan chatishtirildi, genlar orasidagi masofa 20 sM. Erkak drozofilada krossingover bo‘lmasligini hisobga olib, aabb ulushini toping.', options: ['16%', '40%', '20%', '10%'], correct: 2 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Bir xromosomadagi genlar orasidagi masofalar: A–B = 12 sM, B–C = 7 sM, A–C = 5 sM. Genlarning joylashish tartibini aniqlang.', options: ['A – C – B', 'A – B – C', 'C – A – B', 'B – A – C'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'a–b genlari orasi 10 sM, b–c genlari orasi 20 sM (tartib a–b–c). Koinsidensiya koeffitsienti 0,5 bo‘lsa, qo‘sh krossingover chastotasi qancha?', options: ['2%', '0,5%', '15%', '1%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'ABC/abc × abc/abc chatishtirishda A–B = 10 sM, B–C = 20 sM, interferensiya yo‘q. ABC/abc genotipli avlod ulushini toping.', options: ['36%', '35%', '40%', '72%'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Tahliliy chatishtirishda avlodlar soni: AaBb – 415, aabb – 420, Aabb – 85, aaBb – 80. Genlar orasidagi masofani toping.', options: ['33 sM', '19,8 sM', '8,5 sM', '16,5 sM'], correct: 3 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'AB/ab genotipli erkak organizmda 1000 ta birlamchi spermatotsit meyozga kirdi, ulardan 200 tasida A va B genlari orasida bitta krossingover sodir bo‘ldi. Hosil bo‘lgan Ab gametali spermatozoidlar sonini toping.', options: ['100', '400', '200', '800'], correct: 2 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Erkak kishining somatik hujayrasidagi genlarning birikish guruhlari soni nechta?', options: ['22', '46', '24', '23'], correct: 2 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Daltonizm (d) va gemofiliya (h) genlari X xromosomada 10 sM masofada joylashgan. Genotipi XDh XdH bo‘lgan ayol sog‘lom erkakka turmushga chiqdi. Barcha farzandlar orasida ikkala kasalli o‘g‘il tug‘ilish ehtimoli qancha?', options: ['2,5%', '5%', '10%', '22,5%'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Qovoqda meva rangi dominant epistaz (12:3:1) asosida irsiylanadi. AaBb × AaBb chatishtirishdan 320 ta o‘simlik olindi. Nazariy jihatdan nechta sariq mevali o‘simlik kutiladi?', options: ['60', '240', '80', '20'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Tovuqlarda I geni C genining ta’sirini bostiradi (13:3). IiCc × iicc chatishtirishda oq va rangli jo‘jalar nisbati qanday?', options: ['1 : 3', '13 : 3', '3 : 1', '1 : 1'], correct: 2 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Sichqonlarda retsessiv epistaz (9 aguti : 3 qora : 4 oq) kuzatiladi. AaCc × aacc chatishtirishda aguti : qora : oq nisbatini toping (cc – oq, A – aguti).', options: ['1 : 1 : 2', '2 : 1 : 1', '1 : 2 : 1', '9 : 3 : 4'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Xushbo‘y no‘xatda gul rangi komplementar (9:7) irsiylanadi. F2 dagi rangli gulli o‘simliklar orasida ikkala gen bo‘yicha gomozigotalar ulushi qancha?', options: ['4/9', '1/9', '1/7', '1/16'], correct: 1 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Qovoqda meva shakli komplementar (9:6:1) irsiylanadi. AaBb × aabb chatishtirishda disksimon : sharsimon : cho‘ziq mevalilar nisbati qanday?', options: ['2 : 1 : 1', '1 : 2 : 1', '1 : 1 : 1', '9 : 6 : 1'], correct: 1 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Bug‘doy doni rangi kumulyativ polimeriya asosida irsiylanadi. A1a1A2a2 × A1a1A2a2 chatishtirishda rang to‘qligi ota-onanikidek bo‘lgan avlod ulushi qancha?', options: ['3/8', '1/2', '1/4', '9/16'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Odam terisi rangi uch juft polimer gen bilan belgilanadi deb olinsa, AaBbCc × AaBbCc nikohdan aynan 3 ta dominant allelli farzand tug‘ilish ehtimoli qancha?', options: ['27/64', '5/16', '1/8', '15/64'], correct: 1 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Jag‘-jag‘ o‘simligida meva shakli nokumulyativ polimeriya (15:1) asosida irsiylanadi. F2 dagi uchburchak mevali o‘simliklarning qancha qismi o‘zidan changlanganda faqat uchburchak mevali avlod beradi?', options: ['1/3', '7/16', '7/15', '3/5'], correct: 2 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Platina rangli tulkilarda dominant allel gomozigota holatda letal (pleyotropiya). Ikki platina tulki chatishtirilsa, tirik tug‘ilgan bolalar orasida platina ranglilar ulushi qancha?', options: ['2/3', '3/4', '1/4', '1/2'], correct: 0 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Quyidagi holatlarning qaysi biri pleyotropiyaga misol bo‘ladi?', options: ['Bir nechta genning teri rangiga qo‘shiluvchi ta’siri', 'Bitta gen mutatsiyasi Marfan sindromida skelet, ko‘z va yurak-tomir tizimini o‘zgartirishi', 'Bir gen allelining boshqa gen ta’sirini bostirishi', 'Ikki dominant genning birgalikda yangi belgi hosil qilishi'], correct: 1 },
  { topic: 'Milliy Sertifikat • Genetika', q: 'Genlari mustaqil irsiylanadigan AaBbCc × AaBbCc chatishtirishda A_bbC_ fenotipli avlod ehtimoli qancha?', options: ['27/64', '3/64', '3/16', '9/64'], correct: 3 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: '3000 juft nukleotiddan iborat DNK da adenin 20% ni tashkil etadi. Vodorod bog‘lar soni nechta?', options: ['8400', '6000', '7800', '7200'], correct: 2 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: '15N li azot bilan nishonlangan DNK 14N muhitida 4 marta replikatsiyalandi. Hosil bo‘lgan molekulalarning qancha qismida 15N li zanjir bor?', options: ['1/8', '1/16', '1/2', '1/4'], correct: 0 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'DNK da 1500 ta adenin bo‘lib, u barcha nukleotidlarning 15% ini tashkil etadi. DNK 3 marta replikatsiyalanishi uchun nechta erkin guanin nukleotidi kerak?', options: ['10500', '24500', '28000', '21000'], correct: 1 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: '250 ta aminokislotadan iborat oqsilni kodlovchi i-RNK qismining massasini toping (bitta nukleotid massasi 345 Da, stop kodon hisobga olinmaydi).', options: ['27500 Da', '517500 Da', '86250 Da', '258750 Da'], correct: 3 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'Dastlabki i-RNK (pro-i-RNK) 2400 nukleotiddan iborat, uning 40% i intronlar. Splaysingdan keyingi i-RNK to‘liq translyatsiyalanadi deb, oqsildagi aminokislotalar sonini toping.', options: ['800', '320', '1440', '480'], correct: 3 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'Massasi 44000 Da bo‘lgan oqsilni kodlovchi gen qismining uzunligini toping (aminokislota – 110 Da, nukleotidlar orasi – 0,34 nm, intron va stop kodon hisobga olinmaydi).', options: ['408 nm', '136 nm', '204 nm', '816 nm'], correct: 0 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'DNK ning matritsa zanjiri: 3′-TAC GGC ATA ACT-5′. Shu qismdan sintezlanadigan peptidni aniqlang.', options: ['Tir – Ala – Tir', 'Met – Ala – Tir – Tre', 'Met – Pro – Tir', 'Met – Pro – Sis'], correct: 2 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'i-RNK da A = 16%, U = 24%, G = 40%, S = 20%. Shu i-RNK sintezlangan DNK qismidagi (qo‘sh zanjir) adenin va guanin ulushini toping.', options: ['A = 24%, G = 20%', 'A = 40%, G = 60%', 'A = 16%, G = 40%', 'A = 20%, G = 30%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'Ribosoma sekundiga 6 ta aminokislotani biriktiradi. 300 ta aminokislotali oqsil sintezi qancha vaqt davom etadi?', options: ['100 s', '50 s', '150 s', '18 s'], correct: 1 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'Eukariot hujayrada intronlar qayerda va qaysi bosqichda olib tashlanadi?', options: ['Yadroda, pro-i-RNK splaysingi vaqtida', 'Sitoplazmada, t-RNK aminokislota biriktirganda', 'Ribosomada, translyatsiya vaqtida', 'Yadroda, DNK replikatsiyasi vaqtida'], correct: 0 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'Replikatsiyada orqada qoluvchi zanjirdagi Okazaki fragmentlarini o‘zaro ulaydigan ferment qaysi?', options: ['RNK-polimeraza', 'DNK-xelikaza', 'DNK-ligaza', 'Primaza'], correct: 2 },
  { topic: 'Milliy Sertifikat • Molekulyar biologiya', q: 'DNK ning birinchi zanjirida A = 18%, T = 32%, G = 24%, S = 26%. Ikkinchi (komplementar) zanjirdagi guanin ulushi qancha?', options: ['18%', '25%', '24%', '26%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Fotosintez', q: 'Kalvin siklida 5 mol glyukoza sintezlanishi uchun qancha ATF va NADF·H2 sarflanadi?', options: ['90 mol ATF va 90 mol NADF·H2', '30 mol ATF va 60 mol NADF·H2', '90 mol ATF va 60 mol NADF·H2', '60 mol ATF va 90 mol NADF·H2'], correct: 2 },
  { topic: 'Milliy Sertifikat • Fotosintez', q: 'Fotosintezda 90 g glyukoza hosil bo‘lganda (n.sh. da) necha litr O2 ajraladi?', options: ['11,2 l', '22,4 l', '67,2 l', '134,4 l'], correct: 2 },
  { topic: 'Milliy Sertifikat • Fotosintez', q: 'Yorug‘lik bosqichida 24 mol suv fotolizga uchradi. Hosil bo‘ladigan O2 va NADF·H2 miqdorini aniqlang.', options: ['6 mol O2 va 12 mol NADF·H2', '24 mol O2 va 24 mol NADF·H2', '12 mol O2 va 12 mol NADF·H2', '12 mol O2 va 24 mol NADF·H2'], correct: 3 },
  { topic: 'Milliy Sertifikat • Fotosintez', q: 'Siklik fotofosforlanish uchun qaysi tavsif to‘g‘ri?', options: ['Stromada kechadi va CO2 biriktiriladi', 'I fotosistema qatnashadi, ATF hosil bo‘ladi, O2 va NADF·H2 hosil bo‘lmaydi', 'Ikkala fotosistema qatnashadi, faqat NADF·H2 hosil bo‘ladi', 'II fotosistema qatnashadi, O2 va ATF hosil bo‘ladi'], correct: 1 },
  { topic: 'Milliy Sertifikat • Energiya almashinuvi', q: '10 mol glyukoza glikolizga uchradi, shundan 7 moli kislorodli bosqichda to‘liq parchalandi. Jami necha mol ATF hosil bo‘ladi (1 mol glyukozaga to‘liq parchalanishda 38 ATF)?', options: ['380', '266', '272', '286'], correct: 2 },
  { topic: 'Milliy Sertifikat • Energiya almashinuvi', q: 'Mushakda 10 mol glyukozadan 7 moli to‘liq oksidlandi, qolgani sut kislotasigacha parchalandi. Necha mol sut kislota hosil bo‘ldi?', options: ['20', '6', '14', '3'], correct: 1 },
  { topic: 'Milliy Sertifikat • Energiya almashinuvi', q: 'Mushaklarda 24 mol O2 sarflandi va 10 mol sut kislota to‘plandi. Jami necha mol ATF sintezlangan (to‘liq parchalanishda 38 ATF)?', options: ['162', '172', '152', '182'], correct: 0 },
  { topic: 'Milliy Sertifikat • Energiya almashinuvi', q: 'Bir molekula glyukozadan hosil bo‘lgan atsetil-KoA lar Krebs siklida oksidlanganda (piruvat oksidlanishi hisobga olinmaydi) nima hosil bo‘ladi?', options: ['8 NADH, 2 FADH2, 2 ATF (GTF), 6 CO2', '3 NADH, 1 FADH2, 1 ATF (GTF), 2 CO2', '10 NADH, 2 FADH2, 4 ATF, 6 CO2', '6 NADH, 2 FADH2, 2 ATF (GTF), 4 CO2'], correct: 3 },
  { topic: 'Milliy Sertifikat • Energiya almashinuvi', q: '1 mol glyukoza to‘liq parchalanganda 2800 kJ energiya ajraladi va 38 mol ATF (har biri 40 kJ) sintezlanadi. 3 mol glyukoza parchalanganda issiqlik sifatida tarqaladigan energiyani toping.', options: ['4560 kJ', '3840 kJ', '8400 kJ', '1280 kJ'], correct: 1 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'Populyatsiyada autosom-retsessiv kasallik 1/10000 chastotada uchraydi. Geterozigotalar ulushini toping.', options: ['0,99%', '2,98%', '1%', '1,98%'], correct: 3 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'Populyatsiyada MM – 360, MN – 480, NN – 160 kishi. M allel chastotasini toping.', options: ['0,4', '0,84', '0,6', '0,36'], correct: 2 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'ABO tizimida allellar chastotasi: IA = 0,3; IB = 0,1; i = 0,6. II qon guruhiga ega odamlar ulushi qancha?', options: ['9%', '13%', '45%', '36%'], correct: 2 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'Erkaklar orasida daltonizm (X-retsessiv) 8% uchraydi. Muvozanatdagi populyatsiyada ayollar orasida tashuvchilar ulushi qancha?', options: ['14,72%', '16%', '0,64%', '7,36%'], correct: 0 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'Retsessiv allel gomozigota holatda letal, boshlang‘ich chastotasi q = 0,5. 8 avloddan keyin uning chastotasi qancha bo‘ladi?', options: ['1/256', '0,125', '0,0625', '0,1'], correct: 3 },
  { topic: 'Milliy Sertifikat • Populyatsiya genetikasi', q: 'Muvozanatdagi populyatsiyada dominant fenotiplilar 84% ni tashkil etadi. Geterozigotalar ulushini toping.', options: ['16%', '48%', '36%', '42%'], correct: 1 },
  { topic: 'Milliy Sertifikat • Ekologiya', q: 'O‘t → chigirtka → baqa → ilon → burgut zanjirida burgut massasi 5 kg ga ortishi uchun necha kg o‘t kerak (10% qoidasi)?', options: ['5000 kg', '50000 kg', '500 kg', '500000 kg'], correct: 1 },
  { topic: 'Milliy Sertifikat • Ekologiya', q: 'Produtsentlar 500000 kJ energiya to‘plagan. 10% qoidasiga ko‘ra III tartibli konsumentlarga qancha energiya o‘tadi?', options: ['50 kJ', '500 kJ', '50000 kJ', '5000 kJ'], correct: 1 },
  { topic: 'Milliy Sertifikat • Ekologiya', q: 'Fitoplankton → baliq → tyulen zanjirida tyulenning quruq massasi 30 kg ga ortishi kerak. Fitoplankton mahsuldorligi 600 g/m² (quruq massa, yiliga). Bir yilda qancha maydon mahsuloti talab etiladi?', options: ['5000 m²', '500 m²', '3000 m²', '50000 m²'], correct: 0 },
];

const SERTIFIKAT_PROBLEMS = [
  {
    title: '🧬 Milliy Sertifikat Masalasi #1 • Uch nuqtali tahlil va xromosoma xaritasi',
    text: 'ABC/abc × abc/abc tahliliy chatishtirishdan 1000 ta avlod olindi: ABC – 355, abc – 355, Abc – 45, aBC – 45, ABc – 95, abC – 95, AbC – 5, aBc – 5. Genlar tartibi, masofalar va koinsidensiya koeffitsientini toping.',
    answer: '1) Ota-ona (eng ko‘p) sinflar: ABC, abc. Qo‘sh krossingover (eng kam) sinflar: AbC, aBc. Faqat B o‘rni almashgan, demak B o‘rtada: A–B–C.\n2) A–B = (45+45+5+5)/1000 = 10% = 10 sM.\n3) B–C = (95+95+5+5)/1000 = 20% = 20 sM.\n4) Kutilgan qo‘sh krossingover: 0,1 × 0,2 = 0,02. Kuzatilgani: 10/1000 = 0,01.\n5) Koinsidensiya: 0,01/0,02 = 0,5; interferensiya: 0,5.\nJavob: A–B = 10 sM, B–C = 20 sM, A va C orasidagi xarita masofasi 30 sM, C = 0,5.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #2 • Jinsga birikkan ikki kasallik',
    text: 'Otasi daltonik va gemofilik, onasi sog‘lom gomozigota bo‘lgan ayol sog‘lom erkakka turmushga chiqdi. Daltonizm va gemofiliya genlari orasi 10 sM. Sog‘lom o‘g‘il va faqat bitta kasallikli o‘g‘il tug‘ilish ehtimollarini toping.',
    answer: '1) Ayol genotipi: XDH Xdh. Erkak: XDH Y.\n2) Ayol gametalari: XDH – 45%, Xdh – 45%, XDh – 5%, XdH – 5%.\n3) O‘g‘il bo‘lish ehtimoli 1/2.\n4) Sog‘lom o‘g‘il: 0,45 × 0,5 = 0,225.\n5) Faqat bitta kasallikli o‘g‘il: (0,05+0,05) × 0,5 = 0,05.\nJavob: sog‘lom o‘g‘il 22,5%, bitta kasallikli o‘g‘il 5% (barcha farzandlar orasida).'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #3 • Ikkala ota-onada krossingover',
    text: 'AB/ab × Ab/aB chatishtirishda ikkala ota-onada ham genlar orasi 20 sM. F1 dagi fenotiplar ulushini toping.',
    answer: '1) Birinchi ota-ona gametalari: AB 0,4; ab 0,4; Ab 0,1; aB 0,1.\n2) Ikkinchi ota-ona gametalari: Ab 0,4; aB 0,4; AB 0,1; ab 0,1.\n3) aabb = 0,4 × 0,1 = 0,04.\n4) A_B_ = 0,5 + 0,04 = 0,54.\n5) A_bb = aaB_ = 0,25 − 0,04 = 0,21.\nJavob: A_B_ 54%, A_bb 21%, aaB_ 21%, aabb 4%.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #4 • Birikkan va mustaqil genlar',
    text: 'AB/ab Dd organizm ab/ab dd bilan chatishtirildi. A–B orasi 30 sM, D geni boshqa xromosomada. abd va AbD fenotipli avlodlar ulushini toping.',
    answer: '1) AB va ab gametalar: har biri 35%; Ab va aB: har biri 15%.\n2) D va d: har biri 50%.\n3) abd = 0,35 × 0,5 = 0,175.\n4) AbD = 0,15 × 0,5 = 0,075.\nJavob: abd – 17,5%, AbD – 7,5%.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #5 • Dominant epistaz',
    text: 'IiCc genotipli tovuq va xo‘rozlar chatishtirilib 640 ta jo‘ja olindi (I – rangni bostiradi). Nechta rangli, nechta oq va nechta ikkala gen bo‘yicha gomozigota oq jo‘ja kutiladi?',
    answer: '1) Rangli faqat iiC_: 1/4 × 3/4 = 3/16. 640 × 3/16 = 120.\n2) Oq: 640 − 120 = 520.\n3) Gomozigota oqlar: IICC, IIcc, iicc – har biri 1/16, jami 3/16. 640 × 3/16 = 120.\nJavob: rangli 120, oq 520, gomozigota oq 120.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #6 • Komplementariya (toj shakli)',
    text: 'Tovuqlarda R_P_ yong‘oqsimon, R_pp gulsimon, rrP_ no‘xatsimon, rrpp oddiy toj. RrPp × rrPp chatishtirishdan 480 ta jo‘ja olindi. Har bir toj shaklidan nechtadan kutiladi?',
    answer: '1) R geni: Rr × rr → R_ 1/2, rr 1/2.\n2) P geni: Pp × Pp → P_ 3/4, pp 1/4.\n3) Yong‘oqsimon 3/8 → 180; gulsimon 1/8 → 60; no‘xatsimon 3/8 → 180; oddiy 1/8 → 60.\nJavob: 180 : 60 : 180 : 60.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #7 • Kumulyativ polimeriya (bo‘y)',
    text: 'O‘simlik bo‘yi uch juft polimer genga bog‘liq. aabbcc – 120 sm, har bir dominant allel 5 sm qo‘shadi. AaBbCc × AaBbCc dan 135 sm li va 140 sm yoki undan baland o‘simliklar ulushini toping.',
    answer: '1) 135 sm: (135−120)/5 = 3 ta dominant allel. C(6,3)/64 = 20/64 = 5/16.\n2) 140 sm va baland: kamida 4 ta dominant allel: C(6,4)+C(6,5)+C(6,6) = 15+6+1 = 22.\n3) 22/64 = 11/32.\nJavob: 135 sm – 5/16; 140 sm va baland – 11/32.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #8 • Pleyotropiya va letal gen',
    text: 'Sichqonlarda AY (sariq) alleli gomozigota holatda letal va a alleliga nisbatan dominant. aaB_ qora, aabb jigarrang. AYaBb × AYaBb dan 240 ta tirik bola tug‘ildi. Ranglar bo‘yicha sonini toping.',
    answer: '1) AYAY (1/4) nobud bo‘ladi. Tiriklar orasida AYa 2/3, aa 1/3.\n2) Sariq: 2/3 → 160.\n3) Qora: 1/3 × 3/4 = 1/4 → 60.\n4) Jigarrang: 1/3 × 1/4 = 1/12 → 20.\nJavob: sariq 160, qora 60, jigarrang 20.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #9 • Ekzon-intron va massalar',
    text: 'Splaysingdan keyingi i-RNK 900 nukleotiddan iborat bo‘lib, pro-i-RNK ning 75% ini tashkil etadi. Gen uzunligi, pro-i-RNK va yetuk i-RNK massasi hamda oqsil massasini toping (nukleotid 345 Da, aminokislota 110 Da, 0,34 nm; stop kodon hisobga olinmaydi).',
    answer: '1) Pro-i-RNK: 900/0,75 = 1200 nukleotid.\n2) Gen uzunligi: 1200 × 0,34 = 408 nm.\n3) Pro-i-RNK massasi: 1200 × 345 = 414000 Da.\n4) Yetuk i-RNK: 900 × 345 = 310500 Da.\n5) Aminokislotalar: 900/3 = 300; oqsil: 300 × 110 = 33000 Da.\nJavob: 408 nm; 414000 Da; 310500 Da; 33000 Da.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #10 • Replikatsiya va vodorod bog‘lar',
    text: 'DNK fragmenti 1200 nukleotiddan iborat, A = 20%. U 4 marta replikatsiyalandi. Sarflangan erkin A va G nukleotidlari, barcha hosil bo‘lgan DNK lardagi vodorod bog‘lar soni hamda bitta chiziqli molekuladagi fosfodiefir bog‘lar sonini toping.',
    answer: '1) A = T = 240; G = S = 360.\n2) Yangi molekula ekvivalentlari: 2⁴ − 1 = 15.\n3) Erkin A = 240 × 15 = 3600; G = 360 × 15 = 5400.\n4) Bitta DNK: 240×2 + 360×3 = 1560 vodorod bog‘.\n5) 16 ta DNK: 1560 × 16 = 24960.\n6) Fosfodiefir bog‘: 1200 − 2 = 1198.\nJavob: A – 3600, G – 5400, H-bog‘ – 24960, fosfodiefir bog‘ – 1198.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #11 • i-RNK tarkibidan gen tuzilishi',
    text: 'i-RNK da A – 180, U – 240, G – 270, S – 210 nukleotid. Gen (qo‘sh DNK) tarkibi, vodorod bog‘lar soni, uzunligi va oqsildagi peptid bog‘lar sonini toping (stop kodon va intron hisobga olinmaydi).',
    answer: '1) Matritsa zanjiri: T 180, A 240, S 270, G 210.\n2) Qo‘sh DNK: A = T = 180+240 = 420; G = S = 270+210 = 480.\n3) Vodorod bog‘: 420×2 + 480×3 = 2280.\n4) Uzunlik: 900 × 0,34 = 306 nm.\n5) Aminokislota: 900/3 = 300; peptid bog‘: 299.\nJavob: A=T=420, G=S=480; 2280; 306 nm; 299.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #12 • Ramka siljishi mutatsiyasi',
    text: 'i-RNK: AUG GCU UGG AAA GAC UAA. Boshidan 4-nukleotid tushib qolsa, peptid qanday o‘zgaradi?',
    answer: '1) Dastlabki peptid: Met – Ala – Trp – Liz – Asp (UAA – stop).\n2) 4-nukleotid G olib tashlanadi: AUG CUU GGA AAG ACU AA.\n3) Yangi peptid: Met – Ley – Gli – Liz – Tre.\n4) Dastlabki stop kodon ramkadan chiqadi, sintez keyingi stop kodongacha davom etishi mumkin.\nJavob: Met – Ley – Gli – Liz – Tre (berilgan qismda).'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #13 • Energiya balansi',
    text: 'Mushak hujayralarida 36 mol CO2 ajraldi va 8 mol sut kislota to‘plandi. Sarflangan glyukoza, hosil bo‘lgan ATF, sarflangan O2 va issiqlik energiyasini toping (to‘liq parchalanish: 2800 kJ, 38 ATF; glikoliz: 200 kJ, 2 ATF; 1 ATF – 40 kJ).',
    answer: '1) To‘liq parchalangan glyukoza: 36/6 = 6 mol.\n2) Glikolizda qolgan: 8/2 = 4 mol. Jami 10 mol.\n3) ATF: 6×38 + 4×2 = 236 mol.\n4) O2: 6×6 = 36 mol.\n5) Umumiy energiya: 6×2800 + 4×200 = 17600 kJ.\n6) ATF dagi: 236×40 = 9440 kJ. Issiqlik: 17600 − 9440 = 8160 kJ.\nJavob: 10 mol glyukoza; 236 mol ATF; 36 mol O2; 8160 kJ.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #14 • Fotosintez mahsuldorligi',
    text: 'Barg yuzasi 2 m² bo‘lgan o‘simlik har 1 m² da soatiga 1,5 g glyukoza hosil qiladi. 10 soatda yutilgan CO2 hajmi (n.sh.), sarflangan ATF va NADF·H2 miqdorini toping.',
    answer: '1) Glyukoza: 2 × 1,5 × 10 = 30 g.\n2) n = 30/180 = 1/6 mol.\n3) CO2: 6 × 1/6 = 1 mol = 22,4 l.\n4) ATF: 18 × 1/6 = 3 mol.\n5) NADF·H2: 12 × 1/6 = 2 mol.\nJavob: 22,4 l CO2; 3 mol ATF; 2 mol NADF·H2.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #15 • Xardi-Vaynberg va nikoh ehtimoli',
    text: 'Autosom-retsessiv kasallik 1/2500 chastotada uchraydi. 1000000 kishilik populyatsiyada genotiplar soni hamda tasodifiy ikki sog‘lom ota-onadan kasal bola tug‘ilish ehtimolini toping.',
    answer: '1) q² = 1/2500, q = 0,02, p = 0,98.\n2) AA: 0,9604 → 960400; Aa: 0,0392 → 39200; aa: 0,0004 → 400.\n3) Sog‘lom odamning tashuvchi bo‘lish ehtimoli: 2pq/(p²+2pq) = 0,0392/0,9996 = 2/51.\n4) Kasal bola: (2/51)² × 1/4 = 1/2601.\nJavob: 960400; 39200; 400; ehtimol 1/2601.'
  },
  {
    title: '🧬 Milliy Sertifikat Masalasi #16 • Ekologik piramida',
    text: 'O‘t → sichqon → ilon → lochin zanjirida 8 kg lochinning 75% i suv. O‘simliklarning quruq mahsuldorligi 400 g/m². Lochin quruq massasi to‘liq shu zanjir orqali hosil bo‘lgan va 10% qoidasi quruq massaga qo‘llanadi deb, zarur maydonni toping.',
    answer: '1) Lochin quruq massasi: 8 × 0,25 = 2 kg.\n2) Ilon: 20 kg; sichqon: 200 kg; o‘t: 2000 kg (quruq).\n3) 2000 kg = 2000000 g.\n4) Maydon: 2000000/400 = 5000 m².\nJavob: 5000 m².'
  },
];
