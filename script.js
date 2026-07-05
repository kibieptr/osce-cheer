/* =========================================================================
   CONFIG
   Ganti nama, file musik, gambar, atau nomor WhatsApp di sini saja —
   tidak perlu menyentuh kode di bawahnya.
   ========================================================================= */
const CONFIG = {
  nama: "Fitria",

  music: "assets/audio/audio.mp3",
  volume: 0.8,
  loop: true,
  autoplay: true,

  images: {
    bubu: "assets/img/dudu.webp",
    dudu: "assets/img/bubu.png",
    logo: "assets/img/logo.png",
  },

  whatsapp: "6285188915925", // nomor yang akan dihubungi lewat tombol balas WhatsApp

  texts: {
    loading: "Mempersiapkan sesuatu untuk {nama} ❤️",
    audioUnlock: "❤️ Tap untuk Memulai ❤️",
    nextButton: "Lanjut ❤️",

    scene1: [
      "Hai {nama} ❤️",
      "Aku cuma mau nemenin kamu sebentar.",
      "Aku tahu...",
      "Besok adalah hari yang sangat penting.",
    ],

    scene2: [
      "Jangan takut ya.",
      "Kamu sudah belajar sejauh ini.",
      "Kamu hebat.",
      "Kamu mampu.",
      "Percaya sama diri kamu.",
      "OSCE bukan buat menjatuhkan kamu.",
      "Tapi buat menunjukkan seberapa jauh usaha kamu.",
    ],

    scene3: [
      "Boleh gugup.",
      "Tapi jangan menyerah.",
      "Tarik napas Lakukan seperti latihan..",
      "Tersenyum.",
      "Pelan-pelan.",
      "Satu station... Satu langkah...",
      "Kamu pasti bisa.",
    ],

    timelineTitle: "Perjalanan Sampai Hari Ini",
    timeline: [
      { icon: "📚", label: "Belajar" },
      { icon: "☕", label: "Begadang" },
      { icon: "📝", label: "Latihan" },
      { icon: "😵", label: "Capek" },
      { icon: "🥺", label: "Sempat ragu" },
      { icon: "❤️", label: "Tapi tetap bertahan" },
    ],

    scene5: [
      "{nama} ❤️",
      "Aku bangga sama kamu.",
      "Bukan karena hasilnya nanti.",
      "Tapi karena perjuanganmu sampai hari ini.",
      "Kamu sudah melakukan yang terbaik.",
    ],

    scene6: [
      "Besok...",
      "Jawab dengan tenang.",
      "Percaya diri.",
      "Jangan buru-buru.",
      "Kalau gugup...",
      "Ingat kalau ada orang yang selalu mendoakan kamu.",
    ],

    final: {
      bigLines: ["SEMANGAT {NAMA} KAMU PASTI BISA"],
      lines: [
        "Aku percaya sama kamu.",
        "Aku bangga sama kamu.",
        "Apapun hasilnya nanti...",
        "Kamu tetap hebat di mataku.",
        "Semangat ya sayang ❤️",
      ],
      hugButton: "❤️ Peluk Virtual",
      waReplyLabel: "💬 Balas semangat ini lewat WhatsApp",
      restartButton: "🔄 Putar Lagi",
      hugPopup: "Peluk jauh untuk {nama} 🤍",
      waReplyMessage:
        "Makasih banyak ya udah bikinin ini buat aku, aku jadi tambah semangat buat OSCE besok! ❤️",
    },
  },
};

/* =========================================================================
   DOM REFERENCES
   ========================================================================= */
const dom = {
  loadingScreen: document.getElementById("loadingScreen"),
  loadingText: document.getElementById("loadingText"),

  audioUnlock: document.getElementById("audioUnlock"),
  audioUnlockText: document.getElementById("audioUnlockText"),
  musicToggleBtn: document.getElementById("musicToggleBtn"),

  scene1: document.getElementById("scene1"),
  typewriter1: document.getElementById("typewriter1"),
  scene1Next: document.getElementById("scene1Next"),

  scene2: document.getElementById("scene2"),
  chatBubbles2: document.getElementById("chatBubbles2"),
  scene2Next: document.getElementById("scene2Next"),

  scene3: document.getElementById("scene3"),
  chatBubbles3: document.getElementById("chatBubbles3"),
  scene3Next: document.getElementById("scene3Next"),

  scene4: document.getElementById("scene4"),
  timelineTitle: document.getElementById("timelineTitle"),
  timeline: document.getElementById("timeline"),
  scene4Next: document.getElementById("scene4Next"),

  scene5: document.getElementById("scene5"),
  typewriter5: document.getElementById("typewriter5"),
  scene5Next: document.getElementById("scene5Next"),

  scene6: document.getElementById("scene6"),
  typewriter6: document.getElementById("typewriter6"),
  scene6Next: document.getElementById("scene6Next"),

  sceneFinal: document.getElementById("sceneFinal"),
  finalMascotRow: document.getElementById("finalMascotRow"),
  finalBigLines: document.getElementById("finalBigLines"),
  finalLines: document.getElementById("finalLines"),
  hugBtn: document.getElementById("hugBtn"),
  restartBtn: document.getElementById("restartBtn"),
  waReplyLink: document.getElementById("waReplyLink"),
  hugPopup: document.getElementById("hugPopup"),
  hugPopupText: document.getElementById("hugPopupText"),

  floatingLayer: document.getElementById("floatingLayer"),
  cursorTrailCanvas: document.getElementById("cursorTrail"),
  effectsCanvas: document.getElementById("effectsCanvas"),
  bgGradient: document.querySelector(".bg-gradient"),
};

/* =========================================================================
   SMALL UTILITIES
   ========================================================================= */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function randRange(min, max) {
  return Math.random() * (max - min) + min;
}

// Replaces {nama} with CONFIG.nama, and {NAMA} with the uppercase version
function replaceName(str) {
  return str
    .replaceAll("{nama}", CONFIG.nama)
    .replaceAll("{NAMA}", CONFIG.nama.toUpperCase());
}

/* =========================================================================
   MASCOT IMAGE FALLBACK
   If bubu.png / dudu.png haven't been added yet, show a soft placeholder
   circle with an emoji instead of a broken image icon.
   ========================================================================= */
function setupMascotFallbacks() {
  document.querySelectorAll("img.mascot").forEach((img) => {
    const isBubu = img.id.toLowerCase().includes("bubu");
    const emoji = isBubu ? "🐼" : "🐻";
    img.addEventListener(
      "error",
      () => {
        const placeholder = document.createElement("div");
        placeholder.className = img.className + " placeholder";
        placeholder.id = img.id;
        placeholder.textContent = emoji;
        img.replaceWith(placeholder);
      },
      { once: true },
    );
  });
}

/* =========================================================================
   AUDIO SYSTEM
   ========================================================================= */
let bgMusic = null;

function initAudio() {
  if (!CONFIG.music) {
    console.log("Background music not found.");
    bgMusic = null;
    return;
  }
  bgMusic = new Audio(CONFIG.music);
  bgMusic.loop = CONFIG.loop;
  bgMusic.volume = CONFIG.volume;
  bgMusic.addEventListener("error", () =>
    console.log("Background music not found."),
  );
  bgMusic.addEventListener("play", () => updateMusicToggleIcon(true));
  bgMusic.addEventListener("pause", () => updateMusicToggleIcon(false));
}

function playMusic() {
  if (!bgMusic) return Promise.resolve(false);
  return bgMusic
    .play()
    .then(() => true)
    .catch(() => false);
}
function pauseMusic() {
  if (bgMusic) bgMusic.pause();
}
function stopMusic() {
  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }
}
function restartMusic() {
  if (bgMusic) {
    bgMusic.currentTime = 0;
    playMusic();
  }
}
function setVolume(value) {
  if (bgMusic) bgMusic.volume = Math.min(1, Math.max(0, value));
}

function updateMusicToggleIcon(isPlaying) {
  dom.musicToggleBtn.textContent = isPlaying ? "⏸" : "▶️";
}

function waitForAudioUnlock() {
  return new Promise((resolve) => {
    dom.audioUnlock.classList.remove("hidden");
    function handler() {
      dom.audioUnlock.removeEventListener("click", handler);
      dom.audioUnlock.classList.add("hidden");
      playMusic().finally(resolve);
    }
    dom.audioUnlock.addEventListener("click", handler);
  });
}

async function ensureMusicPlaying() {
  if (!CONFIG.autoplay || !bgMusic) return;
  const started = await playMusic();
  if (!started) await waitForAudioUnlock();
}

/* =========================================================================
   SCENE / SCREEN MANAGEMENT
   ========================================================================= */
function showScreen(el) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.add("hidden");
    s.classList.remove("scene-enter");
  });
  el.classList.remove("hidden");
  void el.offsetWidth; // force reflow so the enter animation replays
  el.classList.add("scene-enter");
}

/* =========================================================================
   TYPEWRITER EFFECT — stacked, fading/zooming lines
   ========================================================================= */
function typeLine(container, text, speed = 42) {
  return new Promise((resolve) => {
    const p = document.createElement("p");
    p.className = "typewriter-line typing";
    container.appendChild(p);
    let i = 0;
    (function tick() {
      if (i <= text.length) {
        p.textContent = text.slice(0, i);
        i++;
        setTimeout(tick, speed);
      } else {
        p.classList.remove("typing");
        resolve();
      }
    })();
  });
}

async function playTypewriterSequence(
  container,
  rawLines,
  { speed = 42, linePause = 500 } = {},
) {
  container.innerHTML = "";
  for (const rawLine of rawLines) {
    await typeLine(container, replaceName(rawLine), speed);
    await sleep(linePause);
  }
}

/* =========================================================================
   CHAT BUBBLES (scene 2 & 3)
   ========================================================================= */
async function playChatBubbles(container, lines, side, { pause = 550 } = {}) {
  container.innerHTML = "";
  for (const line of lines) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble from-${side}`;
    bubble.textContent = replaceName(line);
    container.appendChild(bubble);
    await sleep(pause);
  }
}

/* =========================================================================
   AMBIENT FLOATING HEARTS / SPARKLES
   ========================================================================= */
const FLOATING_SYMBOLS = ["❤️", "✨", "💗", "💫", "🤍"];
let floatingIntervalId = null;

function spawnFloatingItem() {
  const item = document.createElement("div");
  item.className = "floating-item";
  item.textContent = randomFrom(FLOATING_SYMBOLS);
  const size = randRange(14, 30);
  const left = randRange(2, 96);
  const duration = randRange(9, 17);
  const drift = randRange(-60, 60);
  item.style.left = left + "vw";
  item.style.fontSize = size + "px";
  item.style.setProperty("--drift", drift + "px");
  item.style.animationDuration = duration + "s";
  dom.floatingLayer.appendChild(item);
  setTimeout(() => item.remove(), duration * 1000 + 200);
}

function startFloatingAmbience() {
  if (floatingIntervalId) return;
  spawnFloatingItem();
  floatingIntervalId = setInterval(spawnFloatingItem, 900);
}

/* =========================================================================
   CURSOR / TOUCH LOVE TRAIL
   ========================================================================= */
const trailCtx = dom.cursorTrailCanvas.getContext("2d");
let trailParticles = [];

function resizeCanvases() {
  [dom.cursorTrailCanvas, dom.effectsCanvas].forEach((c) => {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  });
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

function addTrailParticle(x, y) {
  trailParticles.push({
    x,
    y,
    size: randRange(8, 16),
    life: 1,
    symbol: Math.random() > 0.5 ? "❤️" : "✨",
    vy: -randRange(0.3, 0.9),
  });
}

let lastTrailTime = 0;
window.addEventListener("pointermove", (e) => {
  const now = performance.now();
  if (now - lastTrailTime < 60) return;
  lastTrailTime = now;
  addTrailParticle(e.clientX, e.clientY);
});

function renderTrail() {
  trailCtx.clearRect(
    0,
    0,
    dom.cursorTrailCanvas.width,
    dom.cursorTrailCanvas.height,
  );
  trailParticles.forEach((p) => {
    p.life -= 0.02;
    p.y += p.vy;
    trailCtx.globalAlpha = Math.max(p.life, 0);
    trailCtx.font = `${p.size}px sans-serif`;
    trailCtx.fillText(p.symbol, p.x, p.y);
  });
  trailParticles = trailParticles.filter((p) => p.life > 0);
  trailCtx.globalAlpha = 1;
  requestAnimationFrame(renderTrail);
}
requestAnimationFrame(renderTrail);

/* =========================================================================
   RIPPLE CLICK EFFECT
   ========================================================================= */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = e.clientX - rect.left - size / 2 + "px";
  ripple.style.top = e.clientY - rect.top - size / 2 + "px";
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 620);
});

/* =========================================================================
   CONFETTI / HEART RAIN / SPARKLE PARTICLE SYSTEM
   ========================================================================= */
const effectsCtx = dom.effectsCanvas.getContext("2d");
let effectParticles = [];
let effectsLoopRunning = false;

const CONFETTI_COLORS = ["#ff8fb3", "#c9a8f5", "#ffd89c", "#ffc3dd", "#ffffff"];

function spawnConfetti(count = 60, originX = null, originY = null) {
  const ox = originX ?? window.innerWidth / 2;
  const oy = originY ?? window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    effectParticles.push({
      type: "confetti",
      x: ox,
      y: oy,
      vx: randRange(-6, 6),
      vy: randRange(-9, -2),
      gravity: 0.22,
      rot: randRange(0, 360),
      rotSpeed: randRange(-10, 10),
      size: randRange(6, 11),
      color: randomFrom(CONFETTI_COLORS),
      life: 1,
      decay: randRange(0.006, 0.012),
    });
  }
  runEffectsLoop();
}

function spawnHeartRain(count = 45) {
  for (let i = 0; i < count; i++) {
    effectParticles.push({
      type: "heart",
      x: randRange(0, window.innerWidth),
      y: randRange(-120, -10),
      vx: randRange(-0.6, 0.6),
      vy: randRange(1.5, 3.2),
      gravity: 0.01,
      rot: 0,
      rotSpeed: randRange(-2, 2),
      size: randRange(14, 26),
      symbol: Math.random() > 0.5 ? "❤️" : "💕",
      life: 1,
      decay: 0.0035,
    });
  }
  runEffectsLoop();
}

function spawnSparkles(count = 30, originX = null, originY = null) {
  const ox = originX ?? window.innerWidth / 2;
  const oy = originY ?? window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    effectParticles.push({
      type: "sparkle",
      x: ox + randRange(-60, 60),
      y: oy + randRange(-60, 60),
      vx: randRange(-1, 1),
      vy: randRange(-2, -0.5),
      gravity: -0.01,
      rot: 0,
      rotSpeed: 0,
      size: randRange(10, 18),
      life: 1,
      decay: randRange(0.012, 0.02),
    });
  }
  runEffectsLoop();
}

function runEffectsLoop() {
  if (effectsLoopRunning) return;
  effectsLoopRunning = true;
  requestAnimationFrame(effectsTick);
}

function effectsTick() {
  effectsCtx.clearRect(0, 0, dom.effectsCanvas.width, dom.effectsCanvas.height);
  effectParticles.forEach((p) => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.rotSpeed;
    p.life -= p.decay;

    effectsCtx.save();
    effectsCtx.globalAlpha = Math.max(p.life, 0);
    effectsCtx.translate(p.x, p.y);
    effectsCtx.rotate((p.rot * Math.PI) / 180);

    if (p.type === "confetti") {
      effectsCtx.fillStyle = p.color;
      effectsCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
    } else if (p.type === "heart") {
      effectsCtx.font = `${p.size}px sans-serif`;
      effectsCtx.textAlign = "center";
      effectsCtx.fillText(p.symbol, 0, 0);
    } else if (p.type === "sparkle") {
      effectsCtx.font = `${p.size}px sans-serif`;
      effectsCtx.textAlign = "center";
      effectsCtx.fillText("✨", 0, 0);
    }
    effectsCtx.restore();
  });

  effectParticles = effectParticles.filter(
    (p) => p.life > 0 && p.y < dom.effectsCanvas.height + 60,
  );

  if (effectParticles.length > 0) {
    requestAnimationFrame(effectsTick);
  } else {
    effectsLoopRunning = false;
    effectsCtx.clearRect(
      0,
      0,
      dom.effectsCanvas.width,
      dom.effectsCanvas.height,
    );
  }
}

/* =========================================================================
   STATIC TEXT POPULATION
   ========================================================================= */
function populateStaticTexts() {
  dom.loadingText.textContent = replaceName(CONFIG.texts.loading);
  dom.audioUnlockText.textContent = CONFIG.texts.audioUnlock;

  dom.scene1Next.textContent = CONFIG.texts.nextButton;
  dom.scene2Next.textContent = CONFIG.texts.nextButton;
  dom.scene3Next.textContent = CONFIG.texts.nextButton;
  dom.scene4Next.textContent = CONFIG.texts.nextButton;
  dom.scene5Next.textContent = CONFIG.texts.nextButton;
  dom.scene6Next.textContent = CONFIG.texts.nextButton;

  dom.timelineTitle.textContent = CONFIG.texts.timelineTitle;

  dom.hugBtn.textContent = CONFIG.texts.final.hugButton;
  dom.restartBtn.textContent = CONFIG.texts.final.restartButton;
  dom.waReplyLink.textContent = CONFIG.texts.final.waReplyLabel;
  dom.hugPopupText.textContent = replaceName(CONFIG.texts.final.hugPopup);

  // apply the configured image sources (already set in HTML, but this keeps
  // everything driven from CONFIG in case the paths are changed at runtime)
  document.getElementById("bubuImg1").src = CONFIG.images.bubu;
  document.getElementById("duduImg1").src = CONFIG.images.dudu;
  document.getElementById("bubuImg2").src = CONFIG.images.bubu;
  document.getElementById("bubuImg3").src = CONFIG.images.bubu;
  document.getElementById("duduImg3").src = CONFIG.images.dudu;
  document.getElementById("bubuImg5").src = CONFIG.images.bubu;
  document.getElementById("duduImg5").src = CONFIG.images.dudu;
  document.getElementById("bubuImgFinal").src = CONFIG.images.bubu;
  document.getElementById("duduImgFinal").src = CONFIG.images.dudu;
}

/* =========================================================================
   SCENE 1 — OPENING
   ========================================================================= */
async function runScene1() {
  dom.scene1Next.classList.add("hidden");
  showScreen(dom.scene1);
  await playTypewriterSequence(dom.typewriter1, CONFIG.texts.scene1);
  dom.scene1Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE 2 — BUBU MENYEMANGATI
   ========================================================================= */
async function runScene2() {
  dom.scene2Next.classList.add("hidden");
  showScreen(dom.scene2);
  await playChatBubbles(dom.chatBubbles2, CONFIG.texts.scene2, "left");
  await sleep(300);
  dom.scene2Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE 3 — DUDU IKUT MENYEMANGATI
   ========================================================================= */
async function runScene3() {
  dom.scene3Next.classList.add("hidden");
  showScreen(dom.scene3);
  await playChatBubbles(dom.chatBubbles3, CONFIG.texts.scene3, "right");
  await sleep(300);
  dom.scene3Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE 4 — TIMELINE PERJUANGAN
   ========================================================================= */
async function runScene4() {
  dom.scene4Next.classList.add("hidden");
  dom.timeline.innerHTML = "";
  showScreen(dom.scene4);

  CONFIG.texts.timeline.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `<span class="t-icon">${item.icon}</span><span class="t-label">${item.label}</span>`;
    dom.timeline.appendChild(el);
  });

  const items = dom.timeline.querySelectorAll(".timeline-item");
  for (const item of items) {
    item.classList.add("visible");
    await sleep(380);
  }
  await sleep(300);
  dom.scene4Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE 5 — BANGGA
   ========================================================================= */
async function runScene5() {
  dom.scene5Next.classList.add("hidden");
  showScreen(dom.scene5);
  await playTypewriterSequence(dom.typewriter5, CONFIG.texts.scene5);
  dom.scene5Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE 6 — PESAN UNTUK BESOK
   ========================================================================= */
async function runScene6() {
  dom.scene6Next.classList.add("hidden");
  showScreen(dom.scene6);
  spawnConfetti(20, window.innerWidth / 2, window.innerHeight * 0.3);
  spawnHeartRain(18);
  await playTypewriterSequence(dom.typewriter6, CONFIG.texts.scene6);
  await sleep(300);
  dom.scene6Next.classList.remove("hidden");
}

/* =========================================================================
   SCENE FINAL — SEMANGAT & PELUKAN
   ========================================================================= */
async function runSceneFinal() {
  dom.finalBigLines.innerHTML = "";
  dom.finalLines.innerHTML = "";
  dom.hugBtn.classList.add("hidden");
  dom.restartBtn.classList.add("hidden");
  dom.waReplyLink.classList.add("hidden");
  dom.finalMascotRow.classList.remove("hugging", "hug-squeeze");

  dom.bgGradient.classList.add("bright");
  showScreen(dom.sceneFinal);

  spawnConfetti(90, window.innerWidth / 2, window.innerHeight * 0.35);
  spawnHeartRain(55);
  spawnSparkles(40, window.innerWidth / 2, window.innerHeight * 0.4);

  await sleep(400);
  dom.finalMascotRow.classList.add("hugging");

  for (const line of CONFIG.texts.final.bigLines) {
    const el = document.createElement("p");
    el.className = "final-big-line";
    el.textContent = replaceName(line);
    dom.finalBigLines.appendChild(el);
    await sleep(650);
  }

  await sleep(400);
  await playTypewriterSequence(dom.finalLines, CONFIG.texts.final.lines);

  const waMessage = CONFIG.texts.final.waReplyMessage;
  dom.waReplyLink.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  dom.hugBtn.classList.remove("hidden");
  dom.restartBtn.classList.remove("hidden");
  dom.waReplyLink.classList.remove("hidden");
}

function showHugPopup() {
  dom.hugPopup.classList.remove("hidden");
  setTimeout(() => dom.hugPopup.classList.add("hidden"), 2500);
}

function handleHugClick() {
  dom.finalMascotRow.classList.add("hug-squeeze");
  spawnFloatingHeartBurst();
  spawnSparkles(20, window.innerWidth / 2, window.innerHeight * 0.4);
  showHugPopup();
  setTimeout(() => dom.finalMascotRow.classList.remove("hug-squeeze"), 500);
}

// a quick extra burst of floating hearts rising from the bottom, used on hug
function spawnFloatingHeartBurst() {
  for (let i = 0; i < 14; i++) {
    setTimeout(() => spawnFloatingItem(), i * 60);
  }
}

function handleRestart() {
  dom.bgGradient.classList.remove("bright");
  dom.finalMascotRow.classList.remove("hugging", "hug-squeeze");
  restartMusic();
  runScene1();
}

/* =========================================================================
   MUSIC TOGGLE BUTTON
   ========================================================================= */
function handleMusicToggleClick() {
  if (!bgMusic) return;
  if (bgMusic.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

/* =========================================================================
   INIT
   ========================================================================= */
function wireEvents() {
  dom.scene1Next.addEventListener("click", runScene2);
  dom.scene2Next.addEventListener("click", runScene3);
  dom.scene3Next.addEventListener("click", runScene4);
  dom.scene4Next.addEventListener("click", runScene5);
  dom.scene5Next.addEventListener("click", runScene6);
  dom.scene6Next.addEventListener("click", runSceneFinal);

  dom.hugBtn.addEventListener("click", handleHugClick);
  dom.restartBtn.addEventListener("click", handleRestart);
  dom.musicToggleBtn.addEventListener("click", handleMusicToggleClick);
}

async function init() {
  populateStaticTexts();
  initAudio();
  setupMascotFallbacks();
  wireEvents();
  startFloatingAmbience();

  showScreen(dom.loadingScreen);
  await sleep(3000);

  dom.musicToggleBtn.classList.remove("hidden");
  await ensureMusicPlaying();
  await runScene1();
}

document.addEventListener("DOMContentLoaded", init);
