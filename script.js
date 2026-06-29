/* ============================================================
   Für meine Mini Maus 💕
   ============================================================ */

const $ = (s) => document.querySelector(s);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Hintergrund-Herzchen ---------- */
const bg = $('#bgHearts');
const HEARTS = ['💕', '💖', '💗', '🩷', '✨', '🎀', '🐭'];
function spawnHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = HEARTS[(Math.random() * HEARTS.length) | 0];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (0.9 + Math.random() * 1.6).toFixed(2) + 'rem';
  const dur = 6 + Math.random() * 6;
  h.style.animationDuration = dur.toFixed(2) + 's';
  h.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
  bg.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000 + 200);
}
setInterval(spawnHeart, 600);
for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 220);

/* ---------- Konfetti-Regen ---------- */
const CONFETTI = ['💕', '💖', '🎀', '✨', '🌸', '💗', '⭐', '🐭', '🩷'];
function burst(n = 60) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.textContent = CONFETTI[(Math.random() * CONFETTI.length) | 0];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = (1 + Math.random() * 1.8).toFixed(2) + 'rem';
    const dur = 2.5 + Math.random() * 2.5;
    c.style.animationDuration = dur.toFixed(2) + 's';
    c.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), (dur + 0.7) * 1000);
  }
}

/* ---------- Screen-Wechsel ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');
  el.scrollTop = 0;
}

/* ---------- Fotos laden (findet die Bilder automatisch) ---------- */
function loadPhoto(slot) {
  const base = slot.dataset.base;
  const dirs = ['images/', ''];
  const exts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'JPG', 'JPEG', 'PNG', 'GIF', 'WEBP'];
  const candidates = [];
  for (const d of dirs) for (const e of exts) candidates.push(`${d}${base}.${e}`);

  let i = 0;
  const img = new Image();
  img.alt = slot.dataset.label || '';
  img.onload = () => {
    slot.classList.add('has-img');
    slot.prepend(img);
  };
  img.onerror = () => {
    i++;
    if (i < candidates.length) img.src = candidates[i];
  };
  img.src = candidates[0];
}
// Beide Bilder schon mal vorladen, damit sie sofort da sind (kein Nachladen)
loadPhoto($('#villainPhoto'));
loadPhoto($('#dogPhoto'));

/* ============================================================
   SCREEN 1 – Ja / Nein
   ============================================================ */
const noBtn = $('#noBtn');
const yesBtn = $('#yesBtn');
const hint1 = $('#hint1');
let noGone = false;
let answered = false;

function poofNo(e) {
  if (noGone) return;
  if (e) e.preventDefault();
  noGone = true;

  // Rauchwölkchen an der Stelle des Buttons
  const r = noBtn.getBoundingClientRect();
  const puff = document.createElement('div');
  puff.className = 'puff';
  puff.textContent = '💨';
  puff.style.left = r.left + r.width / 2 + 'px';
  puff.style.top = r.top + r.height / 2 + 'px';
  document.body.appendChild(puff);
  setTimeout(() => puff.remove(), 900);

  noBtn.classList.add('poofing');
  setTimeout(() => { noBtn.style.display = 'none'; }, 450);

  // Ja wird unwiderstehlich
  yesBtn.classList.add('solo');
  hint1.textContent = 'nur noch eine richtige Antwort 😌';
  hint1.classList.add('show');
}
noBtn.addEventListener('mouseenter', poofNo);
noBtn.addEventListener('click', poofNo);
noBtn.addEventListener('touchstart', poofNo, { passive: false });

yesBtn.addEventListener('click', () => {
  if (answered) return;
  answered = true;
  burst(80);
  showScreen('screen2');
  setTimeout(() => burst(45), 550);
});

/* ============================================================
   SCREEN 2 – mhmmm 🤔
   ============================================================ */
$('#curiousBtn').addEventListener('click', () => {
  showScreen('screen3');
  runFalls();
});

/* ============================================================
   SCREEN 3 – FALLS ... und falls nicht? ... Capri!
   ============================================================ */
let fallsStarted = false;
async function runFalls() {
  if (fallsStarted) return;
  fallsStarted = true;

  $('#fallsText').classList.add('show');
  await wait(2800);

  $('#fallsNotReveal').classList.add('show');
  await wait(3200);

  // Capri auf eigener Seite – kein Scrollen nötig
  showScreen('screen4');
  burst(70);
  setTimeout(() => burst(45), 1500);
}
