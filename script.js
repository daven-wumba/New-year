// ===== 1. MESSAGES DE LA PAGE 1 =====
const messages = [
  "« Que cette nouvelle année 2027 illumine chacun de vos projets, réalise vos rêves les plus chers et vous apporte santé, succès et bonheur infini. »",
  "« Une nouvelle page s'ouvre : laissez derrière vous les doutes et avancez avec audace, passion et détermination vers de grandes réussites. »",
  "« Meilleurs vœux pour 2027 ! Que chaque jour soit rempli de lumière dorée, de belles opportunités et de moments inoubliables avec vos proches. »"
];

let currentMsg = 0;
const messageText = document.getElementById("messageText");
const dots = document.querySelectorAll(".dot");

function showMessage(index) {
  currentMsg = (index + messages.length) % messages.length;
  messageText.style.opacity = "0";
  setTimeout(() => {
    messageText.textContent = messages[currentMsg];
    messageText.style.opacity = "1";
  }, 220);

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentMsg);
  });
}

document.getElementById("prevMsg").addEventListener("click", () => showMessage(currentMsg - 1));
document.getElementById("nextMsg").addEventListener("click", () => showMessage(currentMsg + 1));
dots.forEach((dot) => {
  dot.addEventListener("click", () => showMessage(Number(dot.dataset.index)));
});

// ===== 2. POUSSIÈRE D'OR / NEIGE DE FOND =====
const bgCanvas = document.getElementById("bgCanvas");
const bgCtx = bgCanvas.getContext("2d");
let snowParticles = [];

function resizeCanvases() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function initSnow() {
  snowParticles = [];
  for (let i = 0; i < 85; i++) {
    snowParticles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 2.2 + 0.6,
      speedY: Math.random() * 0.8 + 0.25,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.7 + 0.2
    });
  }
}

function animateSnow() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  for (const p of snowParticles) {
    bgCtx.beginPath();
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(255, 215, 90, ${p.alpha})`;
    bgCtx.fill();

    p.y += p.speedY;
    p.x += p.speedX;
    if (p.y > bgCanvas.height) {
      p.y = -5;
      p.x = Math.random() * bgCanvas.width;
    }
  }
  requestAnimationFrame(animateSnow);
}

// ===== 3. NAVIGATION & COMPTE À REBOURS (1 -> 2 -> 3) =====
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const countdownOverlay = document.getElementById("countdownOverlay");
const countdownNumber = document.getElementById("countdownNumber");
const revealContainer = document.getElementById("revealContainer");
const page2Controls = document.getElementById("page2Controls");

let fireworksActive = false;
let autoLaunchTimer = null;

function startExperience() {
  page1.classList.remove("active");
  page2.classList.add("active");
  revealContainer.classList.add("hidden");
  page2Controls.classList.add("hidden");
  countdownOverlay.classList.remove("hidden");
  fireworksActive = false;
  clearInterval(autoLaunchTimer);

  let count = 1;
  countdownNumber.textContent = count;
  resetNumberAnimation();

  const timer = setInterval(() => {
    count++;
    if (count <= 3) {
      countdownNumber.textContent = count;
      resetNumberAnimation();
    } else {
      clearInterval(timer);
      countdownOverlay.classList.add("hidden");
      revealContainer.classList.remove("hidden");
      page2Controls.classList.remove("hidden");
      startFireworksShow();
    }
  }, 1000);
}

function resetNumberAnimation() {
  countdownNumber.style.animation = "none";
  void countdownNumber.offsetWidth;
  countdownNumber.style.animation = "popNumber 0.9s ease-out forwards";
}

document.getElementById("startBtn").addEventListener("click", startExperience);
document.getElementById("replayBtn").addEventListener("click", startExperience);
document.getElementById("homeBtn").addEventListener("click", () => {
  fireworksActive = false;
  clearInterval(autoLaunchTimer);
  page2.classList.remove("active");
  page1.classList.add("active");
});

// ===== 4. FEUX D'ARTIFICE DORÉS INTERACTIFS =====
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas.getContext("2d");
let sparks = [];

const goldColors = ["#ffd700", "#ffec8b", "#fff5cc", "#f5b700", "#ffae00"];

function createFirework(x, y) {
  const particleCount = 80 + Math.floor(Math.random() * 45);
  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.15;
    const speed = Math.random() * 5.5 + 1.8;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.01,
      size: Math.random() * 2.5 + 1,
      color: goldColors[Math.floor(Math.random() * goldColors.length)]
    });
  }
}

function startFireworksShow() {
  fireworksActive = true;
  // Salve d'ouverture
  createFirework(fwCanvas.width * 0.5, fwCanvas.height * 0.35);
  setTimeout(() => createFirework(fwCanvas.width * 0.28, fwCanvas.height * 0.3), 280);
  setTimeout(() => createFirework(fwCanvas.width * 0.72, fwCanvas.height * 0.32), 550);

  autoLaunchTimer = setInterval(() => {
    if (!fireworksActive) return;
    const rx = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
    const ry = Math.random() * fwCanvas.height * 0.45 + fwCanvas.height * 0.1;
    createFirework(rx, ry);
  }, 950);
}

function animateFireworks() {
  fwCtx.fillStyle = "rgba(5, 5, 5, 0.22)";
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.055; // gravité
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    fwCtx.save();
    fwCtx.globalAlpha = s.alpha;
    fwCtx.beginPath();
    fwCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    fwCtx.fillStyle = s.color;
    fwCtx.shadowColor = s.color;
    fwCtx.shadowBlur = 10;
    fwCtx.fill();
    fwCtx.restore();
  }

  requestAnimationFrame(animateFireworks);
}

fwCanvas.addEventListener("click", (e) => {
  if (fireworksActive) {
    createFirework(e.clientX, e.clientY);
  }
});

// Initialisation
window.addEventListener("resize", resizeCanvases);
resizeCanvases();
initSnow();
animateSnow();
animateFireworks();

