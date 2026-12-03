// =================================================================
// ⚙️ PENGATURAN LOGIN, FIREBASE & DISCORD WEBHOOK
// =================================================================
const AUTH_CONFIG = {
  kilaNames: ["kila", "nabhita", "ila", "akhilla"],
  aleNames: ["ale", "jalal", "sayang"],
  anniversaryDate: "2026-06-06"
};

const FIREBASE_DB_URL = "https://cozy-space-85bc8-default-rtdb.asia-southeast1.firebasedatabase.app/shared_room.json";
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1577309112998305882/6D1F1PLJL1JHJI40fvE-Bz0OQuFCIOsK28S35e0sGss1ELxN4APwZ0bzuNkTwNLSPnh6";

// =================================================================
// 🛋️ KATALOG FURNITUR HARIAN (12 ITEM SVG BERWARNA, ROTASI TIAP HARI)
// =================================================================
const FURNITURE_CATALOG = [
  // --- SLOT KIRI (SUDUT TANAMAN / LAMPU / RAK) ---
  {
    id: "monstera",
    slot: "left",
    name: "Tanaman Monstera",
    desc: "Pot terakota dengan daun hijau segar",
    price: 30,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3E8E63" stroke-width="2"><path d="M12 22v-9"/><path d="M12 13c-3 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z"/><path d="M12 13c3 0 6-2.5 6-6-3.5 0-6 2.5 6 6Z"/></svg>`,
    roomSvg: `<svg width="64" height="82" viewBox="0 0 64 82" fill="none"><path d="M22 54h20l-3 22H25l-3-22z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="20" y="50" width="24" height="5" rx="2" fill="#E8845E" stroke="#8C3E20" stroke-width="1.8"/><path d="M32 50C32 36 18 32 14 20c8-2 16 4 18 16" fill="#4E9A6F" stroke="#28593D" stroke-width="1.8"/><path d="M32 50C32 34 46 30 50 18c-8-2-16 4-18 16" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/><path d="M32 46V14c-6 4-8 14 0 22 8-8 6-18 0-22" fill="#68B589" stroke="#28593D" stroke-width="1.8"/></svg>`
  },
  {
    id: "floor_lamp",
    slot: "left",
    name: "Lampu Lantai Madu",
    desc: "Kap lampu kain kuning hangat",
    price: 35,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E59F3C" stroke-width="2"><path d="M8 2h8l2 7H6l2-7z"/><line x1="12" y1="9" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>`,
    roomSvg: `<svg width="56" height="92" viewBox="0 0 56 92" fill="none"><polygon points="16,12 40,12 46,32 10,32" fill="#F4B942" stroke="#9C6B14" stroke-width="1.8"/><line x1="28" y1="32" x2="28" y2="82" stroke="#7A5230" stroke-width="3"/><ellipse cx="28" cy="83" rx="13" ry="4" fill="#A66B43" stroke="#6E4224" stroke-width="1.8"/></svg>`
  },
  {
    id: "bookshelf_mini",
    slot: "left",
    name: "Rak Buku Kayu",
    desc: "Rak kecil berisi koleksi novel",
    price: 45,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B5764A" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="4" y1="12" x2="20" y2="12"/></svg>`,
    roomSvg: `<svg width="64" height="78" viewBox="0 0 64 78" fill="none"><rect x="10" y="14" width="44" height="58" rx="4" fill="#C48658" stroke="#734726" stroke-width="1.8"/><rect x="14" y="18" width="36" height="23" fill="#F5E8D7"/><rect x="14" y="45" width="36" height="23" fill="#F5E8D7"/><rect x="18" y="23" width="6" height="18" fill="#D96B43"/><rect x="25" y="25" width="6" height="16" fill="#4A89A8"/><rect x="32" y="22" width="6" height="19" fill="#3E8E63"/><rect x="20" y="50" width="7" height="18" fill="#E59F3C"/><rect x="28" y="52" width="7" height="16" fill="#D96B43"/></svg>`
  },

  // --- SLOT KANAN (SOFA / KURSI / MEJA SANTAI) ---
  {
    id: "linen_sofa",
    slot: "right",
    name: "Sofa Terakota",
    desc: "Sofa empuk nuansa bata hangat",
    price: 50,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D96B43" stroke-width="2"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/></svg>`,
    roomSvg: `<svg width="118" height="72" viewBox="0 0 118 72" fill="none"><rect x="14" y="18" width="90" height="34" rx="10" fill="#E3825D" stroke="#8C3E20" stroke-width="1.8"/><rect x="6" y="30" width="14" height="28" rx="6" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="98" y="30" width="14" height="28" rx="6" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="16" y="42" width="86" height="16" rx="5" fill="#F29F7E" stroke="#8C3E20" stroke-width="1.8"/><line x1="22" y1="58" x2="20" y2="68" stroke="#6E4224" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="58" x2="98" y2="68" stroke="#6E4224" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: "sage_armchair",
    slot: "right",
    name: "Kursi Santai Sage",
    desc: "Kursi baca warna hijau botanical",
    price: 45,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3E8E63" stroke-width="2"><path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"/><rect x="4" y="10" width="16" height="8" rx="2"/><line x1="6" y1="18" x2="6" y2="21"/><line x1="18" y1="18" x2="18" y2="21"/></svg>`,
    roomSvg: `<svg width="92" height="72" viewBox="0 0 92 72" fill="none"><rect x="18" y="14" width="56" height="36" rx="12" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/><rect x="10" y="28" width="14" height="28" rx="6" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/><rect x="68" y="28" width="14" height="28" rx="6" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/><rect x="18" y="42" width="56" height="15" rx="5" fill="#82C29D" stroke="#28593D" stroke-width="1.8"/><line x1="24" y1="57" x2="22" y2="68" stroke="#6E4224" stroke-width="2.5" stroke-linecap="round"/><line x1="68" y1="57" x2="70" y2="68" stroke="#6E4224" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: "sky_beanbag",
    slot: "right",
    name: "Beanbag Biru Langit",
    desc: "Bantal duduk besar yang nyaman",
    price: 40,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A89A8" stroke-width="2"><path d="M5 17c-1-5 2-11 7-11s8 6 7 11c-.5 2.5-3 3-7 3s-6.5-.5-7-3z"/></svg>`,
    roomSvg: `<svg width="94" height="66" viewBox="0 0 94 66" fill="none"><path d="M14 52C10 34 24 14 47 14s37 20 33 38c-2 8-14 10-33 10S16 60 14 52z" fill="#6BA6C4" stroke="#2E5A70" stroke-width="1.8"/><path d="M26 46c4-8 14-12 21-12s17 4 21 12" stroke="#9AC7DE" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },

  // --- SLOT GANTUNG (LONCENG / TANAMAN GANTUNG / BINTANG) ---
  {
    id: "ceramic_chime",
    slot: "hanging",
    name: "Lonceng Keramik",
    desc: "Hiasan gantung hijau di dekat jendela",
    price: 35,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3E8E63" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    roomSvg: `<svg width="42" height="66" viewBox="0 0 42 66" fill="none"><line x1="21" y1="0" x2="21" y2="12" stroke="#7A5230" stroke-width="1.8"/><path d="M11 26c0-7 4.5-14 10-14s10 7 10 14H11z" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/><line x1="21" y1="26" x2="21" y2="48" stroke="#7A5230" stroke-width="1.5"/><rect x="16" y="44" width="10" height="16" rx="2" fill="#F4B942" stroke="#9C6B14" stroke-width="1.5"/></svg>`
  },
  {
    id: "hanging_ivy",
    slot: "hanging",
    name: "Tanaman Gantung",
    desc: "Pot rotan gantung berdaun rimbun",
    price: 40,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4E9A6F" stroke-width="2"><path d="M12 2v6"/><path d="M7 8h10l-1 6H8L7 8z"/><path d="M9 14c-2 3-2 6 0 8"/><path d="M15 14c2 3 2 6 0 8"/></svg>`,
    roomSvg: `<svg width="52" height="72" viewBox="0 0 52 72" fill="none"><line x1="26" y1="0" x2="26" y2="16" stroke="#7A5230" stroke-width="1.6"/><line x1="26" y1="16" x2="14" y2="30" stroke="#7A5230" stroke-width="1.4"/><line x1="26" y1="16" x2="38" y2="30" stroke="#7A5230" stroke-width="1.4"/><path d="M12 30h28l-4 14H16l-4-14z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.6"/><path d="M16 32c-6 4-8 14-4 22" stroke="#3E8E63" stroke-width="3" stroke-linecap="round"/><path d="M36 32c6 4 8 14 4 22" stroke="#4E9A6F" stroke-width="3" stroke-linecap="round"/><path d="M26 32c0 8-2 18 0 26" stroke="#3E8E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: "star_garland",
    slot: "hanging",
    name: "Gantungan Bintang",
    desc: "Ornamen bintang kuning keemasan",
    price: 30,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E59F3C" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    roomSvg: `<svg width="46" height="68" viewBox="0 0 46 68" fill="none"><line x1="23" y1="0" x2="23" y2="24" stroke="#9C6B14" stroke-width="1.6"/><polygon points="23,22 26.5,30 35,31 28.5,37 30,45 23,41 16,45 17.5,37 11,31 19.5,30" fill="#F4B942" stroke="#9C6B14" stroke-width="1.6"/><circle cx="23" cy="54" r="3.5" fill="#D96B43"/></svg>`
  },

  // --- SLOT LANTAI (KASUR MOCHI / MAINAN / KERANJANG) ---
  {
    id: "rattan_bed",
    slot: "floor",
    name: "Kasur Rotan Mochi",
    desc: "Tempat tidur empuk untuk Mochi",
    price: 55,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C48658" stroke-width="2"><ellipse cx="12" cy="14" rx="9" ry="5"/><path d="M5 14c0-2 3-3 7-3s7 1 7 3"/></svg>`,
    roomSvg: `<svg width="78" height="42" viewBox="0 0 78 42" fill="none"><ellipse cx="39" cy="26" rx="35" ry="12" fill="#C48658" stroke="#734726" stroke-width="1.8"/><ellipse cx="39" cy="24" rx="27" ry="8" fill="#FCEAE3" stroke="#D96B43" stroke-width="1.5"/></svg>`
  },
  {
    id: "cat_scratcher",
    slot: "floor",
    name: "Tiang Cakar Kucing",
    desc: "Menara mainan dengan bola gantung",
    price: 50,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E59F3C" stroke-width="2"><rect x="5" y="18" width="14" height="3" rx="1"/><line x1="12" y1="6" x2="12" y2="18"/><circle cx="12" cy="5" r="2"/></svg>`,
    roomSvg: `<svg width="62" height="68" viewBox="0 0 62 68" fill="none"><rect x="10" y="54" width="42" height="8" rx="3" fill="#C48658" stroke="#734726" stroke-width="1.8"/><rect x="26" y="18" width="10" height="36" fill="#E8C391" stroke="#8C6239" stroke-width="1.6"/><rect x="14" y="12" width="34" height="7" rx="3" fill="#5CA67B" stroke="#28593D" stroke-width="1.6"/><line x1="18" y1="19" x2="18" y2="30" stroke="#734726" stroke-width="1.5"/><circle cx="18" cy="33" r="4" fill="#D96B43"/></svg>`
  },
  {
    id: "yarn_basket",
    slot: "floor",
    name: "Keranjang Bola Benang",
    desc: "Wadah mainan warna-warni di lantai",
    price: 35,
    iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A89A8" stroke-width="2"><path d="M5 11h14l-2 9H7l-2-9z"/><circle cx="10" cy="8" r="3"/><circle cx="15" cy="9" r="2.5"/></svg>`,
    roomSvg: `<svg width="64" height="46" viewBox="0 0 64 46" fill="none"><circle cx="24" cy="20" r="9" fill="#6BA6C4" stroke="#2E5A70" stroke-width="1.6"/><circle cx="38" cy="19" r="9" fill="#E59F3C" stroke="#9C6B14" stroke-width="1.6"/><circle cx="31" cy="15" r="8" fill="#D96B43" stroke="#8C3E20" stroke-width="1.6"/><path d="M12 22h40l-5 18H17l-5-18z" fill="#C48658" stroke="#734726" stroke-width="1.8"/></svg>`
  }
];

// =================================================================
// 📚 BANK SOAL KUIS & TANTANGAN
// =================================================================
const DEFAULT_QUIZZES = [
  { q: "Kalau malam minggu santai, enaknya ngapain bareng?", a: "Mabar Roblox / Minecraft", b: "Nonton Film / Drakor Bareng" },
  { q: "Minuman favorit buat nemenin nugas atau begadang?", a: "Kopi Susu Gula Aren", b: "Matcha / Cokelat Dingin" },
  { q: "Kalau liburan berdua nanti, lebih pilih ke mana?", a: "Pantai & Sunset", b: "Pegunungan & Camping" },
  { q: "Tipe kencan jajan paling pas menurut kita?", a: "Makan Berat (Mie / Nasgor)", b: "Jajan Cemilan & Es Krim" },
  { q: "Kalau lagi kangen pas berjauhan, paling butuh apa?", a: "Telepon / Ngobrol Lama", b: "Kirim Foto & Pesan Suara" },
  { q: "Hewan peliharaan impian kita di masa depan?", a: "Kucing Gembul seperti Mochi", b: "Anjing Kecil yang Aktif" },
  { q: "Lebih suka bangun pagi atau begadang ngobrol?", a: "Tim Bangun Pagi", b: "Tim Begadang Ngobrol" },
  { q: "Kalau main game berdua, lebih suka gaya bermain seperti apa?", a: "Bangun Rumah Santai", b: "Petualangan & Tantangan" }
];

const DEFAULT_QUESTS = [
  "Unggah 1 foto langit atau pemandangan di sekitarmu sekarang ke Album Polaroid.",
  "Raih skor minimal 40 di permainan Tangkap Ikan.",
  "Kirim pesan suara singkat yang menceritakan 1 hal baik hari ini.",
  "Beri makan Mochi dan ajak bermain sampai suasana hatinya penuh 100%.",
  "Selesaikan permainan Kartu Memori sampai semua pasangan terbuka.",
  "Buat 1 pertanyaan Tebak Pikiran baru untuk pasanganmu.",
  "Ceritakan kembali 1 momen paling berkesan yang pernah kita lewati bersama."
];

// --- IKON SVG UNTUK MINI-GAME & KEBUN ---
const SVG_ASSETS = {
  fish: `<svg width="28" height="28" viewBox="0 0 24 24" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/></svg>`,
  star: `<svg width="26" height="26" viewBox="0 0 24 24" fill="#F4B942" stroke="#9C6B14" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  cactus: `<svg width="26" height="26" viewBox="0 0 24 24" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"><path d="M12 2v20"/><path d="M12 10H8a2 2 0 0 1-2-2V6"/><path d="M12 14h4a2 2 0 0 0 2-2v-2"/></svg>`,
  flowerStage1: `<svg width="80" height="95" viewBox="0 0 80 95" fill="none"><path d="M26 66h28l-4 22H30l-4-22z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="24" y="61" width="32" height="5" rx="2" fill="#E8845E" stroke="#8C3E20" stroke-width="1.8"/><path d="M40 61V48c-5 0-9-4-9-9 5 0 9 4 9 9Z" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/></svg>`,
  flowerStage2: `<svg width="80" height="95" viewBox="0 0 80 95" fill="none"><path d="M26 66h28l-4 22H30l-4-22z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="24" y="61" width="32" height="5" rx="2" fill="#E8845E" stroke="#8C3E20" stroke-width="1.8"/><path d="M40 61V34" stroke="#28593D" stroke-width="2.2"/><path d="M40 48c-8 0-14-5-14-12 8 0 14 5 14 12Z" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/><path d="M40 42c8 0 14-5 14-12-8 0-14 5-14 12Z" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/></svg>`,
  flowerStage3: `<svg width="80" height="95" viewBox="0 0 80 95" fill="none"><path d="M26 66h28l-4 22H30l-4-22z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="24" y="61" width="32" height="5" rx="2" fill="#E8845E" stroke="#8C3E20" stroke-width="1.8"/><path d="M40 61V26" stroke="#28593D" stroke-width="2.2"/><path d="M40 48c-8 0-14-5-14-12 8 0 14 5 14 12Z" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/><path d="M40 44c8 0 14-5 14-12-8 0-14 5-14 12Z" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/><path d="M33 26c0-6 3-11 7-11s7 5 7 11H33z" fill="#F4B942" stroke="#9C6B14" stroke-width="1.8"/></svg>`,
  flowerStage4: `<svg width="80" height="95" viewBox="0 0 80 95" fill="none"><path d="M26 66h28l-4 22H30l-4-22z" fill="#D96B43" stroke="#8C3E20" stroke-width="1.8"/><rect x="24" y="61" width="32" height="5" rx="2" fill="#E8845E" stroke="#8C3E20" stroke-width="1.8"/><path d="M40 61V26" stroke="#28593D" stroke-width="2.2"/><path d="M40 48c-8 0-14-5-14-12 8 0 14 5 14 12Z" fill="#5CA67B" stroke="#28593D" stroke-width="1.8"/><path d="M40 44c8 0 14-5 14-12-8 0-14 5-14 12Z" fill="#3E8E63" stroke="#28593D" stroke-width="1.8"/><circle cx="40" cy="20" r="13" fill="#F4B942" stroke="#9C6B14" stroke-width="1.8"/><circle cx="40" cy="20" r="6" fill="#734726"/></svg>`
};

const MEMORY_SVGS = [
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22v-9"/><path d="M12 13c-3 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z"/><path d="M12 13c3 0 6-2.5 6-6-3.5 0-6 2.5 6 6Z"/></svg>`,
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`,
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
];

let currentUserRole = localStorage.getItem('user_role') || null;
let catalogOffset = 0; // Untuk rotasi harian / manual

let gameData = {
  coins: 50,
  xp: 0,
  happy: 80,
  hunger: 70,
  lastStatTick: null,
  streak: 0,
  lastLitDate: null,
  checkinKila: null,
  checkinAle: null,
  ownedFurniture: [],
  equippedSlots: { left: null, right: null, hanging: null, floor: null },
  photos: [],
  flowerGrowth: 0,
  harvestCount: 0,
  lastWaterDate: null,
  lastSunDate: null,
  activeQuiz: DEFAULT_QUIZZES[0],
  quizAnsKila: null,
  quizAnsAle: null,
  quizRewarded: false,
  customQuizzes: [],
  activeQuest: DEFAULT_QUESTS[0],
  questCompleted: false,
  questStatus: 'idle',
  questProof: '',
  questSubmittedBy: null,
  customQuests: []
};

let timerInterval = null;
let syncInterval = null;
let isSaving = false;

// --- PENURUNAN STATUS MOCHI SEIRING WAKTU ---
// Setiap 15 menit: kenyang turun 1, suasana hati turun 1 (turun 2 kalau Mochi lapar < 30%).
// Dihitung dari timestamp yang tersimpan di cloud, jadi tetap jalan saat aplikasi ditutup
// dan hasilnya sama di HP Kila maupun Ale (tidak turun dua kali).
const STAT_TICK_MS = 15 * 60 * 1000;
const STAT_MIN_HUNGER = 5;
const STAT_MIN_HAPPY = 10;

function applyStatDecay() {
  const now = Date.now();
  if (!gameData.lastStatTick) {
    gameData.lastStatTick = now;
    return true; // simpan timestamp awal
  }
  const ticks = Math.floor((now - gameData.lastStatTick) / STAT_TICK_MS);
  if (ticks <= 0) return false;

  for (let i = 0; i < ticks; i++) {
    gameData.hunger = Math.max(STAT_MIN_HUNGER, gameData.hunger - 1);
    const happyDrop = gameData.hunger < 30 ? 2 : 1;
    gameData.happy = Math.max(STAT_MIN_HAPPY, gameData.happy - happyDrop);
  }
  gameData.lastStatTick += ticks * STAT_TICK_MS;
  return true;
}

// --- SINKRONISASI REAL-TIME KE FIREBASE ---
async function loadCloudData() {
  if (isSaving) return;
  try {
    const res = await fetch(FIREBASE_DB_URL);
    const cloudData = await res.json();
    
    if (cloudData) {
      gameData = {
        coins: cloudData.coins ?? 50,
        xp: cloudData.xp ?? 0,
        happy: cloudData.happy ?? 80,
        hunger: cloudData.hunger ?? 70,
        lastStatTick: cloudData.lastStatTick ?? null,
        streak: cloudData.streak ?? 0,
        lastLitDate: cloudData.lastLitDate ?? null,
        checkinKila: cloudData.checkinKila ?? null,
        checkinAle: cloudData.checkinAle ?? null,
        ownedFurniture: Array.isArray(cloudData.ownedFurniture) ? cloudData.ownedFurniture : [],
        equippedSlots: cloudData.equippedSlots || { left: null, right: null, hanging: null, floor: null },
        photos: Array.isArray(cloudData.photos) ? cloudData.photos : [],
        flowerGrowth: cloudData.flowerGrowth ?? 0,
        harvestCount: cloudData.harvestCount ?? 0,
        lastWaterDate: cloudData.lastWaterDate ?? null,
        lastSunDate: cloudData.lastSunDate ?? null,
        activeQuiz: cloudData.activeQuiz || DEFAULT_QUIZZES[0],
        quizAnsKila: cloudData.quizAnsKila ?? null,
        quizAnsAle: cloudData.quizAnsAle ?? null,
        quizRewarded: cloudData.quizRewarded ?? false,
        customQuizzes: Array.isArray(cloudData.customQuizzes) ? cloudData.customQuizzes : [],
        activeQuest: cloudData.activeQuest || DEFAULT_QUESTS[0],
        questCompleted: cloudData.questCompleted ?? false,
        questStatus: cloudData.questStatus ?? 'idle',
        questProof: cloudData.questProof ?? '',
        questSubmittedBy: cloudData.questSubmittedBy ?? null,
        customQuests: Array.isArray(cloudData.customQuests) ? cloudData.customQuests : []
      };
      if (applyStatDecay()) {
        await saveData(); // saveData sudah memanggil renderUI
      } else {
        renderUI();
      }
    } else {
      await saveData();
    }
  } catch (err) {
    console.log("Gagal memuat data cloud:", err);
  }
}

async function saveData() {
  isSaving = true;
  renderUI();
  try {
    await fetch(FIREBASE_DB_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gameData)
    });
  } catch (err) {
    console.log("Gagal menyimpan ke cloud:", err);
  } finally {
    isSaving = false;
  }
}

function sendDiscordNotif(judul, deskripsi) {
  if (!DISCORD_WEBHOOK_URL) return;
  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{
        title: judul,
        description: deskripsi,
        color: 14248771,
        footer: { text: "Cozy Cottage • Live Update" }
      }]
    })
  }).catch(err => console.log("Notif Discord dilewati:", err));
}

// --- LOGIN IDENTITAS ---
function checkLogin() {
  const pName = document.getElementById('partner-name').value.trim().toLowerCase();
  const dateVal = document.getElementById('anniversary-date').value;

  let detectedRole = null;
  if (AUTH_CONFIG.kilaNames.includes(pName)) detectedRole = 'kila';
  else if (AUTH_CONFIG.aleNames.includes(pName)) detectedRole = 'ale';

  if (detectedRole && dateVal === AUTH_CONFIG.anniversaryDate) {
    currentUserRole = detectedRole;
    localStorage.setItem('is_logged_in', 'true');
    localStorage.setItem('user_role', detectedRole);
    document.getElementById('login-error').classList.add('hidden');
    
    const displayName = detectedRole === 'kila' ? 'Kila' : 'Ale';
    sendDiscordNotif("Masuk ke Cozy Cottage", `**${displayName}** baru saja membuka ruang virtual.`);
    showAppScreen();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
}

async function showAppScreen() {
  document.getElementById('login-layer').classList.add('hidden');
  document.getElementById('app-layer').classList.remove('hidden');

  const welcomeLabel = document.getElementById('welcome-user-label');
  if (welcomeLabel) {
    welcomeLabel.innerText = currentUserRole === 'kila' ? 'Halo, Kila' : 'Halo, Ale';
  }
  
  startRelationshipTimer();
  initMemoryGame();
  
  await loadCloudData();
  if (syncInterval) clearInterval(syncInterval);
  syncInterval = setInterval(loadCloudData, 3000);
}

function logout() {
  localStorage.removeItem('is_logged_in');
  localStorage.removeItem('user_role');
  if (timerInterval) clearInterval(timerInterval);
  if (syncInterval) clearInterval(syncInterval);
  document.getElementById('app-layer').classList.add('hidden');
  document.getElementById('login-layer').classList.remove('hidden');
}

// --- COUNTER DURASI BERSAMA ---
function startRelationshipTimer() {
  const startDate = new Date(AUTH_CONFIG.anniversaryDate);
  function updateTimer() {
    const now = new Date();
    const diffTime = Math.abs(now - startDate);
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffTime / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffTime / (1000 * 60)) % 60);
    const seconds = Math.floor((diffTime / 1000) % 60);

    const timerEl = document.getElementById('relationship-timer');
    if (timerEl) {
      timerEl.innerText = `${days} Hari ${hours} Jam ${minutes} Mnt ${seconds} Dtk`;
    }
  }
  updateTimer();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
}

// --- KATALOG FURNITUR HARIAN & SISTEM PASANG ---
function getTodaysCatalog() {
  const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) + catalogOffset;
  const slots = ["left", "right", "hanging", "floor"];
  return slots.map(slotName => {
    const itemsInSlot = FURNITURE_CATALOG.filter(f => f.slot === slotName);
    return itemsInSlot[dayNumber % itemsInSlot.length];
  });
}

function rotateShopCatalog() {
  catalogOffset++;
  renderShopAndRoom();
}

async function handleFurnitureAction(itemId) {
  await loadCloudData();
  const item = FURNITURE_CATALOG.find(f => f.id === itemId);
  if (!item) return;

  if (!Array.isArray(gameData.ownedFurniture)) gameData.ownedFurniture = [];
  if (!gameData.equippedSlots) gameData.equippedSlots = { left: null, right: null, hanging: null, floor: null };

  const isOwned = gameData.ownedFurniture.includes(itemId);

  if (!isOwned) {
    if (gameData.coins < item.price) {
      showBubble("Koin belum mencukupi");
      return;
    }
    gameData.coins -= item.price;
    gameData.ownedFurniture.push(itemId);
    gameData.equippedSlots[item.slot] = itemId;
    showBubble(`${item.name} terpasang!`);
    triggerCatReaction(['Terpasang']);
    sendDiscordNotif("Furnitur Baru Dibeli", `Membeli dan memasang **${item.name}** di dalam kamar.`);
  } else {
    // Jika sudah dimiliki tapi belum terpasang di slot tersebut, langsung pasang
    gameData.equippedSlots[item.slot] = itemId;
    showBubble(`Mengganti ke ${item.name}`);
    triggerCatReaction(['Diganti']);
  }

  await saveData();
}

function renderShopAndRoom() {
  // 1. Render 4 Slot Furnitur di dalam Kamar
  const slots = ["left", "right", "hanging", "floor"];
  slots.forEach(slotName => {
    const slotEl = document.getElementById(`slot-${slotName}`);
    const equippedId = gameData.equippedSlots ? gameData.equippedSlots[slotName] : null;
    // Hanya render ulang & animasikan jika furnitur di slot ini berubah
    if ((slotEl.dataset.item || '') === (equippedId || '')) return;
    slotEl.dataset.item = equippedId || '';
    if (equippedId) {
      const itemObj = FURNITURE_CATALOG.find(f => f.id === equippedId);
      slotEl.innerHTML = itemObj ? itemObj.roomSvg : '';
      slotEl.classList.remove('pop-in');
      void slotEl.offsetWidth;
      slotEl.classList.add('pop-in');
    } else {
      slotEl.innerHTML = '';
    }
  });

  // 2. Render Daftar Katalog Hari Ini
  const dateLabel = document.getElementById('daily-catalog-date');
  if (dateLabel) {
    const todayFormatted = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    dateLabel.innerText = catalogOffset === 0 ? `Edisi ${todayFormatted}` : `Katalog Pilihan #${catalogOffset + 1}`;
  }

  const listEl = document.getElementById('dynamic-shop-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  const todaysItems = getTodaysCatalog();
  todaysItems.forEach(item => {
    const isOwned = Array.isArray(gameData.ownedFurniture) && gameData.ownedFurniture.includes(item.id);
    const isEquipped = gameData.equippedSlots && gameData.equippedSlots[item.slot] === item.id;

    let btnClass = 'buy-btn';
    let btnText = `${item.price} Koin`;
    let disabledAttr = '';

    if (isEquipped) {
      btnClass = 'buy-btn equipped';
      btnText = 'Terpasang';
      disabledAttr = 'disabled';
    } else if (isOwned) {
      btnClass = 'buy-btn equip-ready';
      btnText = 'Pasang';
    }

    const row = document.createElement('div');
    row.className = 'shop-item';
    row.innerHTML = `
      <div class="shop-info">
        <div class="shop-svg-icon">${item.iconSvg}</div>
        <div>
          <strong>${item.name}</strong>
          <small>${item.desc}</small>
        </div>
      </div>
      <button class="${btnClass}" ${disabledAttr} onclick="handleFurnitureAction('${item.id}')">${btnText}</button>
    `;
    listEl.appendChild(row);
  });
}

// --- DUAL CO-OP CHECK-IN & STREAK ---
// Selisih hari KALENDER (bukan selisih jam), supaya jam check-in tidak memengaruhi hasil
function calendarDayDiff(fromDateStr, to) {
  const a = new Date(fromDateStr);
  const b = new Date(to);
  a.setHours(0, 0, 0, 0);
  b.setHours(0, 0, 0, 0);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

// Streak yang ditampilkan: jadi 0 kalau sudah ada hari yang terlewat
function effectiveStreak() {
  if (!gameData.lastLitDate) return 0;
  const gap = calendarDayDiff(gameData.lastLitDate, new Date());
  return gap <= 1 ? (gameData.streak || 0) : 0;
}

async function doCheckIn() {
  await loadCloudData();
  const today = new Date();
  const todayStr = today.toDateString();

  if (currentUserRole === 'kila') {
    if (gameData.checkinKila === todayStr) return;
    gameData.checkinKila = todayStr;
  } else if (currentUserRole === 'ale') {
    if (gameData.checkinAle === todayStr) return;
    gameData.checkinAle = todayStr;
  }

  const kilaDone = gameData.checkinKila === todayStr;
  const aleDone = gameData.checkinAle === todayStr;

  if (kilaDone && aleDone && gameData.lastLitDate !== todayStr) {
    if (gameData.lastLitDate) {
      const diffDays = calendarDayDiff(gameData.lastLitDate, today);
      gameData.streak = (diffDays === 1) ? (gameData.streak || 0) + 1 : 1;
    } else {
      gameData.streak = 1;
    }

    gameData.lastLitDate = todayStr;
    gameData.coins += 20;
    gameData.xp += 15;

    showBubble(`Streak ${gameData.streak} hari menyala!`);
    triggerCatReaction(['+20 Koin', 'Streak Aktif']);
    sendDiscordNotif(
      "Streak Harian Menyala",
      `Kila & Ale sama-sama sudah check-in hari ini. Streak kalian aktif **${gameData.streak} Hari** berturut-turut (+20 Koin).`
    );
  } else {
    const whoChecked = currentUserRole === 'kila' ? 'Kila' : 'Ale';
    const waitingFor = currentUserRole === 'kila' ? 'Ale' : 'Kila';
    showBubble(`Menunggu ${waitingFor} check-in...`);
    triggerCatReaction(['Tercatat']);
    sendDiscordNotif(
      `${whoChecked} Sudah Check-In`,
      `**${whoChecked}** sudah hadir hari ini. Menunggu **${waitingFor}** untuk menyalakan streak harian.`
    );
  }
  await saveData();
}

// --- KEBUN BUNGA CO-OP ---
async function careFlower() {
  await loadCloudData();
  const todayStr = new Date().toDateString();
  if (gameData.flowerGrowth >= 100) return;

  if (currentUserRole === 'kila') {
    if (gameData.lastWaterDate === todayStr) return;
    gameData.lastWaterDate = todayStr;
    gameData.flowerGrowth = Math.min(100, gameData.flowerGrowth + 25);
    sendDiscordNotif("Tanaman Disiram", `Kila menyiram tanaman bersama. Pertumbuhan saat ini **${gameData.flowerGrowth}%**.`);
  } else if (currentUserRole === 'ale') {
    if (gameData.lastSunDate === todayStr) return;
    gameData.lastSunDate = todayStr;
    gameData.flowerGrowth = Math.min(100, gameData.flowerGrowth + 25);
    sendDiscordNotif("Cahaya Matahari Diberikan", `Ale memberi cahaya matahari untuk tanaman bersama. Pertumbuhan saat ini **${gameData.flowerGrowth}%**.`);
  }

  gameData.xp += 10;
  await saveData();
}

async function harvestFlower() {
  await loadCloudData();
  if (gameData.flowerGrowth < 100) return;

  gameData.flowerGrowth = 0;
  gameData.harvestCount = (gameData.harvestCount || 0) + 1;
  gameData.coins += 40;
  gameData.xp += 25;

  alert("Tanaman mekar sempurna dan berhasil dipanen (+40 Koin).");
  sendDiscordNotif("Panen Bunga Mekar", `Kila & Ale berhasil memanen bunga ke-**${gameData.harvestCount}** dan memperoleh **+40 Koin**.`);
  await saveData();
}

// --- KUIS TEBAK PIKIRAN ---
async function submitQuizAnswer(choice) {
  await loadCloudData();

  if (currentUserRole === 'kila') gameData.quizAnsKila = choice;
  else if (currentUserRole === 'ale') gameData.quizAnsAle = choice;

  if (gameData.quizAnsKila && gameData.quizAnsAle && !gameData.quizRewarded) {
    gameData.quizRewarded = true;
    const isMatch = gameData.quizAnsKila === gameData.quizAnsAle;
    
    if (isMatch) {
      gameData.coins += 25;
      gameData.xp += 15;
      sendDiscordNotif(
        "Jawaban Kuis Cocok",
        `Pertanyaan: *"${gameData.activeQuiz.q}"*\nKila & Ale sama-sama memilih **Pilihan ${choice}** (+25 Koin).`
      );
    } else {
      sendDiscordNotif(
        "Hasil Kuis Tebak Pikiran",
        `Pertanyaan: *"${gameData.activeQuiz.q}"*\nKila memilih **${gameData.quizAnsKila}**, sedangkan Ale memilih **${gameData.quizAnsAle}**.`
      );
    }
  } else {
    const who = currentUserRole === 'kila' ? 'Kila' : 'Ale';
    const partner = currentUserRole === 'kila' ? 'Ale' : 'Kila';
    sendDiscordNotif("Jawaban Kuis Masuk", `**${who}** sudah mengunci jawaban. Giliran **${partner}** menjawab.`);
  }

  await saveData();
}

async function nextRandomQuiz() {
  await loadCloudData();
  const allQuizzes = [...DEFAULT_QUIZZES, ...(gameData.customQuizzes || [])];
  let nextQ = allQuizzes[Math.floor(Math.random() * allQuizzes.length)];
  if (allQuizzes.length > 1) {
    while (nextQ.q === gameData.activeQuiz.q) {
      nextQ = allQuizzes[Math.floor(Math.random() * allQuizzes.length)];
    }
  }

  gameData.activeQuiz = nextQ;
  gameData.quizAnsKila = null;
  gameData.quizAnsAle = null;
  gameData.quizRewarded = false;
  await saveData();
}

async function addCustomQuiz() {
  const qText = document.getElementById('new-q-text').value.trim();
  const optA = document.getElementById('new-q-a').value.trim();
  const optB = document.getElementById('new-q-b').value.trim();

  if (!qText || !optA || !optB) {
    alert("Lengkapi pertanyaan beserta Pilihan A dan B terlebih dahulu.");
    return;
  }

  await loadCloudData();
  const newQuizObj = { q: qText, a: optA, b: optB };
  if (!Array.isArray(gameData.customQuizzes)) gameData.customQuizzes = [];
  gameData.customQuizzes.push(newQuizObj);

  gameData.activeQuiz = newQuizObj;
  gameData.quizAnsKila = null;
  gameData.quizAnsAle = null;
  gameData.quizRewarded = false;

  document.getElementById('new-q-text').value = '';
  document.getElementById('new-q-a').value = '';
  document.getElementById('new-q-b').value = '';

  const author = currentUserRole === 'kila' ? 'Kila' : 'Ale';
  sendDiscordNotif("Pertanyaan Kuis Baru", `**${author}** menambahkan pertanyaan baru:\n> *"${qText}"*`);
  await saveData();
}

// --- TANTANGAN HARIAN ---
function roleName(role) { return role === 'kila' ? 'Kila' : 'Ale'; }
function partnerRole() { return currentUserRole === 'kila' ? 'ale' : 'kila'; }

// Langkah 1: salah satu mengirim bukti bahwa misi sudah dikerjakan
async function submitQuestProof() {
  const inputEl = document.getElementById('quest-proof-input');
  const proof = inputEl.value.trim();
  if (!proof) {
    alert("Tulis dulu singkat apa yang sudah kamu lakukan untuk misi ini.");
    return;
  }

  await loadCloudData();
  if (gameData.questCompleted || gameData.questStatus === 'pending') return;

  gameData.questStatus = 'pending';
  gameData.questProof = proof;
  gameData.questSubmittedBy = currentUserRole;
  inputEl.value = '';

  sendDiscordNotif("Misi Menunggu Persetujuan", `**${roleName(currentUserRole)}** mengirim misi:\n> *"${gameData.activeQuest}"*\nBukti: *"${proof}"*\nMenunggu persetujuan **${roleName(partnerRole())}**.`);
  await saveData();
}

// Langkah 2: pasangan menyetujui, baru koin masuk
async function approveQuest() {
  await loadCloudData();
  if (gameData.questCompleted || gameData.questStatus !== 'pending') return;
  if (gameData.questSubmittedBy === currentUserRole) {
    alert("Misi ini kamu yang kirim, jadi pasanganmu yang perlu menyetujuinya.");
    return;
  }

  gameData.questCompleted = true;
  gameData.questStatus = 'done';
  gameData.coins += 20;
  gameData.xp += 15;

  sendDiscordNotif("Tantangan Harian Selesai", `**${roleName(currentUserRole)}** menyetujui misi dari **${roleName(gameData.questSubmittedBy)}**:\n> *"${gameData.activeQuest}"*\nHadiah **+20 Koin** masuk.`);
  await saveData();
}

async function rejectQuest() {
  await loadCloudData();
  if (gameData.questStatus !== 'pending') return;
  if (gameData.questSubmittedBy === currentUserRole) {
    // pengirim boleh menarik kembali kirimannya
    gameData.questStatus = 'idle';
    gameData.questProof = '';
    gameData.questSubmittedBy = null;
    await saveData();
    return;
  }
  gameData.questStatus = 'idle';
  gameData.questProof = '';
  gameData.questSubmittedBy = null;
  sendDiscordNotif("Misi Belum Sesuai", `**${roleName(currentUserRole)}** meminta misi dikerjakan lagi:\n> *"${gameData.activeQuest}"*`);
  await saveData();
}

async function nextRandomQuest() {
  await loadCloudData();
  const allQuests = [...DEFAULT_QUESTS, ...(gameData.customQuests || [])];
  let nextMisi = allQuests[Math.floor(Math.random() * allQuests.length)];
  if (allQuests.length > 1) {
    while (nextMisi === gameData.activeQuest) {
      nextMisi = allQuests[Math.floor(Math.random() * allQuests.length)];
    }
  }

  gameData.activeQuest = nextMisi;
  gameData.questCompleted = false;
  gameData.questStatus = 'idle';
  gameData.questProof = '';
  gameData.questSubmittedBy = null;
  await saveData();
}

async function addCustomQuest() {
  const inputEl = document.getElementById('new-quest-input');
  const questText = inputEl.value.trim();
  if (!questText) return;

  await loadCloudData();
  if (!Array.isArray(gameData.customQuests)) gameData.customQuests = [];
  gameData.customQuests.push(questText);

  gameData.activeQuest = questText;
  gameData.questCompleted = false;
  gameData.questStatus = 'idle';
  gameData.questProof = '';
  gameData.questSubmittedBy = null;
  inputEl.value = '';

  const author = currentUserRole === 'kila' ? 'Kila' : 'Ale';
  sendDiscordNotif("Tantangan Baru", `**${author}** membuat misi baru:\n> *"${questText}"*`);
  await saveData();
}

// --- INTERAKSI KUCING ---
function moveCatToClick(event) {
  const stage = document.getElementById('room-stage');
  const walker = document.getElementById('cat-walker');
  const rect = stage.getBoundingClientRect();
  let clickX = event.clientX - rect.left;
  clickX = Math.max(65, Math.min(rect.width - 65, clickX));
  walker.style.left = clickX + 'px';
  showBubble("Tap tap...");
}

function triggerCatReaction(labels) {
  const svg = document.getElementById('mochi-svg');
  const eyesNormal = document.getElementById('cat-eyes-normal');
  const eyesHappy = document.getElementById('cat-eyes-happy');

  eyesNormal.classList.add('hidden');
  eyesHappy.classList.remove('hidden');
  svg.classList.remove('cat-jump');
  void svg.offsetWidth;
  svg.classList.add('cat-jump');

  const area = document.getElementById('particle-area');
  labels.forEach((text, i) => {
    const p = document.createElement('span');
    p.className = 'floating-particle';
    p.innerText = text;
    p.style.setProperty('--tx', `${(i - 0.5) * 45}px`);
    area.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  });

  setTimeout(() => {
    eyesHappy.classList.add('hidden');
    eyesNormal.classList.remove('hidden');
  }, 1500);
}

// --- RENDER TAMPILAN UI ---
function renderUI() {
  document.getElementById('coin-count').innerText = gameData.coins;

  const todayStr = new Date().toDateString();
  const kilaDone = gameData.checkinKila === todayStr;
  const aleDone = gameData.checkinAle === todayStr;

  const statusKilaEl = document.getElementById('status-kila');
  const statusAleEl = document.getElementById('status-ale');
  if (statusKilaEl) {
    statusKilaEl.innerText = kilaDone ? 'Kila: Hadir' : 'Kila: Menunggu';
    statusKilaEl.className = kilaDone ? 'user-chip checked' : 'user-chip';
  }
  if (statusAleEl) {
    statusAleEl.innerText = aleDone ? 'Ale: Hadir' : 'Ale: Menunggu';
    statusAleEl.className = aleDone ? 'user-chip checked' : 'user-chip';
  }

  const streakPill = document.getElementById('streak-pill');
  if (streakPill) {
    const flameIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
    if (kilaDone && aleDone) {
      streakPill.className = 'streak-pill lit';
      streakPill.innerHTML = `${flameIcon} <span id="streak-count">${effectiveStreak()}</span> Hari Aktif`;
    } else {
      streakPill.className = 'streak-pill unlit';
      streakPill.innerHTML = `${flameIcon} <span id="streak-count">${effectiveStreak()}</span> Hari`;
    }
  }

  const checkinBtn = document.getElementById('checkin-btn');
  const iAmDone = (currentUserRole === 'kila' && kilaDone) || (currentUserRole === 'ale' && aleDone);
  if (checkinBtn) {
    if (kilaDone && aleDone) {
      checkinBtn.innerText = 'Streak Hari Ini Aktif';
      checkinBtn.disabled = true;
    } else if (iAmDone) {
      const partnerName = currentUserRole === 'kila' ? 'Ale' : 'Kila';
      checkinBtn.innerText = `Menunggu ${partnerName}`;
      checkinBtn.disabled = true;
    } else {
      checkinBtn.innerText = 'Check-In Hari Ini';
      checkinBtn.disabled = false;
    }
  }
  
  const level = Math.floor(gameData.xp / 50) + 1;
  document.getElementById('pet-level').innerText = level;
  
  const title = document.getElementById('pet-title');
  if (level >= 5) title.innerText = 'Super Mochi';
  else if (level >= 3) title.innerText = 'Playful Mochi';
  else title.innerText = 'Baby Mochi';

  document.getElementById('happy-val').innerText = gameData.happy + '%';
  document.getElementById('happy-bar').style.width = gameData.happy + '%';
  document.getElementById('hunger-val').innerText = gameData.hunger + '%';
  document.getElementById('hunger-bar').style.width = gameData.hunger + '%';

  // Render Furnitur Kamar & Katalog Harian
  renderShopAndRoom();

  // Render Kebun Bunga SVG
  document.getElementById('harvest-count').innerText = gameData.harvestCount || 0;
  const growth = gameData.flowerGrowth || 0;
  document.getElementById('flower-bar').style.width = growth + '%';
  
  const flowerIllus = document.getElementById('flower-illustration');
  const flowerLabel = document.getElementById('flower-stage-text');
  if (growth >= 100) {
    flowerIllus.innerHTML = SVG_ASSETS.flowerStage4;
    flowerLabel.innerText = `Tahap 4/4: Mekar Sempurna (${growth}/100 Poin)`;
  } else if (growth >= 50) {
    flowerIllus.innerHTML = SVG_ASSETS.flowerStage3;
    flowerLabel.innerText = `Tahap 3/4: Kuncup Bunga (${growth}/100 Poin)`;
  } else if (growth >= 25) {
    flowerIllus.innerHTML = SVG_ASSETS.flowerStage2;
    flowerLabel.innerText = `Tahap 2/4: Tunas Daun (${growth}/100 Poin)`;
  } else {
    flowerIllus.innerHTML = SVG_ASSETS.flowerStage1;
    flowerLabel.innerText = `Tahap 1/4: Bibit Kecil (${growth}/100 Poin)`;
  }

  const wateredToday = gameData.lastWaterDate === todayStr;
  const sunnedToday = gameData.lastSunDate === todayStr;
  const waterChip = document.getElementById('water-status');
  const sunChip = document.getElementById('sun-status');
  waterChip.innerText = wateredToday ? 'Air (Kila): Sudah' : 'Air (Kila): Belum';
  waterChip.className = wateredToday ? 'user-chip checked' : 'user-chip';
  sunChip.innerText = sunnedToday ? 'Cahaya (Ale): Sudah' : 'Cahaya (Ale): Belum';
  sunChip.className = sunnedToday ? 'user-chip checked' : 'user-chip';

  const careBtn = document.getElementById('care-flower-btn');
  const harvestBtn = document.getElementById('harvest-flower-btn');
  if (growth >= 100) {
    careBtn.classList.add('hidden');
    harvestBtn.classList.remove('hidden');
  } else {
    careBtn.classList.remove('hidden');
    harvestBtn.classList.add('hidden');
    if (currentUserRole === 'kila') {
      careBtn.innerText = wateredToday ? 'Sudah Disiram Hari Ini' : 'Siram Tanaman (Tugas Kila)';
      careBtn.disabled = wateredToday;
    } else {
      careBtn.innerText = sunnedToday ? 'Sudah Dijemur Hari Ini' : 'Beri Cahaya Matahari (Tugas Ale)';
      careBtn.disabled = sunnedToday;
    }
  }

  // Render Kuis
  if (gameData.activeQuiz) {
    document.getElementById('quiz-question').innerText = gameData.activeQuiz.q;
    const btnA = document.getElementById('quiz-opt-a');
    const btnB = document.getElementById('quiz-opt-b');
    btnA.innerText = gameData.activeQuiz.a;
    btnB.innerText = gameData.activeQuiz.b;

    const myAns = currentUserRole === 'kila' ? gameData.quizAnsKila : gameData.quizAnsAle;
    btnA.className = myAns === 'A' ? 'quiz-opt-btn selected' : 'quiz-opt-btn';
    btnB.className = myAns === 'B' ? 'quiz-opt-btn selected' : 'quiz-opt-btn';

    const resBox = document.getElementById('quiz-result-box');
    if (gameData.quizAnsKila && gameData.quizAnsAle) {
      const textKila = gameData.quizAnsKila === 'A' ? gameData.activeQuiz.a : gameData.activeQuiz.b;
      const textAle = gameData.quizAnsAle === 'A' ? gameData.activeQuiz.a : gameData.activeQuiz.b;
      if (gameData.quizAnsKila === gameData.quizAnsAle) {
        resBox.innerHTML = `<b>Cocok!</b> Kalian berdua sama-sama memilih: <b>${textKila}</b> (+25 Koin)`;
      } else {
        resBox.innerHTML = `<b>Berbeda:</b> Kila memilih <b>${textKila}</b>, sedangkan Ale memilih <b>${textAle}</b>`;
      }
    } else if (gameData.quizAnsKila) {
      resBox.innerText = "Kila sudah menjawab. Menunggu pilihan Ale...";
    } else if (gameData.quizAnsAle) {
      resBox.innerText = "Ale sudah menjawab. Menunggu pilihan Kila...";
    } else {
      resBox.innerText = "Belum ada yang menjawab. Pilih jawabanmu secara terpisah.";
    }
  }

  // Render Tantangan Harian
  document.getElementById('quest-text').innerText = gameData.activeQuest || DEFAULT_QUESTS[0];
  const submitBox = document.getElementById('quest-submit-box');
  const reviewBox = document.getElementById('quest-review-box');
  const reviewText = document.getElementById('quest-review-text');
  const reviewActions = document.getElementById('quest-review-actions');
  const stateChip = document.getElementById('quest-state-chip');
  const status = gameData.questCompleted ? 'done' : (gameData.questStatus || 'idle');

  submitBox.classList.toggle('hidden', status !== 'idle');
  reviewBox.classList.toggle('hidden', status !== 'pending');
  stateChip.classList.toggle('checked', status === 'done');

  if (status === 'done') {
    stateChip.innerText = 'Misi Selesai';
  } else if (status === 'pending') {
    const mine = gameData.questSubmittedBy === currentUserRole;
    const who = roleName(gameData.questSubmittedBy);
    stateChip.innerText = 'Menunggu persetujuan';
    reviewText.innerText = mine
      ? `Kamu sudah mengirim: "${gameData.questProof}". Menunggu ${roleName(partnerRole())} menyetujui.`
      : `${who} mengirim: "${gameData.questProof}". Sudah sesuai?`;
    reviewActions.innerHTML = mine
      ? `<button class="secondary-btn" onclick="rejectQuest()">Tarik Kembali</button>`
      : `<button class="checkin-btn" onclick="approveQuest()">Setujui (+20 Koin)</button><button class="secondary-btn" onclick="rejectQuest()">Belum Sesuai</button>`;
  } else {
    stateChip.innerText = 'Belum dikerjakan';
  }

  renderGallery();
}

function showBubble(msg) {
  const bubble = document.getElementById('pet-bubble');
  bubble.innerText = msg;
  bubble.classList.remove('hidden');
  setTimeout(() => bubble.classList.add('hidden'), 2400);
}

function petAction(type, event) {
  if (event) event.stopPropagation();
  applyStatDecay(); // pastikan aksi dihitung dari nilai terbaru
  const oldLevel = Math.floor(gameData.xp / 50) + 1;

  if (type === 'pet') {
    gameData.happy = Math.min(100, gameData.happy + 5);
    gameData.xp += 5;
    const quotes = ["Purrr... senang sekali", "Jangan lupa istirahat ya", "Meow, peluk hangat", "Terima kasih sudah mampir"];
    showBubble(quotes[Math.floor(Math.random() * quotes.length)]);
    triggerCatReaction(['+5 Hati']);
  } else if (type === 'feed') {
    if (gameData.coins < 10) {
      showBubble("Koin kurang, main mini-game dulu ya");
      return;
    }
    gameData.coins -= 10;
    gameData.hunger = Math.min(100, gameData.hunger + 25);
    gameData.xp += 15;
    showBubble("Ikan segarnya enak sekali");
    triggerCatReaction(['+25 Kenyang']);
    sendDiscordNotif("Mochi Diberi Makan", "Kucing virtual kalian baru saja makan ikan segar.");
  } else if (type === 'play') {
    gameData.happy = Math.min(100, gameData.happy + 15);
    gameData.hunger = Math.max(0, gameData.hunger - 10);
    gameData.xp += 10;
    showBubble("Asyik bermain bersama");
    triggerCatReaction(['+15 Hati']);
  }

  const newLevel = Math.floor(gameData.xp / 50) + 1;
  if (newLevel > oldLevel) {
    sendDiscordNotif("Mochi Naik Level", `Mochi sekarang naik ke **Level ${newLevel}**.`);
  }
  saveData();
}

// --- NAVIGASI HALAMAN ---
function switchPage(pageName, btnEl) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  document.getElementById(`page-${pageName}`).classList.remove('hidden');
  btnEl.classList.add('active');
  // Langsung ke atas halaman supaya tidak perlu scroll di HP
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchArcadeGame(gameName, btnEl) {
  document.getElementById('arcade-catch').classList.add('hidden');
  document.getElementById('arcade-memory').classList.add('hidden');
  document.querySelectorAll('.tab-pill').forEach(el => el.classList.remove('active'));
  document.getElementById(`arcade-${gameName}`).classList.remove('hidden');
  btnEl.classList.add('active');
  btnEl.classList.remove('tab-pop');
  void btnEl.offsetWidth;
  btnEl.classList.add('tab-pop');
}

// --- GAME 1: TANGKAP IKAN (SVG) ---
let catchInterval = null;
let spawnInterval = null;
let catchScore = 0;
let catchTimeLeft = 30;
let isCatchPlaying = false;

function moveBasket(e) {
  if (!isCatchPlaying) return;
  const arena = document.getElementById('catch-arena');
  const player = document.getElementById('catch-player');
  const rect = arena.getBoundingClientRect();
  let x = Math.max(30, Math.min(rect.width - 30, e.clientX - rect.left));
  player.style.left = x + 'px';
}

function moveBasketTouch(e) {
  if (!isCatchPlaying || !e.touches[0]) return;
  const arena = document.getElementById('catch-arena');
  const player = document.getElementById('catch-player');
  const rect = arena.getBoundingClientRect();
  let x = Math.max(30, Math.min(rect.width - 30, e.touches[0].clientX - rect.left));
  player.style.left = x + 'px';
}

function startCatchGame() {
  if (isCatchPlaying) return;
  isCatchPlaying = true;
  catchScore = 0;
  catchTimeLeft = 30;
  document.getElementById('catch-score').innerText = catchScore;
  document.getElementById('catch-timer').innerText = catchTimeLeft;
  document.getElementById('start-catch-btn').disabled = true;

  const arena = document.getElementById('catch-arena');
  arena.querySelectorAll('.falling-item').forEach(el => el.remove());

  catchInterval = setInterval(() => {
    catchTimeLeft--;
    document.getElementById('catch-timer').innerText = catchTimeLeft;
    if (catchTimeLeft <= 0) endCatchGame();
  }, 1000);

  spawnInterval = setInterval(spawnFallingItem, 650);
}

function spawnFallingItem() {
  if (!isCatchPlaying) return;
  const arena = document.getElementById('catch-arena');
  const player = document.getElementById('catch-player');

  const items = [
    { svg: SVG_ASSETS.fish, points: 5 },
    { svg: SVG_ASSETS.fish, points: 5 },
    { svg: SVG_ASSETS.star, points: 10 },
    { svg: SVG_ASSETS.cactus, points: -10 }
  ];
  const chosen = items[Math.floor(Math.random() * items.length)];

  const el = document.createElement('div');
  el.className = 'falling-item';
  el.innerHTML = chosen.svg;
  el.style.left = (Math.random() * 85 + 7) + '%';
  arena.appendChild(el);

  let posY = -20;
  const fallLoop = setInterval(() => {
    if (!isCatchPlaying) {
      clearInterval(fallLoop);
      el.remove();
      return;
    }
    posY += 5;
    el.style.top = posY + 'px';

    const itemRect = el.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    if (
      itemRect.bottom >= playerRect.top &&
      itemRect.top <= playerRect.bottom &&
      itemRect.right >= playerRect.left &&
      itemRect.left <= playerRect.right
    ) {
      catchScore = Math.max(0, catchScore + chosen.points);
      document.getElementById('catch-score').innerText = catchScore;
      clearInterval(fallLoop);
      el.remove();
    } else if (posY > 310) {
      clearInterval(fallLoop);
      el.remove();
    }
  }, 25);
}

function endCatchGame() {
  isCatchPlaying = false;
  clearInterval(catchInterval);
  clearInterval(spawnInterval);
  document.getElementById('start-catch-btn').disabled = false;

  const earnedCoins = Math.max(10, Math.floor(catchScore / 2));
  gameData.coins += earnedCoins;
  gameData.xp += 15;
  saveData();

  alert(`Waktu habis! Skor akhir: ${catchScore}\nKamu memperoleh +${earnedCoins} Koin.`);
  sendDiscordNotif("Permainan Tangkap Ikan", `Selesai bermain dengan skor **${catchScore}** dan memperoleh **+${earnedCoins} Koin**.`);
}

// --- GAME 2: KARTU MEMORI (SVG) ---
let cards = [];
let flippedCards = [];
let matchedCount = 0;

function initMemoryGame() {
  const grid = document.getElementById('memory-grid');
  grid.innerHTML = '';
  flippedCards = [];
  matchedCount = 0;

  const deck = MEMORY_SVGS.map((svg, idx) => ({ id: idx, svg }));
  cards = [...deck, ...deck].sort(() => Math.random() - 0.5);

  cards.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'mem-card';
    card.dataset.cardId = item.id;
    card.dataset.svg = item.svg;
    card.innerHTML = `<span style="font-size:16px;font-weight:700;">•</span>`;
    card.onclick = () => flipCard(card);
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) return;

  card.classList.add('flipped');
  card.innerHTML = card.dataset.svg;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    const [c1, c2] = flippedCards;
    if (c1.dataset.cardId === c2.dataset.cardId) {
      c1.classList.add('matched');
      c2.classList.add('matched');
      flippedCards = [];
      matchedCount += 2;

      if (matchedCount === cards.length) {
        gameData.coins += 30;
        gameData.xp += 20;
        showBubble("Semua kartu cocok (+30 Koin)");
        sendDiscordNotif("Kartu Memori Selesai", "Berhasil mencocokkan semua kartu dan memperoleh **+30 Koin**.");
        saveData();
      }
    } else {
      setTimeout(() => {
        c1.classList.remove('flipped');
        c2.classList.remove('flipped');
        c1.innerHTML = `<span style="font-size:16px;font-weight:700;">•</span>`;
        c2.innerHTML = `<span style="font-size:16px;font-weight:700;">•</span>`;
        flippedCards = [];
      }, 700);
    }
  }
}

// --- GALERI POLAROID ---
function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const captionInput = document.getElementById('photo-caption');
  const caption = captionInput.value.trim() || new Date().toLocaleDateString('id-ID');

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const maxWidth = 350;
      const scale = maxWidth / img.width;
      canvas.width = maxWidth;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
      if (!Array.isArray(gameData.photos)) gameData.photos = [];
      gameData.photos.unshift({ src: compressedDataUrl, caption: caption });
      captionInput.value = '';
      saveData();
      showBubble("Foto tersimpan di album");
      sendDiscordNotif("Foto Baru di Album", `Foto baru ditambahkan ke Album Polaroid:\n> *"${caption}"*`);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderGallery() {
  const grid = document.getElementById('polaroid-grid');
  grid.innerHTML = '';
  if (!Array.isArray(gameData.photos)) return;

  gameData.photos.forEach((photo, index) => {
    const card = document.createElement('div');
    card.className = 'polaroid-card';
    card.innerHTML = `
      <button class="del-photo" onclick="deletePhoto(${index})">✕</button>
      <img src="${photo.src}" alt="Kenangan">
      <p>${photo.caption}</p>
    `;
    grid.appendChild(card);
  });
}

function deletePhoto(index) {
  gameData.photos.splice(index, 1);
  saveData();
}

window.onload = function() {
  if (localStorage.getItem('is_logged_in') === 'true' && localStorage.getItem('user_role')) {
    currentUserRole = localStorage.getItem('user_role');
    showAppScreen();
  }
};