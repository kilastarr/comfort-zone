// =================================================================
// ⚙️ PENGATURAN LOGIN, FIREBASE & DISCORD WEBHOOK
// =================================================================
const AUTH_CONFIG = {
  kilaNames: ["kila", "nabhita", "ila", "akhilla"], // Nama panggilan Kila
  aleNames: ["ale", "jalal", "sayang"],             // Nama panggilan Ale
  anniversaryDate: "2026-06-06"                     // Format YYYY-MM-DD
};

// Link Firebase Realtime Database kamu
const FIREBASE_DB_URL = "https://cozy-space-85bc8-default-rtdb.asia-southeast1.firebasedatabase.app/shared_room.json";

// Link Discord Webhook kamu
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1577309112998305882/6D1F1PLJL1JHJI40fvE-Bz0OQuFCIOsK28S35e0sGss1ELxN4APwZ0bzuNkTwNLSPnh6";

// =================================================================

let currentUserRole = localStorage.getItem('user_role') || null; // 'kila' atau 'ale'

let gameData = {
  coins: 50,
  xp: 0,
  happy: 80,
  hunger: 70,
  streak: 0,
  lastLitDate: null, // Tanggal terakhir api streak menyala (keduanya check-in)
  checkinKila: null, // Tanggal terakhir Kila klik check-in
  checkinAle: null,  // Tanggal terakhir Ale klik check-in
  decor: { plant: false, lamp: false, star: false, bed: false },
  photos: []
};

let timerInterval = null;
let syncInterval = null;
let isSaving = false;

// --- SINKRONISASI REAL-TIME KE FIREBASE CLOUD ---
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
        streak: cloudData.streak ?? 0,
        lastLitDate: cloudData.lastLitDate ?? null,
        checkinKila: cloudData.checkinKila ?? null,
        checkinAle: cloudData.checkinAle ?? null,
        decor: cloudData.decor || { plant: false, lamp: false, star: false, bed: false },
        photos: Array.isArray(cloudData.photos) ? cloudData.photos : []
      };
      renderUI();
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
        color: 3849464,
        footer: { text: "Cozy Cottage Live Update 🌿💙" }
      }]
    })
  }).catch(err => console.log("Notif Discord dilewati:", err));
}

// --- LOGIN IDENTITAS (KILA / ALE) ---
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
    
    const displayName = detectedRole === 'kila' ? 'Kila 👩' : 'Ale 🧑';
    sendDiscordNotif("🔑 Login ke Cozy Cottage!", `**${displayName}** baru saja masuk ke ruang virtual kalian! 🌻✨`);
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
    welcomeLabel.innerText = currentUserRole === 'kila' ? 'Halo, Kila! 👩💙' : 'Halo, Ale! 🧑💙';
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

// --- COUNTER DURASI JADIAN ---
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
      timerEl.innerText = `${days} Hari ${hours} Jam ${minutes} Mnt ${seconds} Detik`;
    }
  }

  updateTimer();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
}

// --- DUAL CO-OP CHECK-IN & STREAK (HARUS BERDUA!) ---
async function doCheckIn() {
  // Tarik data terbaru dulu dari Firebase biar akurat
  await loadCloudData();

  const today = new Date();
  const todayStr = today.toDateString();

  // Catat check-in sesuai siapa yang sedang login
  if (currentUserRole === 'kila') {
    if (gameData.checkinKila === todayStr) return;
    gameData.checkinKila = todayStr;
  } else if (currentUserRole === 'ale') {
    if (gameData.checkinAle === todayStr) return;
    gameData.checkinAle = todayStr;
  }

  const kilaDone = gameData.checkinKila === todayStr;
  const aleDone = gameData.checkinAle === todayStr;

  // Cek apakah KEDUANYA sudah check-in hari ini
  if (kilaDone && aleDone && gameData.lastLitDate !== todayStr) {
    if (gameData.lastLitDate) {
      const lastDate = new Date(gameData.lastLitDate);
      const diffDays = Math.ceil(Math.abs(today - lastDate) / (1000 * 60 * 60 * 24));
      gameData.streak = (diffDays === 1) ? (gameData.streak || 0) + 1 : 1;
    } else {
      gameData.streak = 1;
    }

    gameData.lastLitDate = todayStr;
    gameData.coins += 20;
    gameData.xp += 15;

    showBubble(`YEAY! Keduanya hadir! Streak ${gameData.streak} hari menyala 🔥`);
    triggerCatReaction(['🔥', '💙', '⭐']);
    sendDiscordNotif(
      "🔥 API STREAK MENYALA!",
      `Kila & Ale sama-sama sudah check-in hari ini! Streak kalian menyala **${gameData.streak} Hari** berturut-turut (+20 Koin ⭐)!`
    );
  } else {
    // Baru salah satu yang check-in
    const whoChecked = currentUserRole === 'kila' ? 'Kila' : 'Ale';
    const waitingFor = currentUserRole === 'kila' ? 'Ale' : 'Kila';
    
    showBubble(`Check-in berhasil! Menunggu ${waitingFor} buat nyalain api ⏳`);
    triggerCatReaction(['⏳', '💙']);
    sendDiscordNotif(
      `⏳ ${whoChecked} Sudah Check-In!`,
      `**${whoChecked}** sudah hadir di Cozy Cottage hari ini! Menunggu **${waitingFor}** ikut check-in supaya api streak menyala 🔥`
    );
  }

  await saveData();
}

// --- KUCING BERJALAN KE POSISI KLIK ---
function moveCatToClick(event) {
  const stage = document.getElementById('room-stage');
  const walker = document.getElementById('cat-walker');
  const rect = stage.getBoundingClientRect();
  
  let clickX = event.clientX - rect.left;
  clickX = Math.max(65, Math.min(rect.width - 65, clickX));
  
  walker.style.left = clickX + 'px';
  showBubble("Tap tap~ 🐾");
}

function triggerCatReaction(particleIcons) {
  const svg = document.getElementById('mochi-svg');
  const eyesNormal = document.getElementById('cat-eyes-normal');
  const eyesHappy = document.getElementById('cat-eyes-happy');

  eyesNormal.classList.add('hidden');
  eyesHappy.classList.remove('hidden');
  svg.classList.remove('cat-jump');
  void svg.offsetWidth;
  svg.classList.add('cat-jump');

  const area = document.getElementById('particle-area');
  particleIcons.forEach((icon, i) => {
    const p = document.createElement('span');
    p.className = 'floating-particle';
    p.innerText = icon;
    p.style.setProperty('--tx', `${(i - 1) * 32}px`);
    area.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  });

  setTimeout(() => {
    eyesHappy.classList.add('hidden');
    eyesNormal.classList.remove('hidden');
  }, 1500);
}

function renderUI() {
  document.getElementById('coin-count').innerText = gameData.coins;
  document.getElementById('streak-count').innerText = gameData.streak || 0;

  const todayStr = new Date().toDateString();
  const kilaDone = gameData.checkinKila === todayStr;
  const aleDone = gameData.checkinAle === todayStr;

  // Update Chip Status Kehadiran Kila & Ale
  const statusKilaEl = document.getElementById('status-kila');
  const statusAleEl = document.getElementById('status-ale');
  if (statusKilaEl) {
    statusKilaEl.innerText = kilaDone ? '👩 Kila: ✅' : '👩 Kila: ⏳';
    statusKilaEl.className = kilaDone ? 'user-chip checked' : 'user-chip';
  }
  if (statusAleEl) {
    statusAleEl.innerText = aleDone ? '🧑 Ale: ✅' : '🧑 Ale: ⏳';
    statusAleEl.className = aleDone ? 'user-chip checked' : 'user-chip';
  }

  // Update Status Api Streak (Menyala 🔥 vs Redup 🩶)
  const streakPill = document.getElementById('streak-pill');
  if (streakPill) {
    if (kilaDone && aleDone) {
      streakPill.className = 'streak-pill lit';
      streakPill.innerHTML = `🔥 <span id="streak-count">${gameData.streak || 0}</span> Hari Menyala!`;
    } else {
      streakPill.className = 'streak-pill unlit';
      streakPill.innerHTML = `🩶 <span id="streak-count">${gameData.streak || 0}</span> Hari (Menunggu Berdua)`;
    }
  }

  // Update Tombol Check-In sesuai user yang sedang login
  const checkinBtn = document.getElementById('checkin-btn');
  const iAmDone = (currentUserRole === 'kila' && kilaDone) || (currentUserRole === 'ale' && aleDone);
  if (checkinBtn) {
    if (kilaDone && aleDone) {
      checkinBtn.innerText = '🔥 Streak Hari Ini Aktif!';
      checkinBtn.disabled = true;
    } else if (iAmDone) {
      const partnerName = currentUserRole === 'kila' ? 'Ale' : 'Kila';
      checkinBtn.innerText = `⏳ Menunggu ${partnerName}...`;
      checkinBtn.disabled = true;
    } else {
      checkinBtn.innerText = '✨ Check-In Sekarang';
      checkinBtn.disabled = false;
    }
  }
  
  const level = Math.floor(gameData.xp / 50) + 1;
  document.getElementById('pet-level').innerText = level;
  
  const title = document.getElementById('pet-title');
  if (level >= 5) title.innerText = 'Super Mochi 👑';
  else if (level >= 3) title.innerText = 'Playful Mochi 🌿';
  else title.innerText = 'Baby Mochi 🐾';

  document.getElementById('happy-val').innerText = gameData.happy + '%';
  document.getElementById('happy-bar').style.width = gameData.happy + '%';
  document.getElementById('hunger-val').innerText = gameData.hunger + '%';
  document.getElementById('hunger-bar').style.width = gameData.hunger + '%';

  ['plant', 'lamp', 'star', 'bed'].forEach(item => {
    const el = document.getElementById(`decor-${item}`);
    const btn = document.getElementById(`btn-${item}`);
    if (gameData.decor && gameData.decor[item]) {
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
  setTimeout(() => bubble.classList.add('hidden'), 2400);
}

function petAction(type, event) {
  if (event) event.stopPropagation();
  const oldLevel = Math.floor(gameData.xp / 50) + 1;

  if (type === 'pet') {
    gameData.happy = Math.min(100, gameData.happy + 5);
    gameData.xp += 5;
    const quotes = ["Purrr~ Sayang kamu 💙", "Hehe geli tau! 😻", "Jangan capek-capek ya! 🌿", "Meow! Peluk hangat 🥰"];
    showBubble(quotes[Math.floor(Math.random() * quotes.length)]);
    triggerCatReaction(['💙', '💚', '✨']);
  } else if (type === 'feed') {
    if (gameData.coins < 10) {
      showBubble("Koin kurang! Yuk main di Arcade 🕹️");
      return;
    }
    gameData.coins -= 10;
    gameData.hunger = Math.min(100, gameData.hunger + 25);
    gameData.xp += 15;
    showBubble("Nyam nyam ikan segar! 🐟✨");
    triggerCatReaction(['🐟', '💙', '⭐']);
    sendDiscordNotif("🐟 Si Mochi Dikasih Makan!", "Kucing virtual kalian baru saja makan ikan segar dan kenyangnya naik! 💙");
  } else if (type === 'play') {
    gameData.happy = Math.min(100, gameData.happy + 15);
    gameData.hunger = Math.max(0, gameData.hunger - 10);
    gameData.xp += 10;
    showBubble("Asyik main bola benang! 🧶");
    triggerCatReaction(['🧶', '💚', '✨']);
  }

  const newLevel = Math.floor(gameData.xp / 50) + 1;
  if (newLevel > oldLevel) {
    sendDiscordNotif("🎉 Mochi Naik Level!", `Si Mochi sekarang naik ke **Level ${newLevel}**! 🐾✨`);
  }

  saveData();
}

function buyDecor(item, price, itemName) {
  if (!gameData.decor) gameData.decor = {};
  if (gameData.coins >= price && !gameData.decor[item]) {
    gameData.coins -= price;
    gameData.decor[item] = true;
    showBubble("Yeay rumah makin cantik! 🏡✨");
    triggerCatReaction(['✨', '💚', '💙']);
    sendDiscordNotif("🛍️ Dekorasi Baru!", `Baru saja membeli **${itemName}** untuk mempercantik Cozy Cottage! ✨`);
    saveData();
  } else {
    showBubble("Koin belum cukup ⭐");
  }
}

// --- NAVIGASI HALAMAN ---
function switchPage(pageName, btnEl) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`page-${pageName}`).classList.remove('hidden');
  btnEl.classList.add('active');
}

function switchArcadeGame(gameName, btnEl) {
  document.getElementById('arcade-catch').classList.add('hidden');
  document.getElementById('arcade-memory').classList.add('hidden');
  document.querySelectorAll('.tab-pill').forEach(el => el.classList.remove('active'));

  document.getElementById(`arcade-${gameName}`).classList.remove('hidden');
  btnEl.classList.add('active');
}

// --- GAME 1: TANGKAP IKAN & BINTANG ---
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
    { icon: '🐟', points: 5 },
    { icon: '🐟', points: 5 },
    { icon: '⭐', points: 10 },
    { icon: '🌵', points: -10 }
  ];
  const chosen = items[Math.floor(Math.random() * items.length)];

  const el = document.createElement('div');
  el.className = 'falling-item';
  el.innerText = chosen.icon;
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
    } else if (posY > 320) {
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

  alert(`Waktu habis! Skor kamu: ${catchScore}\nKamu mendapatkan +${earnedCoins} Koin Bintang ⭐!`);
  sendDiscordNotif("🐟 Main Tangkap Ikan!", `Baru saja main Tangkap Ikan dengan skor **${catchScore}** dan dapat **+${earnedCoins} Koin Bintang ⭐**!`);
}

// --- GAME 2: MEMORY CARD ---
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
        sendDiscordNotif("🃏 Menang Tebak Kartu!", "Berhasil menyelesaikan semua kartu dan dapat **+30 Koin Bintang ⭐**!");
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
      showBubble("Foto tersimpan di album! 📸");
      sendDiscordNotif("📸 Foto Kenangan Baru!", `Ada foto baru ditambahkan ke album Polaroid:\n> *"${caption}"*`);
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