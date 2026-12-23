const $ = selector => document.querySelector(selector);
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = $('#intro'), nav = $('nav'), menu = $('#menu');
function theme(dark) {
  document.body.classList.toggle('dark',dark);
  $('#theme').textContent=dark?'☀':'☾';
}
let last=0;
try { theme(localStorage.theme==='dark'); last=Number(localStorage.lastIntro || 0); } catch {}
$('#theme').onclick=()=>{
  theme(!document.body.classList.contains('dark'));
  try {localStorage.theme=document.body.className} catch {}
};
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
function closeMenu(){
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
document.addEventListener('click',event=>{if(!event.target.closest('#menu'))closeMenu()});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){intro.hidden=true; closeMenu()}
});
function play(){
  try{localStorage.lastIntro=Date.now()}catch{}
  intro.hidden=false;
  setTimeout(()=>intro.hidden=true, motion?1350:750);
}
$('#replay').onclick=play;
if(motion && !location.hash && Date.now()-last>1800000)play();
const links=[...nav.querySelectorAll('a')];
function highlight(){
  const active=links.filter(link=>$(link.hash).getBoundingClientRect().top<=145).pop();
  links.forEach(link=>link.classList.toggle('active',link===active));
}
addEventListener('scroll',highlight,{passive:true});
highlight();
