// =================================================================
// ⚙️ PENGATURAN DATA LOGIN & WHATSAPP (UBAH DI SINI)
// =================================================================
const AUTH_CONFIG = {
  // Masukkan variasi nama panggilan dia (Gunakan HURUF KECIL SEMUA)
  partnerNames: ["ale", "jalal", "sayang"], 
  
  // Tanggal jadian dengan format YYYY-MM-DD
  anniversaryDate: "2026-06-06" 
};

// Masukkan nomor WhatsApp kamu untuk menerima ajakan (Awali dengan 62)
const myPhoneNumber = "628xxxxxxxxxx"; 

// =================================================================

const moodMessages = {
  capek: "Istirahat dulu yaa. Kamu udah melakukan yang terbaik hari ini. Rebahan aja, gak usah mikirin apa-apa dulu. I'm so proud of you 💙",
  overthinking: "Tarik napas dalam-dalam... hembuskan perlahan. Segala hal yang kamu khawatirkan belum tentu terjadi kok. Kalau butuh teman cerita, aku selalu ada di sini.",
  kangen: "Aku juga kangen banget sama kamu! Nanti kalau ada waktu senggang, kita obrolin hal-hal lucu yaa 🥰",
  tenang: "Selamat menikmati waktu tenangmu. Semoga harimu damai dan menyenangkan ✨"
};

let timerInterval = null;
let breathInterval = null;
let isBreathing = false;

// --- LOGIKA LOGIN SIMPEL (TANPA NAMA PEMBUAT WEB) ---
function checkLogin() {
  const pName = document.getElementById('partner-name').value.trim().toLowerCase();
  const dateVal = document.getElementById('anniversary-date').value;

  const isPartnerValid = AUTH_CONFIG.partnerNames.includes(pName);
  const isDateValid = (dateVal === AUTH_CONFIG.anniversaryDate);

  if (isPartnerValid && isDateValid) {
    localStorage.setItem('is_logged_in', 'true');
    document.getElementById('login-error').classList.add('hidden');
    showAppScreen();
  } else {
    document.getElementById('login-error').classList.remove('hidden');
  }
}

function showAppScreen() {
  document.getElementById('login-layer').classList.add('hidden');
  document.getElementById('app-layer').classList.remove('hidden');
  
  updateStreakDisplay();
  startRelationshipTimer();
}

function logout() {
  localStorage.removeItem('is_logged_in');
  if (timerInterval) clearInterval(timerInterval);
  stopBreathing();
  document.getElementById('app-layer').classList.add('hidden');
  document.getElementById('login-layer').classList.remove('hidden');
}

// --- LOGIKA COUNTER HUBUNGAN ---
function startRelationshipTimer() {
  const startDate = new Date(AUTH_CONFIG.anniversaryDate);

  function updateTimer() {
    const now = new Date();
    const diffTime = Math.abs(now - startDate);

    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffTime / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffTime / (1000 * 60)) % 60);
    const seconds = Math.floor((diffTime / 1000) % 60);

    document.getElementById('relationship-timer').innerText = 
      `${days} Hari ${hours} Jam ${minutes} Mnt ${seconds} Detik`;
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

// --- LOGIKA STREAK HARIAN ---
function updateStreakDisplay() {
  const streak = localStorage.getItem('user_streak') || 0;
  document.getElementById('streak-count').innerText = streak;

  const lastDate = localStorage.getItem('last_checkin_date');
  const today = new Date().toDateString();

  if (lastDate === today) {
    document.getElementById('checkin-btn').style.display = 'none';
    document.getElementById('checkin-status').innerText = '✓ Kamu sudah check-in hari ini!';
  }
}

function doCheckIn() {
  const today = new Date();
  const todayStr = today.toDateString();
  const lastDateStr = localStorage.getItem('last_checkin_date');

  let streak = parseInt(localStorage.getItem('user_streak') || '0');

  if (lastDateStr) {
    const lastDate = new Date(lastDateStr);
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak += 1;
    } else if (diffDays > 1) {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  localStorage.setItem('user_streak', streak);
  localStorage.setItem('last_checkin_date', todayStr);

  updateStreakDisplay();
}

// --- LOGIKA BREATHING EXERCISE ---
function toggleBreathing() {
  if (isBreathing) {
    stopBreathing();
  } else {
    startBreathing();
  }
}

function startBreathing() {
  isBreathing = true;
  const btn = document.getElementById('breath-btn');
  const circle = document.getElementById('breath-circle');
  const text = document.getElementById('breath-text');

  btn.innerText = 'Hentikan ⏹️';

  function breathCycle() {
    text.innerText = 'Tarik napas perlahan... 🌬️';
    circle.classList.add('inhale');

    setTimeout(() => {
      if (!isBreathing) return;
      text.innerText = 'Hembuskan perlahan... 🍃';
      circle.classList.remove('inhale');
    }, 4000);
  }

  breathCycle();
  breathInterval = setInterval(breathCycle, 8000);
}

function stopBreathing() {
  isBreathing = false;
  clearInterval(breathInterval);
  const btn = document.getElementById('breath-btn');
  const circle = document.getElementById('breath-circle');
  const text = document.getElementById('breath-text');

  if (btn && circle && text) {
    btn.innerText = 'Mulai Tarik Napas 🌬️';
    circle.classList.remove('inhale');
    text.innerText = 'Klik tombol di bawah untuk mulai';
  }
}

// --- LOGIKA MOOD ---
function selectMood(moodKey) {
  const card = document.getElementById('response-card');
  const text = document.getElementById('response-text');

  text.innerText = moodMessages[moodKey];
  card.classList.remove('hidden');
}

function closeCard() {
  document.getElementById('response-card').classList.add('hidden');
}

// --- LOGIKA QUALITY TIME REQUEST ---
function requestQT(activityName) {
  const textMessage = `Haiii! Aku lagi pengen ${activityName} nih kalau kamu lagi senggang 💙`;
  const encodedMessage = encodeURIComponent(textMessage);

  const status = document.getElementById('qt-status');
  status.innerText = `✓ Ajakan "${activityName}" disiapkan! Membuka WhatsApp...`;
  status.classList.remove('hidden');

  setTimeout(() => {
    window.open(`https://wa.me/${myPhoneNumber}?text=${encodedMessage}`, '_blank');
  }, 1000);
}

// Periksa Login Saat Dimuat
window.onload = function() {
  if (localStorage.getItem('is_logged_in') === 'true') {
    showAppScreen();
  }
};