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

  if (motion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        entry.target.animate([{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0'}],
          {duration:540, delay:Math.min(i,4)*55, easing:'ease-out',fill:'backwards'});
        observer.unobserve(entry.target);
      });
    });
    all('.heading,.story,article,form,.milestones li,.facts,.terminal').forEach(el=>observer.observe(el));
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

  all('[data-close-contact]').forEach(link=>link.onclick=()=>link.closest('dialog').close());
  const pause=$('#service-toggle');
  pause.onclick=()=>{
    const paused=$('.service-belt').classList.toggle('paused');
    pause.setAttribute('aria-pressed',paused);
    pause.setAttribute('aria-label',paused?'Play services':'Pause services');
    pause.textContent=paused?'▶':'Ⅱ';
  };
})();
