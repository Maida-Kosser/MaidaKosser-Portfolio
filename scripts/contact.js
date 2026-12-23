(() => {
  const form = $('#message');
  const status = $('#status');
  const send = form.querySelector('button');
  const draft = $('#draft');
  const mailbox = 'maidakosser01@gmail.com';
  const local = location.protocol === 'file:';

  $('#copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(mailbox);
      $('#copy').textContent = '✓';
      setTimeout(() => $('#copy').textContent = '⧉', 2000);
    } catch {
      status.textContent = 'Email me at ' + mailbox + '.';
    }
  };

  function prepareDraft() {
    const data = Object.fromEntries(new FormData(form));
    const body = data.message + '\n\n' + data.name + '\n' + data.email;
    draft.href = 'mailto:' + mailbox + '?subject=' + encodeURIComponent(data.subject) +
      '&body=' + encodeURIComponent(body);
    return data;
  }

  function fallback(message) {
    status.textContent = message;
    prepareDraft();
    draft.hidden = false;
  }

  if (local) {
    send.textContent = 'Open email app ↗';
    $('#notice').textContent = 'This preview opens your email app. Review the draft and press Send there.';
  }
  form.addEventListener('input', () => {
    if (!draft.hidden) prepareDraft();
  });
  form.onsubmit = async event => {
    event.preventDefault();
    if (send.disabled) return;
    const data = prepareDraft();
    if (local) {
      status.textContent = 'Finish sending in your email app.';
      location.href = draft.href;
      return;
    }
    draft.hidden = true;
    send.disabled = true;
    const inputs = [...form.querySelectorAll('input,textarea')];
    inputs.forEach(field => field.readOnly = true);
    form.setAttribute('aria-busy','true');
    status.textContent = 'Sending…';
    const controller = new AbortController();
    const delay = setTimeout(() => status.textContent = 'Still sending. Please keep this tab open.', 8000);
    const timeout = setTimeout(() => controller.abort(), 115000);
    try {
      const response = await fetch('/api/contact', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data), signal:controller.signal
      });
      if (response.status === 404 || response.status === 405) {
        fallback('Use your email app to send this message.');
        return;
      }
      const result = await response.json();
      if (!response.ok || !result.validated || !result.fields) {
        if ([400,429].includes(response.status)) status.textContent = result.error;
        else fallback('No receipt from the mail service. Your draft is ready below.');
        return;
      }
      // Submit once from the visitor's browser. A validation response is not
      // a receipt. Do not retry after timeouts, which can duplicate mail.
      const receipt = await fetch('https://formsubmit.co/ajax/' + mailbox, {
        method:'POST',
        headers:{Accept:'application/json','Content-Type':'application/json'},
        body:JSON.stringify(result.fields),
        credentials:'omit',
        signal:controller.signal
      });
      const confirmation = await receipt.json();
      if (!receipt.ok || ![true,'true'].includes(confirmation.success)) {
        fallback('The mail service did not accept this message. Use your email app instead.');
        return;
      }
      form.reset();
      draft.removeAttribute('href');
      status.textContent = 'Thank you! Your message was accepted for delivery.';
    } catch {
      fallback('No receipt from the mail service. Your draft is ready below.');
    } finally {
      clearTimeout(delay);
      clearTimeout(timeout);
      inputs.forEach(field => field.readOnly = false);
      send.disabled = false;
      form.removeAttribute('aria-busy');
    }
  };
})();
