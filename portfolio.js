const $ = selector => document.querySelector(selector);
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = $('#intro'), nav = $('nav'), menu = $('#menu'), dropdown = $('details');
function theme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#theme').textContent = dark ? '☀' : '☾';
}
let last = 0;
try {
  theme(localStorage.theme === 'dark');
  last = Number(localStorage.lastIntro || 0);
} catch {}
$('#theme').onclick = () => {
  theme(!document.body.classList.contains('dark'));
  try { localStorage.theme = document.body.className; } catch {}
};
function closeMenu() {
  dropdown.open = false;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
menu.onclick = () => menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('details, #menu') || e.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenu(); finish(); }
});
function finish() {
  intro.hidden = true;
  document.documentElement.classList.remove('loading');
}
function play() {
  if (!intro.hidden) return;
  try { localStorage.lastIntro = Date.now(); } catch {}
  intro.classList.remove('exit');
  intro.hidden = false;
  document.documentElement.classList.add('loading');
  const start = performance.now();
  function tick(t) {
    if (intro.hidden) return;
    const percent = Math.min(100,Math.max(0,Math.round((t-start)/(motion?21:5))));
    $('.track div').style.width = percent+'%';
    $('.count span').textContent = percent+'%';
    if (percent < 100) return requestAnimationFrame(tick);
    intro.classList.add('exit');
    setTimeout(finish,motion?1050:0);
  }
  requestAnimationFrame(tick);
}
[...'Maida Kosser'].forEach((letter,index) => {
  const el = document.createElement('span');
  el.textContent = letter;
  el.style.animationDelay = index*45+'ms';
  $('#letters').append(el);
});
$('#replay').onclick = play;
if (motion && !location.hash && Date.now()-last > 1800000) play();
if (motion) {
  const phrases = ['responsive interfaces','mobile dashboards','REST and GraphQL APIs','full-stack applications'];
  let index = 0, length = 0, direction = 1;
  function type() {
    const phrase = phrases[index];
    length += direction;
    $('#words').textContent = phrase.slice(0,length);
    if (length === phrase.length) direction = -1;
    if (!length) { index = (index+1)%phrases.length; direction = 1; }
    setTimeout(type,length===phrase.length?1900:direction===1?85:36);
  }
  setTimeout(type,intro.hidden?100:2950);
}
const links = [...nav.querySelectorAll('a')].sort((a,b)=> $(a.hash).offsetTop - $(b.hash).offsetTop);
function highlight() {
  const current = links.filter(a => $(a.hash).getBoundingClientRect().top <= 130).pop();
  for (const a of links) a.classList.toggle('active',a === (innerHeight+scrollY>=document.body.offsetHeight-2?links.at(-1):current));
}
addEventListener('scroll',highlight);
highlight();
