const screens = {
  welcome: document.getElementById("welcome"),
  no: document.getElementById("noScreen"),
  home: document.getElementById("giftHome"),
  feature: document.getElementById("featureScreen")
};
const featureContent = document.getElementById("featureContent");
const featureFileName = document.getElementById("featureFileName");

let currentScreen = "welcome";
let activeAnimationId = null;

// Transisi halus Fade Out -> Fade In
function showScreen(name) {
  if (activeAnimationId) {
    cancelAnimationFrame(activeAnimationId);
    activeAnimationId = null;
  }

  const prev = screens[currentScreen];
  const next = screens[name];

  prev.classList.add("fade-out");
  setTimeout(() => {
    prev.classList.add("hidden");
    prev.classList.remove("active-screen", "fade-out");

    next.classList.remove("hidden");
    void next.offsetWidth;
    next.classList.add("active-screen");
    currentScreen = name;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 260);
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

while (reasons.length < 100) {
  reasons.push(`Reason #${reasons.length + 1} why I love you so much 🌿♡`);
}

let reasonIndex = 0;
let lovedReasons = new Set();
let foundHearts = new Set();

function openFeature(feature) {
  showScreen("feature");

  setTimeout(() => {
    featureContent.classList.remove("fade-panel");
    void featureContent.offsetWidth;
    featureContent.classList.add("fade-panel");

    if (feature === "letter") {
      featureFileName.textContent = "01_love_letter.txt";
      featureContent.innerHTML = `
        <p class="eyebrow">written from my heart</p>
        <h1 class="feature-title">A letter for you 💌</h1>
        <p class="feature-subtitle">Some words I want you to read whenever you miss me.</p>
        <div class="letter-paper">${escapeHTML(letter)}</div>`;
    } else if (feature === "flowers") {
      featureFileName.textContent = "02_bouquet.exe";
      featureContent.innerHTML = `
        <p class="eyebrow">a little bouquet made just for you</p>
        <h1 class="feature-title">Flowers for You 🌿</h1>
        <p class="feature-subtitle">Geser buketnya atau tap bunganya biar makin mekar!</p>
        <div class="garden-box" style="padding: 16px;">
          <canvas id="bouquetCanvas" width="800" height="740"
                  style="width:100%; max-width:420px; height:auto; aspect-ratio:800/740; display:block; margin:0 auto; border-radius:18px; touch-action:none; cursor:grab;"></canvas>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
            <button class="small-button alt" id="bqBloom">🌸 Bloom</button>
            <button class="small-button" id="bqNext">💬 Next Note</button>
          </div>
        </div>`;
      startAestheticBouquet();
    } else if (feature === "reasons") {
      featureFileName.textContent = "03_100_reasons.txt";
      reasonIndex = 0;
      renderReason(false);
    } else if (feature === "music") {
      featureFileName.textContent = "04_our_song.mp3";
      featureContent.innerHTML = `
        <p class="eyebrow">press play</p>
        <h1 class="feature-title">A song for you 🎧</h1>
        <p class="feature-subtitle">Lagu ini selalu ngingetin aku sama kamu.</p>
        <div class="music-box">
          <div class="vinyl-disc" id="vinylDisc">
            <img class="album-art" src="song-cover.jpg" alt="Song cover"
                 onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%23cbe3c5%22/><text x=%2250%25%22 y=%2258%25%22 font-size=%2238%22 text-anchor=%22middle%22>🌿</text></svg>'">
          </div>
          <h2>[Judul Lagu Favorit Dia]</h2>
          <p style="color:#5f7a62; margin-top:4px;">[Nama Penyanyi]</p>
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
      featureFileName.textContent = "05_mini_games.exe";
      renderGameHub("shooter");
    }
  }, 260);
}

// ==========================================
// 3. BUKET BUNGA INTERAKTIF (CLEAN SAGE THEME)
// ==========================================
function startAestheticBouquet() {
  const canvas = document.getElementById("bouquetCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // --- PERSONALISASI NAMA & PESAN DI SINI ---
  const TO_NAME = "for my favorite person";
  const SIGNATURE = "made with love, just for you ♡";
  const NOTES = [
    "If I had a single flower for every time I think of you, I could walk forever in my garden.",
    "A flower cannot blossom without sunshine, and I cannot live without your smile.",
    "No water, no sunlight needed — these flowers bloom purely from my love for you.",
    "You are the prettiest bloom in every season of my life. 🌿"
  ];

  let noteIdx = 0;
  let typedChars = 0;
  let typeTimer = 0;
  let bloomBoost = 0;
  let tiltAngle = 0;
  let targetTilt = 0;
  let dragging = false;
  let lastX = 0;

  const particles = [];
  const fireflies = Array.from({ length: 24 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * (canvas.height - 130),
    r: 1.5 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.6
  }));

  function spawnBurst(x, y, count = 14) {
    const icons = ["✦", "♡", "✿", "🌿"];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.2 + Math.random() * 2.6;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        life: 1,
        size: 14 + Math.random() * 8,
        char: icons[i % icons.length],
        color: i % 2 === 0 ? "#48854e" : "#d97b93"
      });
    }
  }

  document.getElementById("bqBloom").onclick = () => {
    bloomBoost = 1.0;
    spawnBurst(canvas.width / 2, 300, 18);
  };

  document.getElementById("bqNext").onclick = () => {
    noteIdx = (noteIdx + 1) % NOTES.length;
    typedChars = 0;
    typeTimer = 0;
  };

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;
    bloomBoost = 0.85;
    spawnBurst(cx, cy, 12);
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
    targetTilt = 0;
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    targetTilt = Math.max(-0.28, Math.min(0.28, targetTilt + dx * 0.004));
    lastX = e.clientX;
  });

  // Daun Eucalyptus di sekeliling buket
  const leaves = [
    { ang: -0.95, len: 195, size: 17, side: -1 },
    { ang: -0.68, len: 215, size: 18, side: -1 },
    { ang: -0.35, len: 225, size: 16, side: -1 },
    { ang: 0.35, len: 225, size: 16, side: 1 },
    { ang: 0.68, len: 215, size: 18, side: 1 },
    { ang: 0.95, len: 195, size: 17, side: 1 }
  ];

  // Komposisi bunga utama di dalam buket
  const flowers = [
    // Belakang
    { type: "lily", x: -105, y: -155, scale: 0.82, rot: -0.35, c1: "#fffdfd", c2: "#f8dce4", delay: 0.2 },
    { type: "lily", x: 105, y: -155, scale: 0.82, rot: 0.35, c1: "#fffdfd", c2: "#f8dce4", delay: 0.3 },
    { type: "rose", x: -52, y: -185, scale: 0.86, rot: -0.15, c1: "#f39eb6", c2: "#d86c8a", delay: 0.35 },
    { type: "rose", x: 52, y: -185, scale: 0.86, rot: 0.15, c1: "#f7b59e", c2: "#df7e63", delay: 0.4 },
    // Tengah utama
    { type: "lily", x: 0, y: -145, scale: 1.05, rot: 0, c1: "#ffffff", c2: "#eef6ed", delay: 0.15 },
    { type: "rose", x: -82, y: -102, scale: 0.92, rot: -0.25, c1: "#f9c5d3", c2: "#df7a96", delay: 0.45 },
    { type: "rose", x: 82, y: -102, scale: 0.92, rot: 0.25, c1: "#f9c5d3", c2: "#df7a96", delay: 0.5 },
    // Depan bawah
    { type: "daisy", x: -42, y: -74, scale: 0.82, rot: -0.1, c1: "#ffffff", c2: "#f3c65f", delay: 0.55 },
    { type: "daisy", x: 42, y: -74, scale: 0.82, rot: 0.1, c1: "#ffffff", c2: "#f3c65f", delay: 0.6 },
    { type: "rose", x: 0, y: -86, scale: 0.96, rot: 0, c1: "#eb839f", c2: "#c85272", delay: 0.25 }
  ];

  // Baby's breath (bunga kecil putih-emas pemanis)
  const babysBreath = [
    [-125, -110], [-95, -185], [-25, -205], [25, -205],
    [95, -185], [125, -110], [-65, -55], [65, -55], [0, -118]
  ];

  function drawEucalyptus(branch, t) {
    const sway = Math.sin(t * 1.4 + branch.ang * 3) * 0.04;
    ctx.save();
    ctx.rotate(branch.ang + sway);

    // Tangkai tipis
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(branch.side * 12, -branch.len * 0.5, 0, -branch.len);
    ctx.strokeStyle = "#56895b";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.stroke();

    // Daun-daun bulat eucalyptus
    const steps = 6;
    for (let i = 1; i <= steps; i++) {
      const frac = i / (steps + 0.5);
      const y = -35 - frac * (branch.len - 35);
      const r = branch.size * (1 - frac * 0.35);
      [-1, 1].forEach((dir) => {
        ctx.save();
        ctx.translate(dir * 5, y);
        ctx.rotate(dir * (0.65 + Math.sin(t * 1.6 + i) * 0.05));
        ctx.beginPath();
        ctx.ellipse(dir * r * 0.75, 0, r, r * 0.68, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#7ab07e" : "#8ec291";
        ctx.fill();
        ctx.strokeStyle = "#538557";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      });
    }
    ctx.restore();
  }

  function drawLily(f, openScale, t) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot + Math.sin(t * 1.3 + f.x) * 0.03);
    ctx.scale(f.scale * openScale, f.scale * openScale);

    // 6 Kelopak Lili
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      const grad = ctx.createLinearGradient(0, 0, 0, -68);
      grad.addColorStop(0, f.c2);
      grad.addColorStop(0.45, f.c1);
      grad.addColorStop(1, "#ffffff");

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-19, -20, -16, -56, 0, -68);
      ctx.bezierCurveTo(16, -56, 19, -20, 0, 0);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "#87b589";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Tulang tengah kelopak
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(0, -48);
      ctx.strokeStyle = "rgba(122, 176, 126, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // Benang sari
    for (let s = -2; s <= 2; s++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 7, -15, s * 10, -24);
      ctx.strokeStyle = "#6aa16d";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(s * 10, -25, 3.5, 2, 0.3, 0, Math.PI * 2);
      ctx.fillStyle = "#e6a456";
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#9fd19b";
    ctx.fill();
    ctx.restore();
  }

  function drawRose(f, openScale, t) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot + Math.cos(t * 1.2 + f.y) * 0.03);
    ctx.scale(f.scale * openScale, f.scale * openScale);

    // Kelopak luar ke dalam (berlapis)
    const layers = [
      { count: 7, rad: 34, size: 22, col: f.c1 },
      { count: 6, rad: 23, size: 17, col: f.c2 },
      { count: 5, rad: 13, size: 12, col: f.c1 },
      { count: 4, rad: 6, size: 8, col: f.c2 }
    ];

    layers.forEach((ly, idx) => {
      for (let i = 0; i < ly.count; i++) {
        const a = (i * Math.PI * 2) / ly.count + idx * 0.45;
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath();
        ctx.arc(0, -ly.rad * 0.55, ly.size, 0, Math.PI * 2);
        ctx.fillStyle = ly.col;
        ctx.fill();
        ctx.strokeStyle = "rgba(130, 55, 76, 0.25)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
    });

    ctx.restore();
  }

  function drawDaisy(f, openScale, t) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot + Math.sin(t * 1.5) * 0.04);
    ctx.scale(f.scale * openScale, f.scale * openScale);

    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 6);
      ctx.beginPath();
      ctx.ellipse(0, -24, 6.5, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = f.c1;
      ctx.fill();
      ctx.strokeStyle = "#b5d4b2";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fillStyle = f.c2;
    ctx.fill();
    ctx.strokeStyle = "#d49b35";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawWrapAndRibbon(t) {
    // 1. Kertas Pembungkus Belakang (Cream & Sage)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 145);
    ctx.lineTo(-175, -145);
    ctx.quadraticCurveTo(-85, -195, 0, -175);
    ctx.quadraticCurveTo(85, -195, 175, -145);
    ctx.closePath();
    const backGrad = ctx.createLinearGradient(0, -180, 0, 145);
    backGrad.addColorStop(0, "#eef6ec");
    backGrad.addColorStop(1, "#cfe4cc");
    ctx.fillStyle = backGrad;
    ctx.fill();
    ctx.strokeStyle = "#9ec49b";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 2. Lipatan Kertas Depan Kiri & Kanan
    ctx.save();
    // Flap kiri
    ctx.beginPath();
    ctx.moveTo(0, 145);
    ctx.lineTo(-150, -75);
    ctx.quadraticCurveTo(-55, -35, 18, 45);
    ctx.closePath();
    ctx.fillStyle = "#f9fcf8";
    ctx.fill();
    ctx.strokeStyle = "#a7cca4";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Flap kanan
    ctx.beginPath();
    ctx.moveTo(0, 145);
    ctx.lineTo(150, -75);
    ctx.quadraticCurveTo(55, -35, -18, 45);
    ctx.closePath();
    ctx.fillStyle = "#f2f9f1";
    ctx.fill();
    ctx.strokeStyle = "#a7cca4";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Bagian bawah pegangan buket
    ctx.beginPath();
    ctx.moveTo(-26, 75);
    ctx.lineTo(26, 75);
    ctx.lineTo(18, 175);
    ctx.quadraticCurveTo(0, 185, -18, 175);
    ctx.closePath();
    ctx.fillStyle = "#dfeedd";
    ctx.fill();
    ctx.strokeStyle = "#9ec49b";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 3. Pita Satin Forest Green & Simpul Cantik
    const swayRibbon = Math.sin(t * 2) * 4;
    // Ekor pita menjuntai
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(0, 74);
      ctx.quadraticCurveTo(dir * 32 + swayRibbon, 118, dir * 46 + swayRibbon * 1.4, 158);
      ctx.lineTo(dir * 30 + swayRibbon * 1.4, 150);
      ctx.quadraticCurveTo(dir * 18 + swayRibbon, 115, 0, 78);
      ctx.fillStyle = "#48854e";
      ctx.fill();
    });

    // Lingkaran pita melingkar
    ctx.beginPath();
    ctx.roundRect(-30, 66, 60, 14, 7);
    ctx.fillStyle = "#3c7342";
    ctx.fill();

    // Kupu-kupu pita kiri & kanan
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(0, 73);
      ctx.bezierCurveTo(dir * 38, 46, dir * 48, 86, 0, 75);
      ctx.fillStyle = "#56995d";
      ctx.fill();
      ctx.strokeStyle = "#36693b";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    // Simpul tengah pita
    ctx.beginPath();
    ctx.roundRect(-9, 64, 18, 18, 6);
    ctx.fillStyle = "#36693b";
    ctx.fill();

    // Kartu tag kecil menggantung di pita
    ctx.save();
    ctx.translate(22, 82);
    ctx.rotate(-0.18 + Math.sin(t * 1.8) * 0.05);
    ctx.beginPath();
    ctx.roundRect(-14, 0, 28, 36, 6);
    ctx.fillStyle = "#fffdf9";
    ctx.fill();
    ctx.strokeStyle = "#8cb589";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = "#d86c8a";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("♡", 0, 23);
    ctx.restore();

    ctx.restore();
  }

  let startTime = performance.now();

  function animate(now) {
    const t = (now - startTime) / 1000;
    bloomBoost = Math.max(0, bloomBoost - 0.015);
    tiltAngle += (targetTilt - tiltAngle) * 0.1;

    // Background gradasi hijau pastel lembut
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, "#f8fcf7");
    bgGrad.addColorStop(1, "#e5f2e3");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Kunang-kunang / cahaya lembut di latar
    fireflies.forEach((f) => {
      const alpha = 0.25 + 0.45 * Math.sin(t * f.speed * 2 + f.phase);
      ctx.beginPath();
      ctx.arc(f.x + Math.sin(t + f.phase) * 8, f.y + Math.cos(t * 0.8 + f.phase) * 8, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(116, 179, 121, ${Math.max(0.05, alpha)})`;
      ctx.fill();
    });

    // Teks header di atas
    ctx.fillStyle = "#6b876e";
    ctx.font = "600 18px 'Quicksand', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(TO_NAME.toUpperCase(), canvas.width / 2, 38);

    // Gambar Buket Utama di tengah
    const idleSway = Math.sin(t * 1.1) * 0.035;
    const growEase = Math.min(1, t / 0.9);
    const baseScale = 0.75 + 0.25 * (1 - Math.pow(1 - growEase, 3));

    ctx.save();
    ctx.translate(canvas.width / 2, 385);
    ctx.rotate(tiltAngle + idleSway);
    ctx.scale(baseScale, baseScale);

    // Kertas belakang + daun eucalyptus
    drawWrapAndRibbon(t);
    leaves.forEach((br) => drawEucalyptus(br, t));

    // Baby's breath
    babysBreath.forEach(([bx, by], i) => {
      const pulse = 1 + Math.sin(t * 2.5 + i) * 0.12;
      ctx.beginPath();
      ctx.arc(bx, by, 5 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(bx, by, 2.2 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "#f2c96b";
      ctx.fill();
    });

    // Semua bunga mekar bertahap
    const openFactor = 0.96 + Math.sin(t * 1.6) * 0.03 + bloomBoost * 0.12;
    flowers.forEach((fl) => {
      const fGrow = Math.min(1, Math.max(0, (t - fl.delay * 0.4) / 0.6));
      if (fGrow <= 0) return;
      const sc = openFactor * fGrow;
      if (fl.type === "lily") drawLily(fl, sc, t);
      else if (fl.type === "rose") drawRose(fl, sc, t);
      else if (fl.type === "daisy") drawDaisy(fl, sc, t);
    });

    // Gambar ulang bagian depan kertas & pita supaya menutupi tangkai dengan rapi
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 145);
    ctx.lineTo(-150, -75);
    ctx.quadraticCurveTo(-55, -35, 18, 45);
    ctx.closePath();
    ctx.fillStyle = "#f9fcf8";
    ctx.fill();
    ctx.strokeStyle = "#a7cca4";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 145);
    ctx.lineTo(150, -75);
    ctx.quadraticCurveTo(55, -35, -18, 45);
    ctx.closePath();
    ctx.fillStyle = "#f2f9f1";
    ctx.fill();
    ctx.strokeStyle = "#a7cca4";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-26, 75);
    ctx.lineTo(26, 75);
    ctx.lineTo(18, 175);
    ctx.quadraticCurveTo(0, 185, -18, 175);
    ctx.closePath();
    ctx.fillStyle = "#dfeedd";
    ctx.fill();
    ctx.strokeStyle = "#9ec49b";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Pita & tag di layer paling depan
    const swayRibbon = Math.sin(t * 2) * 4;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(0, 74);
      ctx.quadraticCurveTo(dir * 32 + swayRibbon, 118, dir * 46 + swayRibbon * 1.4, 158);
      ctx.lineTo(dir * 30 + swayRibbon * 1.4, 150);
      ctx.quadraticCurveTo(dir * 18 + swayRibbon, 115, 0, 78);
      ctx.fillStyle = "#48854e";
      ctx.fill();
    });
    ctx.beginPath();
    ctx.roundRect(-30, 66, 60, 14, 7);
    ctx.fillStyle = "#3c7342";
    ctx.fill();
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(0, 73);
      ctx.bezierCurveTo(dir * 38, 46, dir * 48, 86, 0, 75);
      ctx.fillStyle = "#56995d";
      ctx.fill();
      ctx.strokeStyle = "#36693b";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.roundRect(-9, 64, 18, 18, 6);
    ctx.fillStyle = "#36693b";
    ctx.fill();
    ctx.save();
    ctx.translate(22, 82);
    ctx.rotate(-0.18 + Math.sin(t * 1.8) * 0.05);
    ctx.beginPath();
    ctx.roundRect(-14, 0, 28, 36, 6);
    ctx.fillStyle = "#fffdf9";
    ctx.fill();
    ctx.strokeStyle = "#8cb589";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = "#d86c8a";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("♡", 0, 23);
    ctx.restore();
    ctx.restore();

    ctx.restore();

    // Partikel bunga & love saat di-tap
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.life -= 0.018;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.font = `${p.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(p.char, p.x, p.y);
      ctx.restore();
    }

    // Pesan romantis di bagian bawah canvas
    const currentNote = NOTES[noteIdx];
    typeTimer++;
    if (typeTimer % 2 === 0 && typedChars < currentNote.length) {
      typedChars++;
    }
    const shownText = currentNote.slice(0, typedChars);

    // Bungkus teks jadi 2 baris rapi
    const words = shownText.split(" ");
    const lines = [];
    let line = "";
    for (const w of words) {
      if ((line + " " + w).trim().length <= 46) {
        line = (line + " " + w).trim();
      } else {
        lines.push(line);
        line = w;
      }
    }
    if (line) lines.push(line);

    ctx.fillStyle = "#263d29";
    ctx.font = "700 20px 'Quicksand', sans-serif";
    ctx.textAlign = "center";
    lines.slice(0, 2).forEach((lnText, idx) => {
      ctx.fillText(lnText, canvas.width / 2, 622 + idx * 28);
    });

    ctx.fillStyle = "#6b876e";
    ctx.font = "600 15px 'Quicksand', sans-serif";
    ctx.fillText(SIGNATURE, canvas.width / 2, 696);

    activeAnimationId = requestAnimationFrame(animate);
  }

  activeAnimationId = requestAnimationFrame(animate);
}

// ==========================================
// 4. 100 REASONS WHY I LOVE YOU
// ==========================================
function renderReason(animate = true) {
  const total = reasons.length;
  const pct = Math.round(((reasonIndex + 1) / total) * 100);
  const isLoved = lovedReasons.has(reasonIndex);

  const buildHTML = () => {
    featureContent.innerHTML = `
      <p class="eyebrow">little reminders</p>
      <h1 class="feature-title">100 reasons why I love you ♡</h1>
      <p class="feature-subtitle">Every single one is true.</p>
      <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="reason-card" id="reasonCardBox">
        <div class="reason-top-row">
          <span class="reason-count">REASON ${String(reasonIndex + 1).padStart(2, "0")} / ${total}</span>
          <button class="fav-btn ${isLoved ? "loved" : ""}" id="favReasonBtn">
            ${isLoved ? "💚 Saved" : "♡ Save"}
          </button>
        </div>
        <p class="reason-text">“${escapeHTML(reasons[reasonIndex])}”</p>
      </div>
      <div class="reason-controls">
        <button class="small-button alt" id="prevReason" ${reasonIndex === 0 ? "disabled" : ""}>← Prev</button>
        <button class="small-button alt" id="randReason">🎲 Random</button>
        <button class="small-button" id="nextReason">${reasonIndex === total - 1 ? "Start again ♡" : "Next →"}</button>
      </div>`;

    document.getElementById("favReasonBtn").addEventListener("click", () => {
      if (lovedReasons.has(reasonIndex)) {
        lovedReasons.delete(reasonIndex);
      } else {
        lovedReasons.add(reasonIndex);
        for (let i = 0; i < 6; i++) setTimeout(makeFloatingHeart, i * 70);
      }
      renderReason(false);
    });

    document.getElementById("prevReason").addEventListener("click", () => {
      reasonIndex = Math.max(0, reasonIndex - 1);
      renderReason(true);
    });
    document.getElementById("randReason").addEventListener("click", () => {
      let next = reasonIndex;
      while (next === reasonIndex) next = Math.floor(Math.random() * total);
      reasonIndex = next;
      renderReason(true);
    });
    document.getElementById("nextReason").addEventListener("click", () => {
      reasonIndex = reasonIndex === total - 1 ? 0 : reasonIndex + 1;
      renderReason(true);
    });
  };

  if (animate && document.getElementById("reasonCardBox")) {
    document.getElementById("reasonCardBox").classList.add("switching");
    setTimeout(buildHTML, 160);
  } else {
    buildHTML();
  }
}

// ==========================================
// 5. 2 MINI GAMES (LOVE SHOOTER + COLLECT CHARMS)
// ==========================================
function renderGameHub(mode) {
  if (activeAnimationId) {
    cancelAnimationFrame(activeAnimationId);
    activeAnimationId = null;
  }

  featureContent.innerHTML = `
    <p class="eyebrow">playtime</p>
    <h1 class="feature-title">Mini Games 🎮</h1>
    <p class="feature-subtitle">Choose a game to play, sweetheart!</p>
    <div class="game-tabs">
      <button class="tab-btn ${mode === "shooter" ? "active" : ""}" id="tabShooter">💘 Love Shooter</button>
      <button class="tab-btn ${mode === "collect" ? "active" : ""}" id="tabCollect">🌿 Garden Charms</button>
    </div>
    <div id="gameContainer" class="fade-panel"></div>
  `;

  document.getElementById("tabShooter").addEventListener("click", () => renderGameHub("shooter"));
  document.getElementById("tabCollect").addEventListener("click", () => renderGameHub("collect"));

  if (mode === "shooter") {
    initShooterGame();
  } else {
    initCollectGame();
  }
}

function initShooterGame() {
  const container = document.getElementById("gameContainer");
  container.innerHTML = `
    <div class="game-area">
      <p style="font-weight:700; font-size:14px;">Score: <span id="shootScore">0</span> 💚</p>
      <p style="font-size:12.5px; color:#5f7a62;">Geser atau tap layar buat nembak love yang turun!</p>
      <canvas id="shooterCanvas" width="420" height="330"></canvas>
    </div>
  `;

  const canvas = document.getElementById("shooterCanvas");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("shootScore");

  const loveNotes = [
    "I love you!",
    "You're so cute!",
    "My favorite person",
    "Happy monthsary, sayang!",
    "So lucky to have you",
    "Love you endlessly",
    "My safe place"
  ];

  let score = 0;
  let playerX = canvas.width / 2;
  let shootTimer = 0;
  const bullets = [];
  const targets = [];
  const popTexts = [];

  function setPlayerFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    playerX = Math.max(26, Math.min(canvas.width - 26, x));
  }

  canvas.addEventListener("pointermove", setPlayerFromEvent);
  canvas.addEventListener("pointerdown", (e) => {
    setPlayerFromEvent(e);
    bullets.push({ x: playerX, y: canvas.height - 42 });
  });

  let spawnCounter = 0;
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    shootTimer++;
    if (shootTimer % 18 === 0) {
      bullets.push({ x: playerX, y: canvas.height - 42 });
    }

    spawnCounter++;
    if (spawnCounter % 48 === 0) {
      const icons = ["💚", "🌿", "🤍", "💚"];
      targets.push({
        x: 32 + Math.random() * (canvas.width - 64),
        y: -20,
        speed: 1.4 + Math.random() * 1.1,
        icon: icons[Math.floor(Math.random() * icons.length)]
      });
    }

    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🏹", playerX, canvas.height - 14);

    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.y -= 6;
      ctx.font = "16px sans-serif";
      ctx.fillText("✨", b.x, b.y);
      if (b.y < -10) bullets.splice(i, 1);
    }

    for (let i = targets.length - 1; i >= 0; i--) {
      const t = targets[i];
      t.y += t.speed;
      ctx.font = "28px sans-serif";
      ctx.fillText(t.icon, t.x, t.y);

      let hit = false;
      for (let j = bullets.length - 1; j >= 0; j--) {
        const b = bullets[j];
        if (Math.hypot(b.x - t.x, b.y - t.y) < 24) {
          bullets.splice(j, 1);
          hit = true;
          break;
        }
      }

      if (hit) {
        score++;
        scoreEl.textContent = score;
        popTexts.push({
          x: Math.max(75, Math.min(canvas.width - 75, t.x)),
          y: t.y,
          text: loveNotes[Math.floor(Math.random() * loveNotes.length)],
          life: 1
        });
        targets.splice(i, 1);
        continue;
      }

      if (t.y > canvas.height + 20) targets.splice(i, 1);
    }

    for (let i = popTexts.length - 1; i >= 0; i--) {
      const p = popTexts[i];
      p.y -= 0.9;
      p.life -= 0.018;
      if (p.life <= 0) {
        popTexts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.font = "bold 14px Quicksand, sans-serif";
      ctx.fillStyle = "#263d29";
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    activeAnimationId = requestAnimationFrame(loop);
  }
  loop();
}

function initCollectGame() {
  const container = document.getElementById("gameContainer");
  foundHearts = new Set();
  const icons = ["💚", "🌿", "🤍", "🍀", "💚", "🌱", "🤍", "💚"];
  container.innerHTML = `
    <div class="game-area">
      <p id="gameStatus" style="font-weight:700;">0 / 8 charms collected</p>
      <div class="heart-field">
        ${Array.from({length: 8}, (_, i) => `<button class="heart" data-heart="${i}">?</button>`).join("")}
      </div>
      <p id="gameMessage" style="font-weight:700; color:#48854e;"></p>
    </div>`;

  container.querySelectorAll("[data-heart]").forEach(btn => {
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
        for (let i = 0; i < 16; i++) setTimeout(makeFloatingHeart, i * 90);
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
  const symbols = ["💚", "🌿", "🤍", "✨"];
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = (14 + Math.random() * 18) + "px";
  el.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartLayer.appendChild(el);
  setTimeout(() => el.remove(), 14000);
}
setInterval(makeFloatingHeart, 900);
