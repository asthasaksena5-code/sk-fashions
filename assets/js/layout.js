/* SK Fashions: the header and footer shared by every page. */
(function () {
  const S = window.SK_SITE || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const here = location.pathname.split('/').pop() || 'index.html';
  const mark = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M31 13C27 8 14 9 15 17C16 25 32 22 32 31C32 40 17 41 14 34" fill="none" stroke="#B99361" stroke-width="3.2" stroke-linecap="round"/><path d="M41 6L10 42" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M40 7c-5-1-8 2-9 6" fill="none" stroke="#B99361" stroke-width="1.6"/></svg>';
  const pages = [['blouses.html', 'Blouses'], ['trousers.html', 'Trousers'], ['designer-t-shirts.html', 'Designer T-shirts'], ['lookbook.html', 'Lookbook'], ['how-it-works.html', 'How it works'], ['fit-guide.html', 'Fit guide'], ['track.html', 'Track']];
  const link = ([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`;
  document.currentScript.insertAdjacentHTML('afterend', `<a class="skip" href="#main">Skip to content</a>
    <header class="top"><div class="wrap"><a class="logo" href="index.html">${mark}${esc(S.name)}</a>
    <nav id="nav" aria-label="Main">${pages.map(link).join('')}</nav>
    <a class="btn" href="design.html">Start your design</a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`);
  const btn = document.querySelector('.menu'), nav = document.getElementById('nav');
  const set = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; };
  btn.onclick = () => set(!nav.classList.contains('open'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });

  document.addEventListener('DOMContentLoaded', () => {
    const wa = /^\d{10,15}$/.test(S.whatsapp || '') ? `https://wa.me/${S.whatsapp}` : '';
    const contact = [
      wa && `<a href="${wa}" rel="noopener">Message us on WhatsApp</a>`,
      S.phone && `<a href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}">${esc(S.phone)}</a>`,
      S.email && `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`,
      /^https:\/\//.test(S.instagram || '') && `<a href="${esc(S.instagram)}" rel="noopener">Instagram</a>`,
      S.address && esc(S.address), S.hours && esc(S.hours)
    ].filter(Boolean);
    if (!contact.length) contact.push('<a href="design.html">Start with your design</a>');
    const f = document.createElement('footer');
    f.innerHTML = `<div class="wrap"><div class="cols"><div><a class="logo" href="index.html">${mark}${esc(S.name)}</a><p>Made-to-measure blouses, trousers and designer T-shirts. Nothing is cut until you approve the design, the fit and the price.</p></div>
      <div><h2>Make</h2><ul>${pages.slice(0, 4).map(p => `<li>${link(p)}</li>`).join('')}</ul></div>
      <div><h2>Help</h2><ul>${pages.slice(4).concat([['policies.html', 'Policies']]).map(p => `<li>${link(p)}</li>`).join('')}</ul></div>
      <div><h2>Contact</h2><ul>${contact.map(c => `<li>${c}</li>`).join('')}</ul></div></div>
      <p class="end">© ${new Date().getFullYear()} ${esc(S.name)}</p></div>`;
    document.body.append(f);
    if (/^https:\/\//.test(S.siteUrl || '') && !document.querySelector('meta[name=robots]')) {
      const c = document.createElement('link'); c.rel = 'canonical';
      c.href = S.siteUrl.replace(/\/$/, '') + '/' + (here === 'index.html' ? '' : here); document.head.append(c);
    }
  });
  window.SK = { esc, S };
})();
