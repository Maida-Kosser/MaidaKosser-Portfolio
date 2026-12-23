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
  $('#skills-nav').open=false;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
document.addEventListener('click',event=>{
  if(!event.target.closest('#menu, #skills-nav summary')) closeMenu();
});
nav.addEventListener('focusout',event=>{
  if(event.relatedTarget && !nav.contains(event.relatedTarget)) $('#skills-nav').open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){intro.hidden=true; closeMenu()}
});
function play(){
  try{localStorage.lastIntro=Date.now()}catch{}
  if(!intro.hidden) return;
  intro.hidden=false;
  const start=performance.now();
  function progress(now){
    if(intro.hidden) return;
    const n=motion ? Math.min(100,Math.floor((now-start)/12)) : 100;
    $('#percent').textContent=n+'%';
    $('.ink').style.setProperty('--progress',n+'%');
    if(n<100) requestAnimationFrame(progress);
    else setTimeout(()=>intro.hidden=true,motion?460:750);
  }
  progress(start);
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

if(motion){
  const words=$('#typed');
  const phrases=[words.textContent, 'inventory systems', 'solar dashboards', 'REST and GraphQL APIs'];
  let i=0, removing=true, timer;
  function type(){
    const phrase=phrases[i];
    const length=words.textContent.length+(removing?-1:1);
    words.textContent=phrase.slice(0,length);
    if(!length){i=(i+1)%phrases.length;removing=false}
    if(length===phrase.length) removing=true;
    timer=setTimeout(type,length===phrase.length?2400:removing?35:75);
  }
  if(window.IntersectionObserver) new IntersectionObserver(([entry])=>{
    clearTimeout(timer);
    if(entry.isIntersecting) timer=setTimeout(type,2400);
  }).observe(words);
}
