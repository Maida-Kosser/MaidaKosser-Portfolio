(() => {
  const form=$('#message'), status=$('#status'), send=form.querySelector('button');
  $('#copy').onclick=async()=>{
    try {
      await navigator.clipboard.writeText('maidakosser01@gmail.com');
      $('#copy').textContent='✓';
      setTimeout(()=>$('#copy').textContent='⧉',2000);
    } catch { status.textContent='Email me at maidakosser01@gmail.com.'; }
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    if(send.disabled)return;
    send.disabled=true;
    status.textContent='Sending…';
    try {
      const response=await fetch('/api/contact',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(Object.fromEntries(new FormData(form))),
        signal:AbortSignal.timeout(59000)
      });
      const data=await response.json();
      if(!response.ok || !data.ok){
        status.textContent=data.error || 'Could not confirm delivery. Please email maidakosser01@gmail.com.';
        return;
      }
      form.reset();
      status.textContent='Thank you! Your message was accepted for delivery.';
    } catch {
      status.textContent='Delivery is unconfirmed. Your message may already be in my inbox. Please wait before trying again or email maidakosser01@gmail.com.';
    } finally {send.disabled=false}
  };
})();
