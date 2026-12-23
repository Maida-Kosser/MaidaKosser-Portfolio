(() => {
  const all = selector => [...document.querySelectorAll(selector)];
  $('#year').textContent = new Date().getFullYear();
  function scrollState() {
    const fraction = scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1);
    $('#progress').style.width = Math.min(100, 100 * fraction) + '%';
    $('#top').classList.toggle('show', scrollY > 500);
  }
  addEventListener('scroll', scrollState, {passive:true});
  scrollState();

  if (motion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        entry.target.animate([{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0'}],
          {duration:540, delay:Math.min(i,4)*55, easing:'ease-out',fill:'backwards'});
        observer.unobserve(entry.target);
      });
    });
    all('.heading,.story,article,form,.credentials,.facts,.terminal').forEach(el=>observer.observe(el));
  }
  function select(items, active) {
    items.forEach(el=>el.setAttribute('aria-pressed',el===active));
  }
  const filters=all('[data-group]');
  filters.forEach(button=>button.onclick=()=>{
    select(filters,button);
    const group=button.dataset.group;
    all('[data-category]').forEach(card=>{
      card.hidden=group!=='0' && group!==card.dataset.category;
    });
  });
  const tabs=all('[data-pane]');
  tabs.forEach(button=>button.onclick=()=>{
    select(tabs,button);
    tabs.forEach(tab=>$('#'+tab.dataset.pane).hidden=tab!==button);
  });
  all('[data-open]').forEach(button=>button.onclick=()=>$('#'+button.dataset.open).showModal());
  all('dialog').forEach(dialog=>{
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()};
  });

  const cards=all('.credentials a');
  let center=0;
  function draw(wall=false){
    select([$('#wall'),$('#carousel')],wall?$('#wall'):$('#carousel'));
    $('.credentials').classList.toggle('wall',wall);
    $('.arrows').hidden=wall;
    cards.forEach((card,i)=>{
      const position=(i-center+cards.length+1)%cards.length;
      card.hidden=!wall && position>2;
      card.style.order=wall?0:position;
      card.classList.toggle('chosen',!wall && position===1);
    });
    $('.arrows span').textContent=(center+1)+' / '+cards.length;
  }
  $('#wall').onclick=()=>draw(true);
  $('#carousel').onclick=()=>draw();
  all('.arrows button').forEach((button,i)=>button.onclick=()=>{
    center=(center+(i?1:-1)+cards.length)%cards.length;
    draw();
  });
  draw();

  const days=Object.entries(snapshot);
  const format=day=>new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',dateStyle:'medium'});
  const range=format(days[0][0])+' – '+format(days.at(-1)[0]);
  $('#total').textContent=days.reduce((n,[,count])=>n+count,0)+' contributions';
  $('#reading').textContent=range;
  const cells=days.map(([day,n])=>{
    const cell=document.createElement('span');
    cell.title=format(day)+' · '+n+' contributions';
    cell.dataset.level=n===0?0:n<4?1:n<10?2:n<20?3:4;
    cell.onpointerenter=()=>$('#reading').textContent=cell.title;
    $('#calendar').append(cell);
    return cell;
  });
  let timer, cursor=0;
  function stop(){
    clearInterval(timer);
    timer=null;
    $('#animate').textContent='▶ Play timeline';
  }
  $('#animate').onclick=()=>{
    if(timer) return stop();
    timer=setInterval(()=>{
      $('.current')?.classList.remove('current');
      const cell=cells[cursor++];
      cell.classList.add('current');
      $('#reading').textContent=cell.title;
      if(cursor===cells.length){cursor=0;stop()}
    },motion?100:650);
  };
  $('#calendar').onpointerleave=()=>{if(!timer)$('#reading').textContent=range};
})();
