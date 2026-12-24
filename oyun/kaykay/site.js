// Klipler yalnız ekrandayken oynar; "hareketi azalt" açıksa ilk karede durur.
const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!az && 'IntersectionObserver' in window) {
  const goz = new IntersectionObserver((l) => l.forEach(({ target: v, isIntersecting }) => (isIntersecting ? v.play().catch(() => {}) : v.pause())), { threshold: 0.2 });
  document.querySelectorAll('video[data-oyna]').forEach((v) => goz.observe(v));
}
// Tanıtım filmi: pencere açılınca başlar, kapanınca durur.
const film = document.getElementById('film');
if (film) {
  const v = film.querySelector('video');
  film.addEventListener('shown.bs.modal', () => v.play().catch(() => {}));
  film.addEventListener('hide.bs.modal', () => v.pause());
}
// Gizlilik sayfası: #en ile başlayan adres İngilizce bölümü açar.
const dil = () => {
  const en = document.getElementById('dil-en');
  if (!en) return;
  const h = location.hash.slice(1);
  if (h.startsWith('en')) bootstrap.Tab.getOrCreateInstance(en).show();
  else if (h) bootstrap.Tab.getOrCreateInstance(document.getElementById('dil-tr')).show();
  if (h) setTimeout(() => (h === 'en' || h === 'tr' ? scrollTo(0, 0) : document.getElementById(h)?.scrollIntoView()), 200);
};
addEventListener('hashchange', dil); dil();
// Telefonda menüden seçim yapılınca önce menü kapanır, sonra bölüme gidilir (menü kapanınca sayfa kaydığı için).
const menu = document.getElementById('menu');
menu.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (o) => {
  if (!menu.classList.contains('show')) return;
  o.preventDefault();
  menu.addEventListener('hidden.bs.collapse', () => { location.hash = a.hash; document.querySelector(a.hash).scrollIntoView(); }, { once: true });
  bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
