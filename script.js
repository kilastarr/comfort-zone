// =================================================================
// ⚙️ PENGATURAN LOGIN & DISCORD WEBHOOK (UBAH DI SINI)
// =================================================================
const AUTH_CONFIG = {
  partnerNames: ["ale", "jalal", "sayang"], // Gunakan huruf kecil semua
  anniversaryDate: "2026-06-06" // Format YYYY-MM-DD
};

// Tempel URL Webhook Discord kamu di dalam tanda kutip di bawah ini:
const DISCORD_WEBHOOK_URL = "TEMPEL_URL_WEBHOOK_DISCORD_KAMU_DI_SINI";

// =================================================================

let gameData = JSON.parse(localStorage.getItem('cozy_space_data')) || {
  coins: 50,
  xp: 0,
  happy: 80,
  hunger: 70,
  decor: { plant: false, lamp: false, star: false },
  photos: []
};

function saveData() {
  localStorage.setItem('cozy_space_data', JSON.stringify(gameData));
  renderUI();
}

function sendDiscordNotif(judul, deskripsi) {
  if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes("TEMPEL_URL")) return;

  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{
        title: judul,
        description: deskripsi,
        color: 3654813,
        footer: { text: "Cozy Space Live Update 🌿💙" }
      }]
    })
  }).catch(err => console.log("Notif Discord dilewati:", err));
}

function checkLogin() {
  const pName = document.getElementById('partner-name').value.trim().toLowerCase();
  const dateVal = document.getElementById('anniversary-date').value;

  if (AUTH_CONFIG.partnerNames.includes(pName) && dateVal === AUTH_CONFIG.anniversaryDate) {
    localStorage.setItem('is_logged_in', 'true');
    document.getElementById('login-error').classList.add('hidden');
    sendDiscordNotif("🔑 Login ke Cozy Space!", `**${pName.toUpperCase()}** baru saja masuk ke ruang virtual kalian! 🏡✨`);
    showAppScreen();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
}

function showAppScreen() {
  document.getElementById('login-layer').classList.add('hidden');
  document.getElementById('app-layer').classList.remove('hidden');
  updateDayNightCycle();
  renderUI();
  initMemoryGame();
}

function logout() {
  localStorage.removeItem('is_logged_in');
  document.getElementById('app-layer').classList.add('hidden');
  document.getElementById('login-layer').classList.remove('hidden');
}

function updateDayNightCycle() {
  const hour = new Date().getHours();
  const stage = document.getElementById('room-stage');
  const celestial = document.getElementById('sky-celestial');

  if (hour >= 6 && hour < 18) {
    stage.classList.add('day-mode');
    stage.classList.remove('night-mode');
    celestial.className = 'sun';
  } else {
    stage.classList.add('night-mode');
    stage.classList.remove('day-mode');
    celestial.className = 'moon';
  }
}

// --- EKSPRESI WAJAH KUCING OTOMATIS ---
function getBaseCatEmoji(level) {
  if (gameData.hunger < 30) return '😿'; // Sedih kalau lapar
  if (gameData.happy < 40) return '😾'; // Cemberut kalau bosan
  if (level >= 5) return '🦁';
  if (level >= 3) return '😸';
  return '🐱';
}

function triggerCatReaction(tempEmoji, particleIcons) {
  const avatar = document.getElementById('pet-avatar');
  const level = Math.floor(gameData.xp / 50) + 1;

  // Ubah ekspresi wajah sementara & lompat senang
  avatar.innerText = tempEmoji;
  avatar.classList.remove('idle-anim');
  void avatar.offsetWidth; // reset animasi
  avatar.classList.add('jump-anim');

  // Munculkan partikel hati/bintang melayang
  const area = document.getElementById('particle-area');
  particleIcons.forEach((icon, i) => {
    const p = document.createElement('span');
    p.className = 'floating-particle';
    p.innerText = icon;
    p.style.setProperty('--tx', `${(i - 1) * 28}px`);
    area.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  });

  // Kembalikan ke ekspresi normal setelah 1.4 detik
  setTimeout(() => {
    avatar.classList.remove('jump-anim');
    avatar.classList.add('idle-anim');
    avatar.innerText = getBaseCatEmoji(level);
  }, 1400);
}

function renderUI() {
  document.getElementById('coin-count').innerText = gameData.coins;
  
  const level = Math.floor(gameData.xp / 50) + 1;
  document.getElementById('pet-level').innerText = level;
  
  const avatar = document.getElementById('pet-avatar');
  const title = document.getElementById('pet-title');
  avatar.innerText = getBaseCatEmoji(level);

  if (level >= 5) title.innerText = 'King Cat 👑';
  else if (level >= 3) title.innerText = 'Happy Cat 🌿';
  else title.innerText = 'Little Kitten 🐾';

  document.getElementById('happy-val').innerText = gameData.happy + '%';
  document.getElementById('happy-bar').style.width = gameData.happy + '%';
  document.getElementById('hunger-val').innerText = gameData.hunger + '%';
  document.getElementById('hunger-bar').style.width = gameData.hunger + '%';

  ['plant', 'lamp', 'star'].forEach(item => {
    const el = document.getElementById(`decor-${item}`);
    const btn = document.getElementById(`btn-${item}`);
    if (gameData.decor[item]) {
      el.classList.remove('hidden');
      btn.innerText = 'Terpasang ✓';
      btn.disabled = true;
    }
  });

  renderGallery();
}

function showBubble(msg) {
  const bubble = document.getElementById('pet-bubble');
  bubble.innerText = msg;
  bubble.classList.remove('hidden');
  setTimeout(() => bubble.classList.add('hidden'), 2200);
}

function petAction(type) {
  const oldLevel = Math.floor(gameData.xp / 50) + 1;

  if (type === 'pet') {
    gameData.happy = Math.min(100, gameData.happy + 5);
    gameData.xp += 5;
    const quotes = ["Purrr~ Sayang kamu 💙", "Hehe geli tau! 😻", "Semangat terus yaa! 🌿", "Meow! Peluk jauh 🥰"];
    showBubble(quotes[Math.floor(Math.random() * quotes.length)]);
    triggerCatReaction('😻', ['💙', '💚', '✨']);
  } else if (type === 'feed') {
    if (gameData.coins < 10) {
      showBubble("Koin kurang! Main di Arcade dulu yuk 🎮");
      triggerCatReaction('😿', ['💧']);
      return;
    }
    gameData.coins -= 10;
    gameData.hunger = Math.min(100, gameData.hunger + 25);
    gameData.xp += 15;
    showBubble("Nyam nyam ikan enak! 🐟✨");
    triggerCatReaction('😽', ['🐟', '💙', '⭐']);
    sendDiscordNotif("🐟 Kucing Virtual Dikasih Makan!", "Kucing kalian baru saja dikasih makan dan kenyangnya naik! 💙");
  } else if (type === 'play') {
    gameData.happy = Math.min(100, gameData.happy + 15);
    gameData.hunger = Math.max(0, gameData.hunger - 10);
    gameData.xp += 10;
    showBubble("Yeay main benang wol! 🧶");
    triggerCatReaction('😹', ['🧶', '💚', '✨']);
  }

  const newLevel = Math.floor(gameData.xp / 50) + 1;
  if (newLevel > oldLevel) {
    sendDiscordNotif("🎉 Pet Naik Level!", `Kucing virtual kalian sekarang naik ke **Level ${newLevel}**! 🐾✨`);
  }

  saveData();
}

function buyDecor(item, price, itemName) {
  if (gameData.coins >= price && !gameData.decor[item]) {
    gameData.coins -= price;
    gameData.decor[item] = true;
    showBubble("Yeay kamar makin cantik! 🏡✨");
    triggerCatReaction('😻', ['✨', '💚', '💙']);
    sendDiscordNotif("🛍️ Dekorasi Kamar Baru!", `Baru saja membeli **${itemName}** untuk mempercantik kamar Cozy Space! ✨`);
    saveData();
  } else {
    showBubble("Koin belum cukup ⭐");
    triggerCatReaction('😿', ['⭐']);
  }
}

// --- NAVIGASI HALAMAN DASHBOARD ---
function switchPage(pageName, btnEl) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`page-${pageName}`).classList.remove('hidden');
  btnEl.classList.add('active');
}

// --- MINI GAME: MEMORY CARD ---
const cardIcons = ['💙', '🌿', '🧸', '🎧', '🌊', '⭐'];
let cards = [];
let flippedCards = [];
let matchedCount = 0;

function initMemoryGame() {
  const grid = document.getElementById('memory-grid');
  grid.innerHTML = '';
  flippedCards = [];
  matchedCount = 0;

  cards = [...cardIcons, ...cardIcons].sort(() => Math.random() - 0.5);

  cards.forEach((icon, index) => {
    const card = document.createElement('div');
    card.className = 'mem-card';
    card.dataset.icon = icon;
    card.dataset.index = index;
    card.innerText = '❓';
    card.onclick = () => flipCard(card);
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) return;

  card.classList.add('flipped');
  card.innerText = card.dataset.icon;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    const [c1, c2] = flippedCards;
    if (c1.dataset.icon === c2.dataset.icon) {
      c1.classList.add('matched');
      c2.classList.add('matched');
      flippedCards = [];
      matchedCount += 2;

      if (matchedCount === cards.length) {
        gameData.coins += 30;
        gameData.xp += 20;
        showBubble("Menang! Dapat +30 Koin ⭐");
        sendDiscordNotif("🎮 Menang Mini-Game!", "Yeay! Berhasil menyelesaikan Memory Card dan dapat **+30 Koin Bintang ⭐**!");
        saveData();
      }
    } else {
      setTimeout(() => {
        c1.classList.remove('flipped');
        c2.classList.remove('flipped');
        c1.innerText = '❓';
        c2.innerText = '❓';
        flippedCards = [];
      }, 700);
    }
  }
}

// --- GALERI FOTO KENANGAN ---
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
      const maxWidth = 400;
      const scale = maxWidth / img.width;
      canvas.width = maxWidth;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.75);
      gameData.photos.unshift({ src: compressedDataUrl, caption: caption });
      captionInput.value = '';
      saveData();
      showBubble("Foto tersimpan di album! 📸");
      sendDiscordNotif("📸 Foto Kenangan Baru!", `Ada foto baru ditambahkan ke album Polaroid Cozy Space:\n> *"${caption}"*`);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderGallery() {
  const grid = document.getElementById('polaroid-grid');
  grid.innerHTML = '';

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
  if (localStorage.getItem('is_logged_in') === 'true') {
    showAppScreen();
  }
};