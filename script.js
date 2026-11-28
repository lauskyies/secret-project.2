const screens = {
  welcome: document.getElementById("welcome"),
  no: document.getElementById("noScreen"),
  home: document.getElementById("giftHome"),
  feature: document.getElementById("featureScreen")
};
const featureContent = document.getElementById("featureContent");
const featureFileName = document.getElementById("featureFileName");

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("yesBtn").addEventListener("click", () => showScreen("home"));
document.getElementById("noBtn").addEventListener("click", () => showScreen("no"));
document.getElementById("tryAgainBtn").addEventListener("click", () => showScreen("welcome"));
document.getElementById("backBtn").addEventListener("click", () => showScreen("home"));

document.querySelectorAll("[data-open]").forEach(btn => {
  btn.addEventListener("click", () => openFeature(btn.dataset.open));
});

// ==========================================
// 1. EDIT LOVE LETTER KAMU DI SINI
// ==========================================
const letter = `My lovely girlfriend,

Happy monthsary, sayangku. Makasih banyak ya udah selalu ada, sabar, dan bikin hari-hariku terasa jauh lebih hangat dan berarti.

Aku bikin website kecil bernuansa hijau daun favoritmu ini khusus buat ngerayain momen kita. Semoga setiap bagian di dalamnya bisa bikin kamu senyum hari ini.

I love you so much, today and always. ♡

Yours,
[Nama Kamu]`;

// ==========================================
// 2. EDIT 100 REASONS WHY I LOVE YOU DI SINI
// ==========================================
const reasons = [
  "I love the way you make ordinary days feel special.",
  "Senyummu selalu berhasil bikin hariku yang berat jadi ringan.",
  "I love how being with you feels like coming home.",
  "Cara kamu cerita hal-hal kecil dengan penuh semangat.",
  "I love your gentle and thoughtful way of caring.",
  "Kamu selalu mau dengerin cerita random aku kapan pun.",
  "I love how you can make me laugh without even trying.",
  "Selera musik dan hal-hal favorit kamu yang selalu bikin aku kangen.",
  "I love all the little memories we are building together.",
  "Because you are you, and I'm so lucky to call you my girlfriend."
  // Tambahkan terus di bawah ini sampai 100 alasan!
];

// Otomatis melengkapi sampai 100 agar tidak error saat dicoba
while (reasons.length < 100) {
  reasons.push(`Reason #${reasons.length + 1} why I love you so much 🌿♡`);
}

let reasonIndex = 0;
let foundHearts = new Set();

function openFeature(feature) {
  showScreen("feature");

  if (feature === "letter") {
    featureFileName.textContent = "01_love_letter.txt";
    featureContent.innerHTML = `
      <h1 class="feature-title">A letter for you 💌</h1>
      <p class="feature-subtitle">Some words written straight from my heart.</p>
      <div class="letter-paper">${escapeHTML(letter)}</div>`;
  } else if (feature === "flowers") {
    featureFileName.textContent = "02_virtual_flower.png";
    featureContent.innerHTML = `
      <h1 class="feature-title">Flowers for my flower 🌷</h1>
      <p class="feature-subtitle">A little virtual bouquet made just for you.</p>
      <div class="flower-stage">
        <img class="flower-image" src="your-bouquet.png" alt="Virtual Bouquet"
             onerror="this.style.display='none'; document.getElementById('fallbackBouquet').style.display='block';">
        <div id="fallbackBouquet" style="display:none; padding: 10px 0;">
          <svg width="200" height="200" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
            <circle cx="110" cy="110" r="96" fill="#ffffff" stroke="#4a8243" stroke-width="3" stroke-dasharray="6 6"/>
            <path d="M85 135 L110 190 L135 135 Z" fill="#d9ead3" stroke="#3a6635" stroke-width="3"/>
            <line x1="110" y1="80" x2="110" y2="155" stroke="#3a6635" stroke-width="4" stroke-linecap="round"/>
            <line x1="82" y1="95" x2="106" y2="150" stroke="#3a6635" stroke-width="4" stroke-linecap="round"/>
            <line x1="138" y1="95" x2="114" y2="150" stroke="#3a6635" stroke-width="4" stroke-linecap="round"/>
            <ellipse cx="75" cy="122" rx="16" ry="8" transform="rotate(-30 75 122)" fill="#62a359" stroke="#3a6635" stroke-width="2.5"/>
            <ellipse cx="145" cy="122" rx="16" ry="8" transform="rotate(30 145 122)" fill="#62a359" stroke="#3a6635" stroke-width="2.5"/>
            <circle cx="110" cy="72" r="20" fill="#ffb7ce" stroke="#3a6635" stroke-width="2.5"/>
            <circle cx="110" cy="72" r="8" fill="#ffe082"/>
            <circle cx="78" cy="92" r="18" fill="#fff3b0" stroke="#3a6635" stroke-width="2.5"/>
            <circle cx="78" cy="92" r="7" fill="#f4a261"/>
            <circle cx="142" cy="92" r="18" fill="#ffc8dd" stroke="#3a6635" stroke-width="2.5"/>
            <circle cx="142" cy="92" r="7" fill="#ffe082"/>
          </svg>
        </div>
        <p style="font-weight:700; color:#3a6635; margin-top:8px;">Bunga digital ini nggak akan pernah layu 🌿♡</p>
      </div>`;
  } else if (feature === "reasons") {
    featureFileName.textContent = "03_100_reasons.txt";
    reasonIndex = 0;
    renderReason();
  } else if (feature === "music") {
    featureFileName.textContent = "04_our_song.mp3";
    featureContent.innerHTML = `
      <h1 class="feature-title">A song for you 🎧</h1>
      <p class="feature-subtitle">Press play — lagu ini kamu banget.</p>
      <div class="music-box">
        <div class="vinyl-disc" id="vinylDisc">
          <img class="album-art" src="song-cover.jpg" alt="Song cover"
               onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%23cbe3c5%22/><text x=%2250%25%22 y=%2258%25%22 font-size=%2238%22 text-anchor=%22middle%22>🌿</text></svg>'">
        </div>
        <h2>[Judul Lagu Favorit Dia]</h2>
        <p style="color:#5d7860; margin-top:4px;">[Nama Penyanyi]</p>
        <audio id="songPlayer" controls preload="metadata">
          <source src="our-song.mp3" type="audio/mpeg">
          Browser kamu tidak mendukung pemutar audio.
        </audio>
      </div>`;

    const player = document.getElementById("songPlayer");
    const disc = document.getElementById("vinylDisc");
    player.addEventListener("play", () => disc.classList.add("spinning"));
    player.addEventListener("pause", () => disc.classList.remove("spinning"));
    player.addEventListener("ended", () => disc.classList.remove("spinning"));
  } else if (feature === "game") {
    featureFileName.textContent = "bonus_game.exe";
    renderGame();
  }
}

function renderReason() {
  const total = reasons.length;
  featureContent.innerHTML = `
    <h1 class="feature-title">100 reasons why I love you ♡</h1>
    <p class="feature-subtitle">Little reminders of why you mean everything to me.</p>
    <div class="reason-card">
      <div class="reason-count">REASON ${String(reasonIndex + 1).padStart(2, "0")} / ${total}</div>
      <p class="reason-text">“${escapeHTML(reasons[reasonIndex])}”</p>
    </div>
    <div class="reason-controls">
      <button class="small-button alt" id="prevReason" ${reasonIndex === 0 ? "disabled" : ""}>← Prev</button>
      <button class="small-button alt" id="randReason">🎲 Random</button>
      <button class="small-button" id="nextReason">${reasonIndex === total - 1 ? "Start again ♡" : "Next →"}</button>
    </div>`;

  document.getElementById("prevReason").addEventListener("click", () => {
    reasonIndex = Math.max(0, reasonIndex - 1);
    renderReason();
  });
  document.getElementById("randReason").addEventListener("click", () => {
    let next = reasonIndex;
    while (next === reasonIndex) next = Math.floor(Math.random() * total);
    reasonIndex = next;
    renderReason();
  });
  document.getElementById("nextReason").addEventListener("click", () => {
    reasonIndex = reasonIndex === total - 1 ? 0 : reasonIndex + 1;
    renderReason();
  });
}

function renderGame() {
  foundHearts = new Set();
  const icons = ["🌿", "💚", "🍀", "✿", "🌱", "💚", "🍃", "♡"];
  featureContent.innerHTML = `
    <h1 class="feature-title">Collect little hearts 🌿</h1>
    <p class="feature-subtitle">Tap semua 8 kotak buat buka pesan rahasia!</p>
    <div class="game-area">
      <p id="gameStatus" style="font-weight:700;">0 / 8 charms collected</p>
      <div class="heart-field">
        ${Array.from({length: 8}, (_, i) => `<button class="heart" data-heart="${i}">?</button>`).join("")}
      </div>
      <p id="gameMessage" style="font-weight:700; color:#3a6635;"></p>
    </div>`;

  document.querySelectorAll("[data-heart]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.heart);
      if (foundHearts.has(id)) return;
      foundHearts.add(id);
      btn.textContent = icons[id];
      btn.classList.add("found");
      document.getElementById("gameStatus").textContent = `${foundHearts.size} / 8 charms collected`;
      if (foundHearts.size === 8) {
        document.getElementById("gameMessage").textContent =
          "Yay! Ketemu semua! Hatiku bakal selalu jadi milikmu. 💚";
        for (let i = 0; i < 18; i++) setTimeout(makeFloatingHeart, i * 90);
      }
    });
  });
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

const heartLayer = document.querySelector(".floating-hearts");
function makeFloatingHeart() {
  const el = document.createElement("span");
  el.className = "float-heart";
  const symbols = ["♡", "✿", "🍃", "🌿"];
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = (14 + Math.random() * 18) + "px";
  el.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartLayer.appendChild(el);
  setTimeout(() => el.remove(), 14000);
}
setInterval(makeFloatingHeart, 900);
