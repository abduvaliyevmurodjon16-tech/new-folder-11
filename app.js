const guides = [
  {
    id: "id-karta",
    title: "ID-karta olish",
    aliases: ["id-karta", "id karta", "id kartani", "shaxsni tasdiqlovchi karta"],
    category: "shaxs",
    categoryLabel: "Shaxsni tasdiqlash",
    icon: "▣",
    description: "ID-karta olish yoki almashtirish tartibi bilan tanishing.",
    steps: [
      ["Holatingizni aniqlang", "Birinchi marta olayotganingizni yoki almashtirish kerakligini belgilang. Har bir holatdagi talablar farq qilishi mumkin."],
      ["Talablarni tekshiring", "Ariza uchun kerak bo‘ladigan ma’lumotlar, fotosurat va to‘lov bor-yo‘qligini my.gov.uz yoki rasmiy xizmat markazidan aniqlang."],
      ["Ariza topshiring", "Rasmiy portal yoki vakolatli davlat xizmatlari markazida xizmat turini tanlab, arizani yuboring."],
      ["Tayyor hujjatni oling", "Ariza holatini kuzating va ko‘rsatilgan tartibda ID-kartangizni olib keting."]
    ],
    checklist: ["Shaxsiy ma’lumotlaringizni tayyorlang", "Amaldagi talab va to‘lovni rasmiy manbadan tekshiring", "Ariza holatini kuzatish usulini saqlab qo‘ying"]
  },
  {
    id: "tugilganlik",
    title: "Tug‘ilganlik guvohnomasi",
    aliases: ["tug‘ilganlik", "tugilganlik", "guvohnoma", "chaqaloq hujjati", "farzand hujjati"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "♡",
    description: "Farzand tug‘ilgandan keyingi rasmiylashtirish bosqichlari.",
    steps: [
      ["Ro‘yxatdan o‘tkazish tartibini ko‘ring", "Tug‘ilganlikni qayd etish xizmati, ariza berish muddati va sizga mos yo‘lni rasmiy manbadan aniqlang."],
      ["Kerakli ma’lumotlarni tayyorlang", "Ota-ona ma’lumotlari va tibbiyot muassasasi bergan hujjat bo‘yicha amaldagi talablarni tekshiring."],
      ["Ariza yuboring", "Rasmiy portalda xizmatni toping yoki FHDYO organiga murojaat qiling. Ma’lumotlarni yuborishdan avval diqqat bilan tekshiring."],
      ["Guvohnomani oling", "Ariza tasdiqlangandan keyin guvohnomani olish yoki elektron shaklda yuklab olish tartibini xizmat sahifasidan tekshiring."]
    ],
    checklist: ["Tug‘ilganlikni tasdiqlovchi ma’lumotni tayyorlang", "Ota-ona ma’lumotlarini tekshiring", "Qayd etish muddati va usulini rasmiy manbadan aniqlang"]
  },
  {
    id: "xorij-pasport",
    title: "Xorijga chiqish pasporti",
    aliases: ["pasport", "passport", "xorijga chiqish", "xorij pasporti", "chet el pasporti"],
    category: "shaxs",
    categoryLabel: "Shaxsni tasdiqlash",
    icon: "↗",
    description: "Chet elga chiqish pasportiga ariza berish bo‘yicha yo‘riqnoma.",
    steps: [
      ["Safar rejangizni hisobga oling", "Pasport tayyor bo‘lishi va amal qilish muddatiga doir talablarni rasmiy xizmat sahifasidan tekshiring."],
      ["Hujjat va to‘lovlarni aniqlang", "Yoshingiz va murojaat sababingizga qarab kerak bo‘ladigan hujjatlar hamda davlat bojini aniqlashtiring."],
      ["Ariza bering", "Rasmiy portal yoki vakolatli xizmat markazida ariza yuborish tartibini bajaring. Biometrik ma’lumot topshirish talabini tekshiring."],
      ["Pasportni oling", "Ariza holatini kuzating, zarur bo‘lsa belgilangan vaqtda boring va tayyor pasportni oling."]
    ],
    checklist: ["Safar muddatingizni hisobga olib, tayyor bo‘lish vaqtini aniqlang", "Kerakli hujjatlar va davlat bojini rasmiy manbadan tekshiring", "Ariza raqami va holatini saqlab qo‘ying"]
  },
  {
    id: "nikoh",
    title: "Nikohni qayd etish",
    aliases: ["nikoh", "turmush", "fhdyo", "nikoh guvohnomasi"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "⌁",
    description: "Nikohni rasmiy qayd etish uchun murojaat qilish tartibi.",
    steps: [
      ["Xizmat talablarini o‘qing", "Nikohni qayd etish shartlari, ariza topshirish muddati va mavjud sanalarni vakolatli FHDYO organidan aniqlang."],
      ["Ariza ma’lumotlarini tayyorlang", "Ariza beruvchilarning shaxsiy ma’lumotlari va zarur hujjatlar ro‘yxatini rasmiy manbadan tekshiring."],
      ["Birgalikda ariza yuboring", "Rasmiy portalda yoki FHDYO organida ariza topshiring. Tanlangan sana va qabul tartibini tasdiqlang."],
      ["Qayd etish jarayonida qatnashing", "Belgilangan vaqtda ko‘rsatilgan joyga boring va nikoh guvohnomasini olish tartibini bajaring."]
    ],
    checklist: ["Ikkala ariza beruvchining ma’lumotlarini tayyorlang", "Sana va murojaat qilish tartibini tasdiqlang", "Kerakli hujjatlar ro‘yxatini FHDYOdan aniqlang"]
  },
  {
    id: "haydovchilik",
    title: "Haydovchilik guvohnomasi",
    aliases: ["haydovchilik", "prava", "haydovchi guvohnomasi"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "⌑",
    description: "Haydovchilik guvohnomasini olish yoki almashtirish bo‘yicha yo‘l-yo‘riq.",
    steps: [
      ["Murojaat sababini tanlang", "Birinchi marta olish, almashtirish yoki yo‘qolgan guvohnoma o‘rniga yangisini olish tartibini farqlang."],
      ["Talablarni aniqlang", "Tibbiy ma’lumotnoma, imtihon, o‘qish va to‘lovga oid amaldagi shartlarni vakolatli idoradan tekshiring."],
      ["Ariza topshiring", "Rasmiy portal yoki ko‘rsatilgan vakolatli xizmat markazidan murojaat qiling."],
      ["Keyingi qadamlarni bajaring", "Xizmat sahifasida ko‘rsatilgan imtihon yoki qabul tartibiga amal qilib, guvohnomani oling."]
    ],
    checklist: ["Murojaat sababini aniqlang", "Tibbiy va imtihon talablarini tekshiring", "To‘lov va qabul manzilini tasdiqlang"]
  },
  {
    id: "manzil-malumot",
    title: "Yashash joyi ma’lumotnomasi",
    aliases: ["yashash joyi", "manzil ma’lumotnomasi", "manzil", "propiska"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "⌂",
    description: "Yashash joyi bo‘yicha ma’lumotni rasmiy xizmatlardan olish.",
    steps: [
      ["Kerakli ma’lumot turini aniqlang", "Sizdan aynan qaysi ma’lumotnoma so‘ralayotganini va qaysi shaklda qabul qilinishini aniqlashtiring."],
      ["Elektron xizmatni toping", "my.gov.uz portalidan yashash joyi bo‘yicha tegishli xizmatni qidiring."],
      ["So‘rov yuboring", "Portalga kiring, talab etilgan maydonlarni to‘ldiring va so‘rovni yuborishdan avval tekshiring."],
      ["Natijani yuklab oling", "Shaxsiy kabinetdagi so‘rov holatini ko‘ring va tayyor elektron hujjatni xizmat sahifasidagi tartib bo‘yicha oling."]
    ],
    checklist: ["So‘ralgan ma’lumotnoma turini aniqlang", "Portalga kirish imkoningizni tekshiring", "Tayyor hujjatni saqlang va qabul qilinishini tekshiring"]
  },
  {
    id: "tugilganlik-dublikat",
    title: "Tug‘ilganlik guvohnomasi dublikati",
    aliases: ["tug‘ilganlik guvohnomasi dublikati", "tugilganlik guvohnomasi dublikati", "guvohnomani qayta olish", "guvohnoma yo‘qolgan", "guvohnoma yo'qolgan"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "▤",
    description: "Yo‘qolgan yoki yaroqsiz bo‘lgan tug‘ilganlik guvohnomasi o‘rniga qayta murojaat qilish.",
    steps: [
      ["Dublikat kerakligini aniqlang", "Guvohnoma yo‘qolgan, shikastlangan yoki qayta nusxasi kerak bo‘lsa, tegishli dublikat xizmatini qidiring."],
      ["Ariza beruvchi ma’lumotlarini tayyorlang", "Guvohnomada ko‘rsatilgan shaxs va ariza beruvchi haqidagi ma’lumotlar bo‘yicha rasmiy talablarni tekshiring."],
      ["FHDYO yoki portal orqali murojaat qiling", "my.gov.uz portalida xizmatni qidiring yoki vakolatli FHDYO organidan topshirish tartibini so‘rang."],
      ["Ariza holatini tekshiring", "So‘rov raqamini saqlang va dublikatni olish yoki yetkazib berish usulini xizmat sahifasidan tasdiqlang."]
    ],
    checklist: ["Guvohnomadagi ism-familiya va qayd ma’lumotlarini tayyorlang", "Vakolatli ariza beruvchi bo‘lish talabini tekshiring", "Xizmat haqi va olish usulini rasmiy manbadan aniqlang"]
  },
  {
    id: "nikoh-dublikat",
    title: "Nikoh guvohnomasi dublikati",
    aliases: ["nikoh guvohnomasi dublikati", "nikoh dublikati", "nikoh guvohnomasi yo‘qolgan", "nikoh guvohnomasini qayta olish"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "⌁",
    description: "Nikoh qaydiga oid guvohnomaning takroriy nusxasi uchun murojaat qilish.",
    steps: [
      ["Tegishli qaydni aniqlang", "Nikoh qachon va qaysi FHDYO organida qayd etilganini bilsangiz, shu ma’lumotni tayyorlang."],
      ["Ariza topshirish shartlarini tekshiring", "Dublikatni kim olishi mumkinligi, shaxsni tasdiqlash va vakolat hujjatlariga doir talablarni aniqlang."],
      ["Rasmiy xizmat orqali so‘rov yuboring", "my.gov.uz portalidagi tegishli xizmat yoki vakolatli FHDYO organi orqali ariza bering."],
      ["Natijani oling", "Ariza holatini kuzating va tayyor guvohnomani olish usuli hamda muddatini rasmiy xizmat sahifasidan aniqlang."]
    ],
    checklist: ["Nikoh qayd etilgan sana, joy va taraflar ma’lumotlarini tayyorlang", "Boshqa shaxs ariza bersa, ishonchnoma talabini tekshiring", "Dublikat to‘lovi va olish shaklini aniqlang"]
  },
  {
    id: "oilaviy-holat",
    title: "Oilaviy holat ma’lumotnomasi",
    aliases: ["oilaviy holat", "oilaviy ahvol", "oilaviy holat ma’lumotnomasi", "nikohda turmaganlik", "nikoh qaydi haqida"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "♡",
    description: "Tashkilot talab qilgan oilaviy holatga oid rasmiy ma’lumotni izlash.",
    steps: [
      ["Qaysi ma’lumot so‘ralganini aniqlang", "Talab qilayotgan tashkilotdan ma’lumotnoma nomi, qamrab oladigan davri va qabul qilinadigan shaklini so‘rang."],
      ["Tegishli xizmatni toping", "FHDYO yoki my.gov.uz xizmatlaridan nikoh qaydlari yoki oilaviy holatga mos xizmatni qidiring."],
      ["So‘rov ma’lumotlarini tekshiring", "Ariza maydonlarini to‘g‘ri to‘ldirib, so‘rovni rasmiy kanal orqali yuboring."],
      ["Natijani tekshirib oling", "Tayyor hujjatdagi ma’lumotlarni tekshiring va talab qilgan tashkilot elektron nusxani qabul qilishini aniqlang."]
    ],
    checklist: ["Aynan qaysi ma’lumotnoma kerakligini so‘rang", "Xizmat nomi va qamrab oladigan davrni tekshiring", "Elektron hujjat qabul qilinishini talab qilgan tashkilotdan aniqlang"]
  },
  {
    id: "vafot-guvohnomasi",
    title: "Vafot etganlik guvohnomasi",
    aliases: ["vafot etganlik", "o‘lim guvohnomasi", "o'lim guvohnomasi", "vafot qaydi", "vafot guvohnomasi"],
    category: "oila",
    categoryLabel: "Oila va farzand",
    icon: "▤",
    description: "Vafot etganlik qaydini rasmiylashtirish yoki qayd hujjati haqida ma’lumot olish.",
    steps: [
      ["Xizmat turini aniqlang", "Yangi qayd, dublikat yoki qayd ma’lumoti kerakligini ajrating; bular uchun xizmat talablari turlicha bo‘lishi mumkin."],
      ["Qayd uchun ma’lumotlarni tayyorlang", "Tibbiyot muassasasi bergan ma’lumot va murojaat qiluvchi shaxsga oid talablarni FHDYOdan tekshiring."],
      ["Vakolatli organga murojaat qiling", "Hududingizdagi FHDYO organi yoki my.gov.uz orqali tegishli xizmatni topib ariza bering."],
      ["Rasmiy javobni oling", "Ariza holatini kuzating va guvohnoma yoki ma’lumotni olish tartibini rasmiy idoradan tasdiqlang."]
    ],
    checklist: ["Yangi qaydmi yoki guvohnoma dublikatimi kerakligini aniqlang", "Tibbiy hujjat va ariza beruvchiga qo‘yiladigan talablarni tekshiring", "Hududiy FHDYO organining aloqa ma’lumotlarini tayyorlang"]
  },
  {
    id: "familiya-ism",
    title: "Ism yoki familiyani o‘zgartirish",
    aliases: ["ismni o‘zgartirish", "ismni o'zgartirish", "familiyani o‘zgartirish", "familiyani o'zgartirish", "ism familiya almashtirish"],
    category: "shaxs",
    categoryLabel: "Shaxsni tasdiqlash",
    icon: "✎",
    description: "Ism, familiya yoki ota ismini o‘zgartirish bo‘yicha rasmiy tartibni aniqlash.",
    steps: [
      ["Ariza berish asosini aniqlang", "O‘zgartirish sababi va ariza beruvchining holatiga qarab hujjat hamda tartib farq qilishi mumkin."],
      ["FHDYO talablarini tekshiring", "Kerakli ariza, tasdiqlovchi hujjatlar, muddat va to‘lovni vakolatli FHDYO organidan aniqlang."],
      ["Ariza topshiring", "Rasmiy xizmat mavjud bo‘lsa my.gov.uz orqali, aks holda vakolatli FHDYO organida murojaat qiling."],
      ["Boshqa hujjatlarni yangilang", "O‘zgarish qayd etilgach, ID-karta va boshqa hujjatlarni almashtirish zaruratini rasmiy manbadan tekshiring."]
    ],
    checklist: ["O‘zgartirmoqchi bo‘lgan ism yoki familiyani aniqlang", "Asoslovchi hujjat talab qilinishini tekshiring", "Keyin yangilanishi kerak bo‘ladigan hujjatlarni ro‘yxatlang"]
  },
  {
    id: "sudlanganlik",
    title: "Sudlanganlik haqida ma’lumotnoma",
    aliases: ["sudlanganlik", "sudlanmaganlik", "sudlanganlik ma’lumotnomasi", "sudlanganlik haqida", "sudlanmaganlik haqida"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "▧",
    description: "Sudlanganlik holatiga oid rasmiy ma’lumotnoma xizmatini topish va so‘rov yuborish.",
    steps: [
      ["Hujjatni qabul qiluvchi joydan talabni oling", "Qaysi turdagi ma’lumotnoma va qaysi muddat ichida berilgani talab qilinishini aniqlashtiring."],
      ["Rasmiy xizmatni qidiring", "my.gov.uz portalida sudlanganlik haqida ma’lumotnoma xizmatini topib, xizmat shartlarini o‘qing."],
      ["Shaxsiy ma’lumotlar bilan ariza yuboring", "Portalda ko‘rsatilgan maydonlarni to‘ldirib, arizani xavfsiz rasmiy kanal orqali jo‘nating."],
      ["Tayyor ma’lumotnomani oling", "Jarayon holatini shaxsiy kabinetdan kuzating va natijani talab qilgan tashkilot qabul qiladigan shaklda oling."]
    ],
    checklist: ["Qabul qiluvchi tashkilot talab qilgan hujjat nomini tasdiqlang", "Portalga kiritiladigan shaxsiy ma’lumotlarni tekshiring", "Elektron hujjatning qabul qilinishini aniqlang"]
  },
  {
    id: "daromad-malumot",
    title: "Daromad haqida ma’lumotnoma",
    aliases: ["daromad ma’lumotnomasi", "daromad ma'lumotnomasi", "daromad haqida", "ish haqi ma’lumotnomasi", "ish haqi ma'lumotnomasi"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "▥",
    description: "Daromad yoki ish haqi to‘g‘risidagi ma’lumotni qaysi rasmiy manbadan olishni aniqlash.",
    steps: [
      ["Talab qilinayotgan davrni aniqlang", "Tashkilotdan daromad turi, kerakli davr va elektron hujjatni qabul qilish shartlarini so‘rang."],
      ["Ma’lumot manbasini tanlang", "Ish haqi ma’lumoti uchun ish beruvchi, soliq ma’lumoti uchun soliq xizmati yoki my.gov.uz portalini tekshiring."],
      ["Rasmiy so‘rov yuboring", "Tegishli tashkilot yoki portal ko‘rsatgan tartibda shaxsiy kabinetingiz orqali murojaat qiling."],
      ["Tayyor ma’lumotni tekshiring", "Davr, ism-sharif va daromad turi to‘g‘ri ekanini tekshirib, talab qilgan tashkilotga topshirish shaklini tasdiqlang."]
    ],
    checklist: ["Qaysi tashkilotning ma’lumotnomasi kerakligini so‘rang", "Qamrab olinadigan oy va yilni aniqlang", "Qabul qiluvchi elektron hujjatni olishini tekshiring"]
  },
  {
    id: "mulk-kadastr",
    title: "Ko‘chmas mulk kadastr ma’lumoti",
    aliases: ["kadastr", "kadastr hujjati", "kadastr ma’lumoti", "ko‘chmas mulk", "mulk ma’lumotnomasi"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "⌂",
    description: "Ko‘chmas mulkka oid kadastr ma’lumotlari yoki ko‘chirma xizmatini izlash.",
    steps: [
      ["Kerakli hujjat turini aniqlang", "Kadastr ko‘chirmasi, mulk huquqi yoki manzil ma’lumoti kabi hujjatlardan aynan qaysi biri kerakligini aniqlang."],
      ["Mulk ma’lumotlarini tayyorlang", "Obyekt manzili va kadastr raqami bo‘lsa tayyorlang; ma’lumotga kim murojaat qilishi mumkinligini tekshiring."],
      ["Rasmiy kadastr xizmatini toping", "my.gov.uz yoki kadastr bo‘yicha vakolatli tashkilotning rasmiy kanalidan mos xizmatni qidiring."],
      ["Natijani oling va tekshiring", "Ariza holatini kuzatib, hujjatdagi obyekt ma’lumotlari va talab qilingan formatni solishtiring."]
    ],
    checklist: ["Aynan qaysi kadastr hujjati kerakligini aniqlang", "Ko‘chmas mulk manzili va kadastr raqamini tayyorlang", "Ma’lumot olish huquqi va xizmat to‘lovini tekshiring"]
  },
  {
    id: "transport-malumot",
    title: "Avtomobilga oid hujjat va ma’lumotlar",
    aliases: ["avtomobil hujjati", "mashina hujjati", "transport ma’lumotnomasi", "mashina ro‘yxatdan o‘tkazish", "tex pasport"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "▱",
    description: "Transport vositasini ro‘yxatdan o‘tkazish yoki unga oid hujjat xizmatini topish.",
    steps: [
      ["Xizmat turini aniqlang", "Yangi ro‘yxatdan o‘tkazish, qayta rasmiylashtirish, texpasport yoki ma’lumotnoma kerakligini farqlang."],
      ["Transport ma’lumotlarini tayyorlang", "Avtomobilga oid mavjud qaydlar va egasining shaxsiy ma’lumotlari bo‘yicha talablarni tekshiring."],
      ["Vakolatli xizmatni toping", "my.gov.uz yoki transport vositalarini ro‘yxatga oluvchi vakolatli idoraning rasmiy kanalidan foydalaning."],
      ["Ko‘rsatilgan tartibni bajaring", "Ariza, ko‘rik yoki qabul kerakligini rasmiy xizmat yo‘riqnomasidan tekshirib, natijani oling."]
    ],
    checklist: ["Aynan qaysi transport xizmati kerakligini aniqlang", "Transport vositasi va egasining ma’lumotlarini tayyorlang", "Ko‘rik, to‘lov va oldindan navbat olish talablarini rasmiy manbadan tekshiring"]
  },
  {
    id: "pensiya-malumot",
    title: "Pensiya va nafaqa ma’lumotlari",
    aliases: ["pensiya ma’lumotnomasi", "nafaqa ma’lumotnomasi", "pensiya haqida", "pensiya miqdori", "nafaqa holati"],
    category: "boshqa",
    categoryLabel: "Boshqa xizmatlar",
    icon: "▤",
    description: "Pensiya yoki nafaqa holatiga oid ma’lumot va tegishli xizmatlarni izlash.",
    steps: [
      ["Kerakli ma’lumotni aniqlang", "To‘lov holati, tayinlanganlik yoki miqdor haqida ma’lumotdan aynan qaysi biri so‘ralayotganini aniqlashtiring."],
      ["Mas’ul xizmatni toping", "my.gov.uz portalidan mos xizmatni qidiring yoki hududingizdagi pensiya bo‘yicha vakolatli idoraga murojaat qiling."],
      ["Rasmiy so‘rov yuboring", "Xizmat sahifasidagi talablarni o‘qib, shaxsiy kabinetingiz orqali murojaat qiling yoki belgilangan idoraga boring."],
      ["Ma’lumotni tekshiring", "Shaxsiy ma’lumotlar va davr to‘g‘ri ekanini ko‘rib, tayyor javobni yuklab oling yoki oling."]
    ],
    checklist: ["Qaysi pensiya yoki nafaqa ma’lumoti kerakligini aniqlang", "Shaxsiy ma’lumotlaringizni tayyorlang", "Elektron olish imkoniyati va javob muddatini tekshiring"]
  }
];

const grid = document.querySelector("#guide-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const countLabel = document.querySelector("#guide-count");
const dialog = document.querySelector("#guide-dialog");
const dialogContent = document.querySelector("#dialog-content");
let activeCategory = "all";

function getVisibleGuides() {
  const query = normalizeSearchText(searchInput.value);
  const queryWords = query.split(" ").filter((word) => word.length > 2 && !searchStopWords.has(word));
  return guides.filter((guide) => {
    const matchesCategory = activeCategory === "all" || guide.category === activeCategory;
    const searchable = normalizeSearchText([
      guide.title,
      guide.categoryLabel,
      guide.description,
      ...guide.aliases,
      ...guide.steps.flat(),
      ...guide.checklist
    ].join(" "));
    const matchesQuery = !query || searchable.includes(query) || queryWords.some((word) =>
      searchable.split(" ").some((term) => term.startsWith(word) || word.startsWith(term))
    );
    return matchesCategory && matchesQuery;
  });
}

const searchStopWords = new Set([
  "qanday", "qanaqa", "qayerdan", "qayerga", "qachon", "kerak", "kerakli",
  "olish", "olaman", "olsam", "bering", "bersa", "topish", "toping",
  "qidirish", "qidiruv", "chiqarish", "bilan", "uchun", "haqida",
  "bo‘yicha", "boyicha", "men", "menga", "iltimos", "qilib", "qilaman", "mumkin"
]);

function normalizeSearchText(value) {
  return value.toLocaleLowerCase("uz")
    .replace(/[ʻ’‘`´]/g, "'")
    .replace(/[^\p{L}\p{N}']+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function renderGuides() {
  const visibleGuides = getVisibleGuides();
  const query = searchInput.value.trim();
  grid.replaceChildren(...visibleGuides.map((guide) => {
    const card = document.createElement("button");
    card.className = "guide-card";
    card.type = "button";
    card.setAttribute("aria-label", `${guide.title} bo‘yicha yo‘riqnomani ochish`);
    card.innerHTML = `
      <div class="card-top"><span class="card-icon" aria-hidden="true">${guide.icon}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
      <span class="card-category">${guide.categoryLabel}</span>
      <h3>${guide.title}</h3>
      <p>${guide.description}</p>`;
    card.addEventListener("click", () => openGuide(guide));
    return card;
  }));
  emptyState.hidden = visibleGuides.length > 0 || !query;
  document.querySelector("#search-term").textContent = query ? `“${query}”` : "";
  countLabel.textContent = query && visibleGuides.length === 0
    ? "Umumiy yo‘l-yo‘riq"
    : `${visibleGuides.length} ta yo‘riqnoma`;
}

function openGuide(guide) {
  const checklistKey = `guide-checklist-${guide.id}`;
  const savedItems = JSON.parse(localStorage.getItem(checklistKey) || "[]");
  const steps = guide.steps.map(([title, description], index) => `
    <li class="step-item">
      <span class="step-number">${index + 1}</span>
      <div><h3>${title}</h3><p>${description}</p></div>
    </li>`).join("");
  const checklist = guide.checklist.map((item, index) => `
    <label class="check-item">
      <input type="checkbox" data-check="${index}" ${savedItems.includes(index) ? "checked" : ""} />
      <span>${item}</span>
    </label>`).join("");

  dialogContent.innerHTML = `
    <span class="dialog-icon" aria-hidden="true">${guide.icon}</span>
    <p class="dialog-kicker">${guide.categoryLabel}</p>
    <h2 id="dialog-title">${guide.title}</h2>
    <p class="dialog-description">${guide.description} Quyidagi qadamlar umumiy yo‘l-yo‘riq bo‘lib, aniq talablarni rasmiy manbadan tasdiqlang.</p>
    <ol class="step-list">${steps}</ol>
    <section class="checklist" aria-label="Tayyorgarlik ro‘yxati">
      <h3>Oldindan tayyorlab qo‘ying</h3>${checklist}
    </section>
    <a class="dialog-source" href="https://my.gov.uz/" target="_blank" rel="noreferrer">Rasmiy xizmatlarni my.gov.uz dan tekshirish ↗</a>`;

  dialogContent.querySelectorAll("[data-check]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const checked = [...dialogContent.querySelectorAll("[data-check]:checked")]
        .map((input) => Number(input.dataset.check));
      localStorage.setItem(checklistKey, JSON.stringify(checked));
    });
  });
  dialog.showModal();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelector(".filter-button.active")?.classList.remove("active");
    button.classList.add("active");
    renderGuides();
  });
});

searchInput.addEventListener("input", renderGuides);
document.querySelector("#search-reset").addEventListener("click", () => {
  activeCategory = "all";
  searchInput.value = "";
  document.querySelector(".filter-button.active")?.classList.remove("active");
  document.querySelector('[data-category="all"]').classList.add("active");
  renderGuides();
  searchInput.focus();
});

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
const chatSuggestions = document.querySelector("#chat-suggestions");
const chatStatus = document.querySelector("#chat-status");
const sendButton = chatForm.querySelector('button[type="submit"]');
const clearButton = document.querySelector("#chat-clear");
const chatHistory = [];

function normalizeMessage(message) {
  return message.toLocaleLowerCase("uz").replace(/[ʻ’‘`´]/g, "'").trim();
}

function getGuideForQuestion(message) {
  const question = normalizeMessage(message);
  const questionWords = question.split(" ").filter((word) => word.length > 3 && !chatStopWords.has(word));
  const rankedGuides = guides
    .map((guide) => {
      const aliases = [guide.title, ...guide.aliases].map(normalizeMessage);
      const directMatch = aliases.reduce((best, alias) =>
        question.includes(alias) ? Math.max(best, alias.length) : best, 0);
      const aliasWords = new Set(aliases.flatMap((alias) => alias.split(" ")));
      const wordMatch = questionWords.reduce((score, word) => {
        const matched = [...aliasWords].some((aliasWord) =>
          aliasWord.length > 3 && (aliasWord.startsWith(word) || word.startsWith(aliasWord))
        );
        return score + (matched ? word.length : 0);
      }, 0);
      return { guide, score: Math.max(directMatch, wordMatch) };
    })
    .filter(({ score }) => score >= 4)
    .sort((first, second) => second.score - first.score);
  return rankedGuides[0]?.guide;
}

const chatStopWords = new Set([
  "qanday", "qanaqa", "qayerdan", "qayerga", "qachon", "qancha", "necha",
  "kerak", "kerakli", "olish", "olaman", "olsam", "olmoqchiman", "bering",
  "bersa", "topish", "toping", "qidirish", "qidiruv", "chiqarish", "bilan",
  "uchun", "haqida", "boyicha", "bo‘yicha", "men", "menga", "iltimos",
  "qilib", "qilaman", "mumkin", "bormi", "bo‘lsa", "bolsa"
]);

function appendChatMessage(role, text) {
  const message = document.createElement("article");
  message.className = `chat-message ${role}-message`;

  if (role === "assistant") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "✳";
    message.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  content.append(paragraph);

  message.append(content);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getGuideContext(question) {
  const guide = getGuideForQuestion(question);
  if (!guide) return "";
  return [
    `${guide.title}: ${guide.description}`,
    ...guide.steps.map(([title, description], index) => `${index + 1}. ${title}: ${description}`),
    `Tayyorgarlik: ${guide.checklist.join("; ")}`
  ].join("\n");
}

function setChatStatus(text, state) {
  chatStatus.textContent = text;
  chatStatus.dataset.state = state;
}

async function checkChatStatus() {
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error("Server holatini tekshirib bo‘lmadi.");
    const status = await response.json();
    setChatStatus(status.configured ? "AI tayyor" : "AI kaliti sozlanmagan", status.configured ? "ready" : "setup");
  } catch {
    setChatStatus("AI serveri ishga tushmagan", "offline");
  }
}

async function answerQuestion(question) {
  const userMessage = { role: "user", content: question };
  const messages = [...chatHistory, userMessage].slice(-20);
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages,
      context: getGuideContext(question)
    })
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Javob olishda xatolik yuz berdi.");
  if (typeof result.answer !== "string" || !result.answer.trim()) {
    throw new Error("AI javobi bo‘sh keldi. Qayta urinib ko‘ring.");
  }

  chatHistory.push(userMessage, { role: "assistant", content: result.answer });
  if (chatHistory.length > 20) chatHistory.splice(0, chatHistory.length - 20);
  appendChatMessage("assistant", result.answer);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question || sendButton.disabled) return;

  appendChatMessage("user", question);
  chatInput.value = "";
  chatSuggestions.hidden = true;
  sendButton.disabled = true;
  clearButton.disabled = true;
  chatInput.disabled = true;
  setChatStatus("Javob tayyorlanmoqda...", "loading");
  appendChatMessage("assistant", "Savolingizga javob tayyorlayapman...");
  const loadingMessage = chatMessages.lastElementChild;

  answerQuestion(question)
    .then(() => loadingMessage.remove())
    .catch((error) => {
      loadingMessage.remove();
      appendChatMessage("assistant", error.message);
      const needsSetup = error.message.includes("AI hali sozlanmagan");
      setChatStatus(needsSetup ? "AI kaliti sozlanmagan" : "Ulanishni tekshiring", needsSetup ? "setup" : "offline");
    })
    .finally(() => {
      sendButton.disabled = false;
      clearButton.disabled = false;
      chatInput.disabled = false;
      chatInput.focus();
      if (chatStatus.dataset.state === "loading") setChatStatus("AI tayyor", "ready");
    });
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

chatSuggestions.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.textContent;
    chatForm.requestSubmit();
  });
});

clearButton.addEventListener("click", () => {
  chatHistory.length = 0;
  chatMessages.replaceChildren();
  const welcome = document.createElement("article");
  welcome.className = "chat-message assistant-message";
  const avatar = document.createElement("span");
  avatar.className = "message-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "✳";
  const content = document.createElement("div");
  content.className = "message-content";
  const greeting = document.createElement("p");
  greeting.textContent = "Suhbat tozalandi. Istalgan mavzuda savolingizni yozing.";
  content.append(greeting);
  welcome.append(avatar, content);
  chatMessages.append(welcome);
  chatSuggestions.hidden = false;
  chatInput.value = "";
});

void checkChatStatus();

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput && !dialog.open) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderGuides();
