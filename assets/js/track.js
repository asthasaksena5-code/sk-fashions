/* SK Fashions: private request status, opened with the link the customer saved. */
(function () {
  const el = document.getElementById('tracker'); if (!el) return;
  const { esc, S } = window.SK, endpoint = /^https?:\/\//.test(S.requestEndpoint || '') ? S.requestEndpoint : '';
  const FLOW = [['New enquiry', 'Received', 'We have your design request.'], ['Reviewing', 'Being reviewed', 'We are checking the design, fit method and date.'], ['Quote sent', 'Quote sent', 'Your itemised quote is ready for you to look at.'], ['Design approved', 'You approved it', 'Design, measurements and price are agreed.'], ['Paid', 'Payment confirmed', 'We have confirmed your payment.'], ['In tailoring', 'Being made', 'Your garment is with the tailor.'], ['Quality check', 'Final check', 'We are checking seams, measurements and finish.'], ['Dispatched', 'On its way', 'Your garment has left us.'], ['Delivered', 'Delivered', 'Tell us how it fits.']];
  const SIDE = { 'Needs info': [1, 'We need something from you', 'Please reply to our message so we can carry on.'], 'Cancelled': [-1, 'Cancelled', 'This request is closed.'], 'Declined': [-1, 'We cannot make this one', 'Please see our message for the reason.'] };
  const day = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const line = (i, cls, extra) => `<li class="${cls}"${cls === 'now' ? ' aria-current="step"' : ''}><b>${FLOW[i][1]}</b><p>${extra || FLOW[i][2]}</p></li>`;
  function form(msg) {
    el.innerHTML = `${msg ? `<p class="notice" role="alert" style="margin-bottom:24px">${msg}</p>` : ''}<div class="two"><div><h2 style="margin-bottom:12px">Open your private link</h2><p class="soft" style="margin-bottom:20px">We gave you this link when your request was received. Your reference number alone will not open it, which keeps your details private.</p>
      <form class="field"><label for="code">Paste the link here</label><input type="text" id="code" autocomplete="off" aria-describedby="e-code"><p class="err" id="e-code" role="alert"></p><button class="btn" style="justify-self:start;margin-top:8px">Show my status</button></form></div>
      <div><h2 style="margin-bottom:20px">What each stage means</h2><ol class="timeline">${FLOW.map((_, i) => line(i, '')).join('')}</ol></div></div>`;
    el.querySelector('form').onsubmit = e => { e.preventDefault(); const m = el.querySelector('#code').value.match(/([a-f0-9]{64})\s*$/); if (!m) { el.querySelector('#e-code').textContent = 'That does not look like a full tracking link.'; el.querySelector('#code').focus(); return; } if (location.hash === '#t=' + m[1]) load(); else location.hash = 't=' + m[1]; };
  }
  async function load() {
    const m = location.hash.match(/^#t=([a-f0-9]{64})$/); if (!m) return form();
    if (!endpoint) return form('Tracking is not switched on yet.');
    el.innerHTML = '<p role="status">Finding your request...</p>';
    try {
      const r = await fetch(endpoint, { method: 'POST', body: JSON.stringify({ action: 'status', token: m[1] }) }), j = await r.json();
      if (!j.ok) return form(esc(j.message || 'We could not find that request.'));
      const side = SIDE[j.status], at = side ? side[0] : FLOW.findIndex(f => f[0] === j.status);
      el.innerHTML = `<div class="two"><div><p class="soft">Reference</p><h2>${esc(j.ref)}</h2><dl class="facts" style="margin-top:20px"><div><dt>Garment</dt><dd>${esc(j.type)}</dd></div><div><dt>Received</dt><dd>${day(j.created)}</dd></div>${j.quote ? `<div><dt>Quote</dt><dd>${esc(j.quote)}</dd></div>` : ''}${j.dispatch ? `<div><dt>Estimated dispatch</dt><dd>${esc(j.dispatch)}</dd></div>` : ''}${j.courier ? `<div><dt>Courier</dt><dd>${esc(j.courier)}</dd></div>` : ''}</dl>
        ${j.message ? `<div class="notice" style="margin-top:20px"><p><b>Message from us</b></p><p>${esc(j.message)}</p></div>` : ''}</div>
        <div>${side ? `<div class="notice" style="margin-bottom:24px"><p><b>${side[1]}</b></p><p>${side[2]}</p></div>` : ''}${at < 0 ? '' : `<ol class="timeline">${FLOW.map((_, i) => line(i, i < at ? 'past' : i === at ? 'now' : '')).join('')}</ol>`}</div></div>`;
    } catch (e) { form('We could not load your status. Check your connection and try again.'); }
  }
  addEventListener('hashchange', load); load();
})();
