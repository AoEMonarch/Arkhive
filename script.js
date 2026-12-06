/* ═══════════════════════════════════════════
   ARKHIVE — arkhive.cc  ·  script.js
   ═══════════════════════════════════════════ */

// ── Typewriter hero line ──
const typeLines = [
  "> STATUS: COLONY OFFLINE. AWAITING COLONISTS_",
  "> OBJECTIVE: BUILD A CIVILISATION. KEEP IT ALIVE_",
  "> WARNING: EVERY SYSTEM IS INTERCONNECTED_",
  "> THE ARKHIVE PRESERVES HUMANITY — HUMANITY PRESERVES THE ARKHIVE_"
];
const typeEl = document.getElementById("typeline");
let tl = 0, tc = 0, deleting = false;

function typeLoop() {
  const line = typeLines[tl];
  if (!deleting) {
    tc++;
    typeEl.textContent = "> " + line.slice(2, tc) + (tc >= line.length - 2 ? "█" : "");
    if (tc >= line.length) { deleting = true; return setTimeout(typeLoop, 2600); }
    setTimeout(typeLoop, 42);
  } else {
    tc -= 3;
    typeEl.textContent = "> " + line.slice(2, Math.max(0, tc)) + "█";
    if (tc <= 0) { deleting = false; tl = (tl + 1) % typeLines.length; return setTimeout(typeLoop, 400); }
    setTimeout(typeLoop, 14);
  }
}
typeLoop();

// ── Sol counter (slow ambient tick) ──
const solEl = document.getElementById("solCounter");
let sol = 0;
setInterval(() => { sol++; solEl.textContent = String(sol).padStart(4, "0"); }, 4000);

// ── Hero pop counter ──
document.querySelectorAll(".sb-val[data-count]").forEach(el => {
  const target = parseInt(el.dataset.count, 10);
  let n = 0;
  const step = () => {
    n += Math.max(1, Math.round((target - n) / 4));
    el.textContent = Math.min(n, target);
    if (n < target) requestAnimationFrame(step);
  };
  step();
});

// ── Reveal on scroll ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ── Mobile nav ──
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ── Random colonist generator (the heart of the site) ──
const firstNames = ["Elara", "Dmitri", "Wen", "Kofi", "Ingrid", "Rafael", "Amara", "Yuki", "Boris", "Talia", "Omar", "Freya", "Chen", "Nadia", "Lucas", "Zara", "Henrik", "Priya", "Malik", "Sora"];
const surnames = ["Vasquez", "Okonkwo", "Lindqvist", "Petrov", "Tanaka", "Moreau", "Adeyemi", "Kowalski", "Hassan", "Nakamura", "Bergström", "Silva", "Osei", "Volkov", "Rahim", "Chastain"];
const traits = ["HARDWORKING", "LAZY", "SOCIABLE", "INTROVERTED", "RESILIENT", "ANXIOUS", "CURIOUS", "FRUGAL"];
const jobs = ["ENGINEER", "TECHNICIAN", "BOTANIST", "MEDIC", "SCIENTIST", "LOGISTICS WORKER", "GENERALIST"];
const quotes = [
  "signed up for the stars, not the maintenance schedule.",
  "misses rain. badly.",
  "sleeps in 4-hour cycles. voluntarily.",
  "keeps a photo of Earth in their quarters.",
  "trusts the hydroponics bay more than the engineers.",
  "morale rises whenever the oxygen scrubbers hum.",
  "has a contingency plan for the contingency plan.",
  "will not discuss what happened before the ARKHIVE."
];

const term = document.getElementById("colonistTerminal");
const rollBtn = document.getElementById("rollColonist");

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function rollColonist() {
  const name = pick(firstNames) + " " + pick(surnames);
  const job = pick(jobs);
  const traitCount = Math.random() < 0.4 ? 2 : 1;
  const rolled = [];
  while (rolled.length < traitCount) {
    const t = pick(traits);
    if (!rolled.includes(t)) rolled.push(t);
  }
  const needs = {
    HUNGER: 35 + Math.floor(Math.random() * 60),
    HYDRATION: 35 + Math.floor(Math.random() * 60),
    REST: 25 + Math.floor(Math.random() * 70),
    MORALE: 30 + Math.floor(Math.random() * 65)
  };

  const lines = [
    { text: "> ARCHIVE QUERY: RANDOM COLONIST_", hl: false },
    { text: "", br: true },
    { text: "NAME      : " + name, hl: true },
    { text: "PROFESSION : " + job, hl: false },
    { text: "TRAITS     : " + rolled.join(" / "), hl: false },
    { text: "──────────────────────────────", hl: false },
    { text: bar("HUNGER  ", needs.HUNGER), hl: false },
    { text: bar("HYDRATION", needs.HYDRATION), hl: false },
    { text: bar("REST     ", needs.REST), hl: false },
    { text: bar("MORALE   ", needs.MORALE), hl: false },
    { text: "──────────────────────────────", hl: false },
    { text: "NOTE      : \"" + pick(quotes) + "\"", hl: true },
    { text: "", br: true },
    { text: "> QUERY COMPLETE. RECORD STORED IN THE ARKHIVE_", hl: false }
  ];

  // clear old lines (keep nothing — regenerate)
  term.innerHTML = "";
  lines.forEach((ln, i) => {
    setTimeout(() => {
      const div = document.createElement("div");
      div.className = "t-line" + (ln.hl ? " hl" : "");
      if (ln.br) { div.innerHTML = "&nbsp;"; } else { div.textContent = ln.text; }
      term.appendChild(div);
    }, i * 90);
  });
}

function bar(label, val) {
  const filled = Math.round(val / 10);
  return label + ": " + "█".repeat(filled) + "░".repeat(10 - filled) + " " + val + "%";
}

rollBtn.addEventListener("click", rollColonist);

// initial roll once section is visible
const termObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { rollColonist(); termObserver.disconnect(); }
  });
}, { threshold: 0.4 });
termObserver.observe(term);

// ── Randomly flicker the O₂ status value for atmosphere ──
const o2 = document.querySelector(".sb-val.warn");
setInterval(() => {
  const bad = Math.random() < 0.5;
  o2.textContent = bad ? "▼" : "▲";
  o2.classList.toggle("warn", bad);
  o2.classList.toggle("ok", !bad);
}, 6000);