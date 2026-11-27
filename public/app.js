(() => {
  'use strict';
  const $all = (q, root=document) => [...root.querySelectorAll(q)];
  const countdowns = $all('[data-launch-countdown]');
  if (countdowns.length) {
    const updateCountdown = () => {
      countdowns.forEach(el => {
        const deadline = Date.parse(el.dataset.launchDate || '');
        if (!Number.isFinite(deadline)) return;
        const remaining = Math.max(0, deadline - Date.now());
        const units = {
          days: Math.floor(remaining / 86400000),
          hours: Math.floor((remaining / 3600000) % 24),
          minutes: Math.floor((remaining / 60000) % 60),
          seconds: Math.floor((remaining / 1000) % 60)
        };
        Object.entries(units).forEach(([unit, value]) => {
          const node = el.querySelector('[data-unit="' + unit + '"]');
          if (node) node.textContent = String(value).padStart(2, '0');
        });
        if (remaining === 0) {
          const status = el.parentElement?.querySelector('[data-countdown-status]');
          if (status) status.textContent = 'Chegou a data anunciada de lançamento!';
        }
      });
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
  // Preserva parâmetros UTM entre as páginas do livro sem cookies ou rastreadores.
  // Os parâmetros só são enviados ao provedor após consentimento explícito.
  const allowedUtm = ['utm_source','utm_medium','utm_campaign','utm_content'];
  const query = new URLSearchParams(location.search);
  const campaign = Object.fromEntries(allowedUtm.map(key => [key, query.get(key) || ''])
    .filter(([, value]) => /^[a-z0-9._-]{1,70}$/i.test(value)));
  if (Object.keys(campaign).length) {
    $all('a[href]').forEach(link => {
      const raw = link.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      let target;
      try { target = new URL(raw, location.href); } catch { return; }
      if (target.origin !== location.origin ||
          !(target.pathname === '/' || target.pathname.startsWith('/ciclo-de-jesed/ruinas-dos-ceus/'))) return;
      Object.entries(campaign).forEach(([key, value]) => {
        if (!target.searchParams.has(key)) target.searchParams.set(key, value);
      });
      link.href = target.pathname + target.search + target.hash;
    });
  }
  const forms = $all('.newsletter-form');
  if (!forms.length) return;
  let available = false;
  const setState = (form, message, isError=false) => {
    const status = form.querySelector('.form-status');
    if (!status) return;
    status.textContent = message;
    if (isError) status.setAttribute('role','alert');
    else status.setAttribute('role','status');
  };
  Promise.resolve().then(async () => {
    try {
      const response = await fetch('/api/newsletter/status', {cache:'no-store'});
      if(!response.ok) throw Error('status');
      const state = await response.json();
      available = state.ready === true;
    } catch (_) { available = false; }
    forms.forEach(form => {
      const submit = form.querySelector('button[type=submit]');
      if(!available) {
        submit.disabled = true;
        submit.title = 'Inscrições em preparação';
        setState(form,'Inscrições em preparação.');
      }
    });
  });
  forms.forEach(form => {
    form.dataset.started = String(Date.now());
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if(!available) return;
      const submit = form.querySelector('button[type=submit]');
      const address = form.querySelector('input[type=email]');
      const consent = form.querySelector('input[name=consent]');
      if(!address?.validity.valid || !consent?.checked) {
        setState(form,'Informe um e-mail válido e marque o consentimento para prosseguir.',true);
        return;
      }
      submit.disabled=true;
      setState(form,'Solicitando e-mail de confirmação...');
      try {
        const resp = await fetch('/api/newsletter/subscribe',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            email:address.value.trim(),
            consent:consent.checked,
            trap:form.querySelector('[name=website]')?.value||'',
            elapsed:Math.max(0,Date.now()-Number(form.dataset.started || Date.now())),
            source:window.location.pathname,
            attribution:campaign
          })
        });
        const result=await resp.json().catch(()=>({}));
        if(!resp.ok) throw Error(result.message||'Não foi possível enviar. Tente novamente mais tarde.');
        address.value='';consent.checked=false;
        setState(form,'Confira sua caixa de entrada e confirme o cadastro pelo link enviado. Você só entrará na lista após confirmar.');
        window.dataLayer?.push({event:'newsletter_request',page_path:location.pathname});
      }catch(error){
        setState(form,error.message || 'Falha temporária no envio. Tente novamente.',true);
      }finally{submit.disabled=false;form.dataset.started=String(Date.now());}
    });
  });
})();