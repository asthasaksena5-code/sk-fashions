/* SK Fashions: pictures, lookbook, live designer and measuring guide. */
(function () {
  const { esc, S } = window.SK, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const OPT = window.SK_OPTIONS, CAT = (window.SK_CATALOGUE || []).filter(c => c.show !== false && OPT[c.type]);
  const COL = window.SK_COLOURS, PAT = window.SK_PATTERNS, img = S.images || {};
  const photo = (src, alt, lazy) => `<img src="${esc(src)}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  /* files in images/drawings/ are drawings, so they keep the Illustration label */
  const drawnFile = src => /(^|\/)images\/drawings\//.test(src || ''), altFor = (src, alt) => alt && drawnFile(src) ? 'Illustration: ' + alt : alt;
  const groundFor = hex => ['#702c3d', '#a8433a', '#302329', '#2f3f66', '#3a594c'].includes((hex || '').toLowerCase()) ? '#E3C9BF' : '#3A594C';

  /* turn saved choices (ids) into something the drawing understands */
  function toDesign(type, d, view) {
    const o = { type, view: view || 'front' };
    OPT[type].groups.forEach(g => { if (d[g.id] && d[g.id] !== 'unsure') o[g.id] = d[g.id]; });
    const c = COL.find(c => c.id === d.colour); if (c) o.colour = c.hex;
    if (d.motif && d.motif !== 'unsure') o.motif = d.motif;
    if (o.colour === '#d09a3c' || o.colour === '#efe5db') { o.trim = '#702C3D'; o.ink = '#702C3D'; }
    if (type !== 'blouse') delete o.trim;
    return o;
  }
  const draw = (type, d, view, opt) => {
    const o = toDesign(type, d, view);
    return SKDraw.garment(o, Object.assign({ ground: groundFor(o.colour || SKDraw.DEFAULTS[type].colour), label: `Illustration of the ${view || 'front'} of your ${OPT[type].label.toLowerCase()} design` }, opt));
  };

  /* choice chips, shared by the live designer and the builder */
  function chips(type, group, d, name) {
    const ops = group.options.filter(o => o.available).concat({ id: 'unsure', label: 'Not sure' });
    const visual = !!group.box, cur = d[group.id] || 'unsure';
    return `<fieldset class="group"><legend>${esc(group.label)}</legend><div class="opts${visual ? '' : ' text'}">${ops.map(o => {
      const pic = visual ? (o.id === 'unsure'
        ? '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 38c0-22 30-22 30-3 0 14-16 14-16 28" fill="none" stroke="#B99361" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="78" r="4.500" fill="#B99361"/></svg>'
        : SKDraw.garment(Object.assign({ type, colour: '#9c5566', view: group.view }, { [group.id]: o.id }, group.id === 'neck' && type === 'blouse' ? { sleeve: 'cap' } : {}), { box: group.box, ground: 'none', fit: 'meet' }).replace('role="img"', 'aria-hidden="true"')) : '';
      return `<label class="opt"><input type="radio" name="${name || ''}${group.id}" value="${o.id}"${cur === o.id ? ' checked' : ''}><span>${pic}<i>${esc(o.label)}</i></span></label>`;
    }).join('')}</div></fieldset>`;
  }
  const colourChips = (d, name) => `<fieldset class="group"><legend>Colour idea</legend><div class="opts">${COL.map(c => `<label class="opt"><input type="radio" name="${name || ''}colour" value="${c.id}"${d.colour === c.id ? ' checked' : ''}><span><b class="sw" style="background:${c.hex}"></b><i>${esc(c.label)}</i></span></label>`).join('')}</div></fieldset>`;
  const patternChips = (d, name) => `<fieldset class="group"><legend>Pattern idea</legend><div class="opts text">${PAT.map(p => `<label class="opt"><input type="radio" name="${name || ''}motif" value="${p.id}"${d.motif === p.id ? ' checked' : ''}><span><i>${esc(p.label)}</i></span></label>`).join('')}</div></fieldset>`;

  /* live designer on the home and garment pages */
  function studio(el) {
    const type = el.dataset.studio, only = el.dataset.groups.split(',');
    const d = Object.fromEntries((el.dataset.start || '').split(',').filter(Boolean).map(x => x.split(':')));
    let view = 'front';
    el.innerHTML = `<div class="stage"><div class="pic"></div><div class="stage-bar"><span class="seg"><button type="button" data-v="front">Front</button><button type="button" data-v="back">Back</button></span><span>Illustration only</span></div></div>
      <div>${OPT[type].groups.filter(g => only.includes(g.id)).map(g => chips(type, g, d, 's-')).join('')}${colourChips(d, 's-')}<a class="btn${el.closest('.wine') ? ' cream' : ''}">Continue with this design</a></div>`;
    const paint = () => {
      $('.pic', el).innerHTML = draw(type, d, view);
      $$('[data-v]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view));
      $('a.btn', el).href = 'design.html?' + new URLSearchParams({ type, ...d });
    };
    el.addEventListener('change', e => { const k = e.target.name.slice(2); d[k] = e.target.value; const g = OPT[type].groups.find(g => g.id === k); if (g && g.box) view = g.view || 'front'; paint(); });
    $$('[data-v]', el).forEach(b => b.onclick = () => { view = b.dataset.v; paint(); });
    paint();
  }

  /* catalogue */
  function itemPic(c, view, big) {
    const p = (c.photos || {})[view];
    if (p) return photo(p, altFor(p, `${c.name}, ${view === 'detail' ? 'close-up' : view}`), !big);
    return SKDraw.garment(Object.assign({ type: c.type, view: view === 'back' ? 'back' : 'front' }, c.design), { ground: c.ground, label: `Illustration of ${c.name}, ${view === 'detail' ? 'close-up' : view}`, box: view === 'detail' ? { blouse: '120 95 150 150', trouser: '110 45 170 170', tshirt: '130 90 150 150' }[c.type] : '' });
  }
  const isDrawn = (c, v) => { const p = (c.photos || {})[v]; return !p || drawnFile(p); };
  function card(c) {
    const v = c.cover === 'back' ? 'back' : 'front';
    return `<article class="card" data-id="${esc(c.id)}" data-view="${v}"><a class="pic" href="style.html?id=${encodeURIComponent(c.id)}" tabindex="-1" aria-hidden="true">${itemPic(c, v)}${isDrawn(c, v) ? '<span class="tag">Illustration</span>' : ''}</a>
      <h3><a href="style.html?id=${encodeURIComponent(c.id)}">${esc(c.name)}</a></h3><div class="row"><span>${esc(c.price || c.occasion)}</span><button type="button" class="link flip">See ${v === 'front' ? 'back' : 'front'}</button></div></article>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.flip'); if (!b) return;
    const a = b.closest('.card'), c = CAT.find(c => c.id === a.dataset.id), v = a.dataset.view === 'front' ? 'back' : 'front';
    a.dataset.view = v; $('.pic', a).innerHTML = itemPic(c, v) + (isDrawn(c, v) ? '<span class="tag">Illustration</span>' : ''); b.textContent = `See ${v === 'front' ? 'back' : 'front'}`;
  });
  function lookbook(el) {
    const f = { type: 'all', occasion: 'all' }, want = new URLSearchParams(location.search).get('type'); if (OPT[want]) f.type = want;
    const row = (k, label, list) => `<fieldset class="group"><legend>${label}</legend><div class="opts text">${[['all', 'All'], ...list].map(([v, t]) => `<label class="opt"><input type="radio" name="${k}" value="${esc(v)}"${f[k] === v ? ' checked' : ''}><span><i>${esc(t)}</i></span></label>`).join('')}</div></fieldset>`;
    el.innerHTML = `<div class="filters">${row('type', 'Garment', Object.entries(OPT).map(([k, o]) => [k, o.label]))}${row('occasion', 'Occasion', [...new Set(CAT.map(c => c.occasion))].map(o => [o, o]))}</div><p class="soft" role="status" style="margin-bottom:16px"></p><div class="cards"></div>`;
    const paint = () => {
      const r = CAT.filter(c => (f.type === 'all' || c.type === f.type) && (f.occasion === 'all' || c.occasion === f.occasion));
      $('[role=status]', el).textContent = r.length ? `${r.length} ${r.length === 1 ? 'style' : 'styles'}` : 'No styles match both filters yet. Try another occasion, or start from your own idea.';
      $('.cards', el).innerHTML = r.map(card).join('');
    };
    el.addEventListener('change', e => { f[e.target.name] = e.target.value; paint(); }); paint();
  }
  function stylePage(el) {
    const c = CAT.find(c => c.id === new URLSearchParams(location.search).get('id'));
    if (!c) { el.innerHTML = '<div class="pagehead"><h1>We could not find that style</h1><p>It may have been taken out of the lookbook.</p><div class="actions"><a class="btn" href="lookbook.html">Open the lookbook</a></div></div>'; return; }
    document.title = `${c.name} | ${S.name}`;
    const o = OPT[c.type], drawn = ['front', 'back', 'detail'].some(v => isDrawn(c, v));
    const facts = o.groups.map(g => { const x = g.options.find(x => x.id === c.design[g.id]); return x && `<div><dt>${esc(g.label)}</dt><dd>${esc(x.label)}</dd></div>`; }).filter(Boolean).join('');
    const q = { type: c.type, style: c.id }; o.groups.forEach(g => { if (c.design[g.id]) q[g.id] = c.design[g.id]; });
    if (PAT.some(p => p.id === c.design.motif)) q.motif = c.design.motif;
    const near = COL.map(k => [k.id, [1, 3, 5].reduce((s, i) => s + (parseInt(k.hex.slice(i, i + 2), 16) - parseInt((c.design.colour || '#702c3d').slice(i, i + 2), 16)) ** 2, 0)]).sort((a, b) => a[1] - b[1])[0]; q.colour = near[0];
    el.innerHTML = `<nav class="crumb" aria-label="Breadcrumb"><a href="lookbook.html">Lookbook</a> / <a href="${o.page}">${esc(o.label)}</a> / ${esc(c.name)}</nav>
      <div class="detail"><div class="gallery">${['front', 'back', 'detail'].map(v => `<div class="pic">${itemPic(c, v, true)}${isDrawn(c, v) ? '<span class="tag">Illustration</span>' : ''}</div>`).join('')}</div>
      <div class="brief"><h1>${esc(c.name)}</h1><p>${esc(c.text)}</p><dl class="facts">${facts}<div><dt>Price</dt><dd>${esc(c.price || 'Quote after design review')}</dd></div></dl>
      <div class="actions"><a class="btn" href="design.html?${new URLSearchParams(q)}">Start with this style</a><a class="btn line" href="${o.page}">About our ${esc(c.type === 'tshirt' ? 'T-shirts' : c.type === 'blouse' ? 'blouses' : 'trousers')}</a></div>
      <p class="small soft">You can change every detail in the next step.${drawn ? ' The drawings show the design idea, not the exact fabric, colour or fit.' : ''}</p></div></div>
      <h2 style="margin-bottom:24px">More ${esc(c.type === 'tshirt' ? 'T-shirts' : c.type === 'blouse' ? 'blouses' : 'trousers')}</h2><div class="cards" style="padding-bottom:var(--band)">${CAT.filter(x => x.type === c.type && x !== c).slice(0, 4).map(card).join('')}</div>`;
  }

  /* measuring guide */
  function measure(el) {
    let type = 'blouse', on = 'bust';
    const paint = () => {
      const set = SKScenes.measures[type].points;
      el.innerHTML = `<div class="opts text" style="margin-bottom:24px" role="group" aria-label="Garment">${Object.entries(OPT).map(([k, o]) => `<label class="opt"><input type="radio" name="mg" value="${k}"${k === type ? ' checked' : ''}><span><i>${esc(o.label)}</i></span></label>`).join('')}</div>
        <div class="measure"><div class="measure-pic">${SKScenes.figure(type, on)}</div><ol class="mlist">${set.map(p => `<li><button type="button" data-p="${p.id}" aria-pressed="${p.id === on}"><b>${p.name}</b><small>${p.how}</small></button></li>`).join('')}</ol></div>`;
    };
    el.addEventListener('change', e => { type = e.target.value; on = SKScenes.measures[type].points[0].id; paint(); $(`input[value=${type}]`, el).focus(); });
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { on = b.dataset.p; paint(); $(`[data-p=${on}]`, el).focus({ preventScroll: true }); } });
    paint();
  }

  /* trouser fit problems */
  function fitHelp(el) {
    const list = [
      ['The waist gapes at the back', 'waist', 'Usually the hip fits and the waist does not. We shape the waistband to your waist and keep the room at the hip.', 'M136 84Q200 96 264 84', [274, 84]],
      ['It pulls across the thigh', 'thigh', 'We measure the fullest part of the thigh and add ease there, without making the whole trouser bigger.', 'M124 226Q160 238 196 226', [112, 226]],
      ['The rise is too short or too long', 'rise', 'Tell us where you like the waistband to sit. The rise is drafted from that line.', 'M200 90V212', [214, 152]],
      ['The length is never right', 'inseam', 'We set the hem to your inside leg and the shoes you plan to wear with them.', 'M204 226L212 458', [222, 340]]
    ];
    let on = 0;
    const paint = () => {
      el.innerHTML = `<div class="fitpic"><svg viewBox="60 40 280 450" role="img" aria-label="Illustration of trousers with the problem area marked">${SKDraw.parts({ type: 'trouser', bare: true, colour: '#EFE5DB', fit: 'straight', motif: 'plain', pleats: 'single' })}${list.map((l, i) => `<g class="callout${i === on ? ' on' : ''}"><path d="${l[3]}" style="stroke:#702C3D"/><circle cx="${l[4][0]}" cy="${l[4][1]}" r="${i === on ? 9 : 5}" style="fill:#702C3D"/></g>`).join('')}</svg></div>
      <div><h2 style="margin-bottom:12px">What never fits?</h2><p class="soft" style="margin-bottom:16px">Start with the problem. It tells us more than a size label.</p><ul class="fitlist">${list.map((l, i) => `<li><button type="button" data-i="${i}" aria-expanded="${i === on}">${l[0]}</button>${i === on ? `<p>${l[2]}</p>` : ''}</li>`).join('')}</ul><a class="btn cream" style="margin-top:24px" href="design.html?type=trouser&amp;issue=${list[on][1]}">Create my fit</a></div>`;
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { on = +b.dataset.i; paint(); $(`[data-i="${on}"]`, el).focus({ preventScroll: true }); } });
    paint();
  }

  window.SKApp = { draw, chips, colourChips, patternChips, CAT };

  $$('[data-hero]').forEach(el => { el.innerHTML = drawnFile(img.hero) ? `<picture class="scene"><source media="(min-width:1331px)" srcset="${esc(img.hero.replace(/(\.\w+)$/, '-wide$1'))}">${photo(img.hero, 'Illustration of a fitting room: a wine silk blouse and gold dupatta on a dress form, with trousers and a T-shirt on a brass rail')}</picture>` : img.hero ? photo(img.hero, el.dataset.alt || 'A garment made at SK Fashions') : SKScenes.hero(); });
  $$('[data-process]').forEach(el => { const k = el.dataset.process, p = img['process' + k[0].toUpperCase() + k.slice(1)]; el.innerHTML = p ? photo(p, altFor(p, el.dataset.alt), true) : SKScenes.process[k](); });
  $$('[data-pic]').forEach(el => {
    const [slot, type, view, ground] = el.dataset.pic.split('|');
    if (img[slot]) { el.innerHTML = photo(img[slot], altFor(img[slot], el.dataset.alt || '')) + (drawnFile(img[slot]) && el.closest('.gallery') ? '<span class="tag">Illustration</span>' : ''); return; }
    const d = JSON.parse(el.dataset.design || '{}');
    el.innerHTML = SKDraw.garment({ type, view: view === 'back' ? 'back' : 'front', ...d }, { ground, label: el.dataset.alt && 'Illustration: ' + el.dataset.alt, box: view === 'detail' ? { blouse: '120 95 150 150', trouser: '110 45 170 170', tshirt: '130 90 150 150' }[type] : '' }) + (el.closest('.gallery') ? '<span class="tag">Illustration</span>' : '');
  });
  $$('[data-studio]').forEach(studio);
  $$('[data-cards]').forEach(el => { const t = el.dataset.cards; el.innerHTML = CAT.filter(c => t === 'all' || c.type === t).slice(0, +el.dataset.limit || 8).map(card).join(''); });
  $$('[data-lookbook]').forEach(lookbook); $$('[data-style]').forEach(stylePage); $$('[data-measure]').forEach(measure); $$('[data-fithelp]').forEach(fitHelp);
})();
