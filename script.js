// Animations only start when JS works; without JS everything stays visible
document.documentElement.classList.add('js');

// Hero intro: title rises, photo slides up, note and button fade in
window.addEventListener('load', () => {
  requestAnimationFrame(() => document.body.classList.add('loaded'));
});

// Reveal blocks when they scroll into view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Muted project video plays only while visible
const vio = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
}, { threshold: 0.3 });
document.querySelectorAll('.card video').forEach((v) => vio.observe(v));

// Contact form: check fields, then open Telegram chat with the message copied
const form = document.getElementById('form');
const status = document.getElementById('formStatus');
form.addEventListener('input', () => { status.textContent = ''; status.className = 'form-status'; });
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.name.trim() || !d.phone.trim()) {
    status.textContent = 'Ismingiz va telefon raqamingizni yozing.';
    status.className = 'form-status err';
    return;
  }
  const text = `Salom, Botirjon! Men ${d.name}.\nTelefon: ${d.phone}${d.tg ? `\nTelegram: ${d.tg}` : ''}${d.msg ? `\n\n${d.msg}` : ''}`;
  try { await navigator.clipboard.writeText(text); } catch (_) {}
  status.textContent = "Xabaringiz nusxalandi. Telegram ochilyapti, uni chatga joylab yuboring.";
  status.className = 'form-status ok';
  window.open('https://t.me/BG_1122', '_blank', 'noopener');
});

// Hero: the first word of the note changes every 2 seconds
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rot = document.getElementById('rotator');
if (rot && !reduceMotion) {
  const words = ['Veb-saytlar', 'Telegram botlar', 'Reels videolar', 'Ilovalar', 'Animatsiyalar'];
  let n = 0;
  setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => { n = (n + 1) % words.length; rot.textContent = words[n]; rot.classList.remove('out'); }, 300);
  }, 2200);
}

// Hero: stickers shift slightly with the mouse (desktop only)
if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
  const floats = document.querySelectorAll('.hf');
  document.querySelector('.hero').addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    floats.forEach((f) => { const d = Number(f.dataset.depth); f.style.translate = `${x * d}px ${y * d}px`; });
  });
}
