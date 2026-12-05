/* ============ HALO // ONYX TERMINAL — script.js ============ */

// ---------- Boot sequence ----------
const bootLines = [
  "UNSECURE-FORERUNNER CIPHER SUITE v4.7",
  "> HANDSHAKE WITH NAVBUOY 0311 ......... OK",
  "> DECRYPTING UEG CHANNEL .............. OK",
  "> Mjolnir armor telemetry ............. LINKED",
  "> Shield calibration .................. NOMINAL",
  "> WELCOME BACK, SPARTAN-117.",
];

const bootText = document.getElementById("boot-text");
const overlay = document.getElementById("boot-overlay");
let bootIdx = 0;

function runBoot() {
  if (bootIdx < bootLines.length) {
    bootText.textContent += bootLines[bootIdx++] + "\n";
    setTimeout(runBoot, 380);
  } else {
    setTimeout(closeBoot, 700);
  }
}
function closeBoot() { overlay.classList.add("done"); }

document.getElementById("skip-boot").addEventListener("click", closeBoot);
runBoot();

// ---------- Live clock ----------
const clockEl = document.getElementById("clock");
function tickClock() {
  const d = new Date();
  clockEl.textContent = d.toTimeString().slice(0, 8) + " // " + d.getUTCDate() + "." + (d.getUTCMonth() + 1);
}
setInterval(tickClock, 1000);
tickClock();

// ---------- Visor theme cycling ----------
const themes = ["green", "blue", "amber"];
document.getElementById("theme-toggle").addEventListener("click", () => {
  const cur = document.body.dataset.theme;
  const next = themes[(themes.indexOf(cur) + 1) % themes.length];
  document.body.dataset.theme = next;
});

// ---------- Weapon dossiers ----------
const weapons = {
  ma5b:     { name: "MA5B INDIVIDUAL COMBAT WEAPON", desc: "The standard-issue UNSC rifle. Coil-driven, 60-round magazine, reliable in every theatre from Reach to the Ark.", dmg: 45, rng: 70, rof: 80 },
  br:       { name: "BR55 PERSONAL DEFENCE WEAPON", desc: "Covenant-designed three-round burst rifle. Devastating at mid-range — master its rhythm and nothing survives a clean headshot chain.", dmg: 65, rng: 75, rof: 40 },
  rocket:   { name: "M41 SIDEWINDER MISSILE SYSTEM", desc: "Heavy anti-vehicle launcher. Lock-on capable. Best used on fast movers and anything with a shield bubble that hates the taste of plasma.", dmg: 95, rng: 60, rof: 20 },
  sentinel: { name: "FORERUNNER SENTINEL BEAM", desc: "Salvaged anti-gravity drone tech. Fires a sustained hard-light lance — proof that the old builders never lost a step.", dmg: 85, rng: 90, rof: 55 },
};

document.querySelectorAll(".weapon-card").forEach(card => {
  card.addEventListener("click", () => {
    const w = weapons[card.dataset.weapon];
    document.getElementById("dossier-title").textContent = w.name;
    document.getElementById("dossier-desc").textContent = w.desc;
    document.getElementById("bar-dmg").style.width = w.dmg + "%";
    document.getElementById("bar-rng").style.width = w.rng + "%";
    document.getElementById("bar-rof").style.width = w.rof + "%";
    const d = document.getElementById("weapon-dossier");
    d.classList.remove("hidden");
    d.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

// ---------- Nav active state on scroll ----------
const sections = ["hero", "armory", "missions", "intel"];
window.addEventListener("scroll", () => {
  let current = "hero";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
  }
  document.querySelectorAll(".nav-link").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// ---------- Animated intel stats on reveal ----------
function animateValue(el, target, suffix = "%") {
  let v = 0;
  const step = () => {
    v += Math.max(1, Math.round(target / 40));
    if (v >= target) v = target;
    el.textContent = v + suffix;
    if (v < target) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting || e.target.dataset.done) return;
    e.target.dataset.done = "1";
    if (e.target.id === "shields-val") { animateValue(e.target, 100); document.getElementById("shield-bar").style.width = "100%"; }
    if (e.target.id === "systems-val") { animateValue(e.target, 97); document.getElementById("systems-bar").style.width = "97%"; }
  });
}, { threshold: 0.6 });

["shields-val", "systems-val"].forEach(id => io.observe(document.getElementById(id)));

// ---------- Starfield canvas (drifting space dust) ----------
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function initStars() {
  stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    z: Math.random() * 1.5 + 0.3,
    s: Math.random() * 1.6 + 0.4,
  }));
}
initStars();

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const hud = getComputedStyle(document.body).getPropertyValue("--hud").trim() || "#59ff8a";
  stars.forEach(st => {
    st.x += st.z * 0.25;
    if (st.x > canvas.width) { st.x = 0; st.y = Math.random() * canvas.height; }
    ctx.globalAlpha = 0.25 + st.z * 0.4;
    ctx.fillStyle = hud;
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}
drawStars();