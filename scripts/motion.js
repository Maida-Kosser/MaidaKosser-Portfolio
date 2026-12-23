(() => {
  if (!motion || !matchMedia('(any-pointer:fine)').matches) return;
  const glow = $('#glow');
  const hide = () => glow.style.opacity = '0';
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return hide();
    glow.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0) translate(-50%,-50%)';
    glow.style.opacity = '1';
  }, {passive:true});
})();
