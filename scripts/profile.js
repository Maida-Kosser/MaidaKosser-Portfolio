(() => {
  const cards = [...document.querySelectorAll('.cert')];
  const toggle = $('#show-certs');
  const modal = $('#certificate-preview');
  const viewer = modal.querySelector('.cert-view');
  const image = viewer.querySelector('img');
  const zoom = $('#zoom-cert');

  function setZoom(enabled) {
    viewer.classList.toggle('enlarged', enabled);
    zoom.setAttribute('aria-pressed', enabled);
    zoom.textContent = enabled ? 'Zoom out −' : 'Zoom in ＋';
    viewer.scrollTo(0, 0);
  }
  zoom.onclick = image.onclick = () => setZoom(!viewer.classList.contains('enlarged'));

  for (const card of cards) {
    card.querySelectorAll('button').forEach(button => {
      button.onclick = () => {
        const title = card.querySelector('h3').textContent;
        $('#cert-title').textContent = title;
        $('#cert-issuer').textContent = [...card.querySelectorAll('p span')]
          .map(part => part.textContent).filter(Boolean).join(' · ');
        $('#cert-description').textContent = card.dataset.note;
        image.src = card.querySelector('img').src;
        image.alt = title;
        modal.querySelector('a').href = card.querySelector('a').href;
        setZoom(false);
        modal.showModal();
        modal.scrollTop = 0;
      };
    });
  }
  toggle.onclick = () => {
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', expanded);
    toggle.textContent = expanded ? 'Show fewer credentials ↑' : 'View all credentials (' + cards.length + ') ↓';
    cards.slice(3).forEach(card => card.hidden = !expanded);
    const target = expanded ? cards[3] : $('#achievements');
    if (expanded) target.querySelector('button').focus({preventScroll:true});
    target.scrollIntoView({block:'start', behavior:motion?'smooth':'instant'});
  };

  const pause = $('#tools-toggle');
  pause.onclick = () => {
    const paused = $('.tool-belt').classList.toggle('paused');
    pause.setAttribute('aria-pressed', paused);
    pause.setAttribute('aria-label', paused ? 'Play tool animation' : 'Pause tool animation');
    pause.textContent = paused ? '▶' : 'Ⅱ';
  };
  if (!motion || !window.IntersectionObserver) return;
  const specialty = $('#specialty');
  const subjects = [specialty.textContent, 'React Native apps for daily tasks.', 'dashboards for solar monitoring.'];
  let index = 0, tick;
  const observer = new IntersectionObserver(([entry]) => {
    clearInterval(tick);
    if (!entry.isIntersecting) return;
    tick = setInterval(() => {
      index = (index + 1) % subjects.length;
      specialty.textContent = subjects[index];
      specialty.animate([{opacity:0},{opacity:1}], {duration:550});
    }, 3900);
  });
  observer.observe(specialty);
})();
