/* SK Fashions: four-step design request.
   Measurements, contact details and photos are kept only in memory while the
   page is open. Only the design choices survive a refresh. */
(function () {
  const root = document.getElementById('builder'); if (!root) return;
  const { esc, S } = window.SK, A = window.SKApp, OPT = window.SK_OPTIONS, COL = window.SK_COLOURS, PAT = window.SK_PATTERNS;
  const $ = (s, r) => (r || root).querySelector(s), $$ = (s, r) => [...(r || root).querySelectorAll(s)];
  const STEPS = [['brief', 'Brief'], ['design', 'Design'], ['fit', 'Fit'], ['review', 'Review']];
  const OCC = ['Everyday', 'Work', 'Festive', 'Wedding guest', 'My own wedding', 'Not sure'];
  const FAB = { own: 'I already have fabric', source: 'Help me find fabric', unsure: 'Not sure yet' };
  const METHOD = {
    assisted: ['Help me measure', 'We guide you after you send the request. Nothing to measure now.'],
    self: ['I will measure myself', 'Follow the numbered picture. Leave out anything you are unsure of.'],
    garment: ['Copy the fit of something I own', 'Tell us about a piece that fits well. We confirm first if we can accept it as a sample. Please do not send it yet.']
  };
  const ISSUES = {
    blouse: [['bust', 'Tight or loose at the bust'], ['shoulder', 'Slips off the shoulder'], ['armhole', 'Tight armhole'], ['length', 'Too short or too long']],
    trouser: [['waist', 'Gapes at the waist'], ['thigh', 'Pulls at the thigh'], ['rise', 'Rise feels wrong'], ['inseam', 'Length is never right']],
    tshirt: [['chest', 'Tight or loose at the chest'], ['shoulder', 'Shoulder seam sits wrong'], ['length', 'Too short or too long'], ['sleeve', 'Sleeves feel wrong']]
  };
  const uuid = () => crypto.randomUUID ? crypto.randomUUID() : [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
  const st = { step: 0, reached: 0, type: '', occasion: '', date: '', flexible: false, place: '', fabric: 'unsure', qty: '1', design: {}, notes: '', method: 'assisted', basis: 'body', unit: 'in', m: {}, issues: [], sample: '', name: '', phone: '', email: '', consent: false, style: '' };
  let ref = null, key = uuid(), sending = false, view = 'front';
  const KEEP = ['type', 'occasion', 'date', 'flexible', 'fabric', 'qty', 'design', 'method', 'unit', 'basis', 'issues', 'style'];
  const save = () => { try { sessionStorage.setItem('sk-design', JSON.stringify(Object.fromEntries(KEEP.map(k => [k, st[k]])))); } catch (e) { } };
  const track = (event, props) => { if (window.dataLayer) window.dataLayer.push({ event, ...props }); };

  /* start from a link, or from what was chosen before a refresh */
  const q = new URLSearchParams(location.search);
  let old = null; try { old = JSON.parse(sessionStorage.getItem('sk-design') || 'null'); } catch (e) { }
  const returning = history.state && history.state.sk !== undefined;   // a refresh, or the browser's back button
  if (OPT[q.get('type')] && !(returning && old)) fromLink();
  else if (old) KEEP.forEach(k => { if (old[k] !== undefined) st[k] = old[k]; });
  if (!OPT[st.type]) st.type = '';
  function fromLink() {
    const t = q.get('type'); if (!OPT[t]) return; st.type = t;
    OPT[t].groups.forEach(g => { if (g.options.some(o => o.available && o.id === q.get(g.id))) st.design[g.id] = q.get(g.id); });
    if (COL.some(c => c.id === q.get('colour'))) st.design.colour = q.get('colour');
    if (PAT.some(p => p.id === q.get('motif'))) st.design.motif = q.get('motif');
    const c = A.CAT.find(c => c.id === q.get('style')); if (c) { st.style = c.id; st.occasion = OCC.includes(c.occasion) ? c.occasion : ''; }
    if (ISSUES[t].some(i => i[0] === q.get('issue'))) st.issues = [q.get('issue')];
  }

  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const niceDate = s => s ? new Date(s + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const lab = (g, id) => (g.options.find(o => o.id === id) || { label: 'Not sure' }).label;
  const styleName = () => (A.CAT.find(c => c.id === st.style) || {}).name;
  const designRows = () => st.type ? OPT[st.type].groups.map(g => [g.label, lab(g, st.design[g.id])]).concat([['Colour idea', (COL.find(c => c.id === st.design.colour) || { label: 'Not sure' }).label], ['Pattern idea', (PAT.find(p => p.id === st.design.motif) || { label: 'Not sure' }).label]]) : [];
  const issueText = () => st.type ? ISSUES[st.type].filter(i => st.issues.includes(i[0])).map(i => i[1]).join(', ') : '';
  const cm = (raw, unit) => +(parseFloat(raw) * (unit === 'in' ? 2.54 : 1)).toFixed(2);
  const points = () => SKScenes.measures[st.type].points;
  const measured = () => points().filter(p => st.m[p.id] && parseFloat(st.m[p.id].raw) > 0);

  /* ---------- the four steps ---------- */
  const chip = (name, v, t, on, kind) => `<label class="opt"><input type="${kind || 'radio'}" name="${name}" value="${esc(v)}"${on ? ' checked' : ''}><span><i>${esc(t)}</i></span></label>`;
  const VIEW = [
    () => `<h2 class="step-title" tabindex="-1">What are we making?</h2><p>Pick a garment. Everything else here can wait if you are not sure.</p>
      <fieldset class="group"><legend>Garment</legend><div class="opts tall" style="grid-template-columns:repeat(3,minmax(0,1fr));max-width:560px">${Object.entries(OPT).map(([k, o]) => `<label class="opt"><input type="radio" name="type" value="${k}"${st.type === k ? ' checked' : ''}><span>${A.draw(k, k === 'blouse' ? { colour: 'wine' } : k === 'trouser' ? { colour: 'green' } : { colour: 'ivory' }, 'front', { label: o.label })}<i>${esc(o.label)}</i></span></label>`).join('')}</div><p class="err" id="e-type" role="alert"></p></fieldset>
      <fieldset class="group"><legend>What is it for?</legend><div class="opts text">${OCC.map(o => chip('occasion', o, o, st.occasion === o)).join('')}</div></fieldset>
      <fieldset class="group"><legend>Fabric</legend><div class="opts text">${Object.entries(FAB).map(([k, t]) => chip('fabric', k, t, st.fabric === k)).join('')}</div></fieldset>
      <div class="fields">
        <div class="field"><label for="date">When do you need it?</label><input type="date" id="date" name="date" min="${today()}" value="${esc(st.date)}"${st.flexible ? ' disabled' : ''} aria-describedby="e-date"><p class="err" id="e-date" role="alert"></p><label class="check"><input type="checkbox" name="flexible"${st.flexible ? ' checked' : ''}>My date is flexible</label></div>
        <div class="field"><label for="place">Delivery PIN code or city</label><input type="text" id="place" name="place" maxlength="60" autocomplete="postal-code" value="${esc(st.place)}" aria-describedby="e-place"><p class="err" id="e-place" role="alert"></p><p class="hint">We use this to check if we can deliver to you.</p></div>
        <div class="field"><label for="qty">How many pieces?</label><input type="number" id="qty" name="qty" min="1" max="50" inputmode="numeric" value="${esc(st.qty)}" aria-describedby="e-qty"><p class="err" id="e-qty" role="alert"></p></div>
        <div class="field"><label for="photo">Reference photo (optional)</label><input type="file" id="photo" accept="image/jpeg,image/png,image/webp" aria-describedby="e-photo h-photo"><p class="err" id="e-photo" role="alert"></p><p class="hint" id="h-photo">JPG, PNG or WebP, up to 5 MB. Share only pictures you are allowed to use. We take ideas from it and do not promise a copy.</p><div id="thumb"></div></div>
      </div>`,
    () => `<h2 class="step-title" tabindex="-1">Choose the details</h2><p>Leave anything on "Not sure" and we will suggest something. Your quote shows what each choice costs before you decide.</p>
      ${OPT[st.type].groups.map(g => A.chips(st.type, g, st.design)).join('')}${A.colourChips(st.design)}${A.patternChips(st.design)}
      <div class="field"><label for="notes">Anything else about the design?</label><textarea id="notes" name="notes" maxlength="1000" aria-describedby="h-notes">${esc(st.notes)}</textarea><p class="hint" id="h-notes">For example, the sari or jacket you will wear with it.</p></div>`,
    () => `<h2 class="step-title" tabindex="-1">How should we get your fit?</h2><p>You can send your request without any measurements.</p>
      <div class="methods" role="radiogroup" aria-label="Fit method">${Object.entries(METHOD).map(([k, t]) => `<label class="method"><input type="radio" name="method" value="${k}"${st.method === k ? ' checked' : ''}><span><b>${t[0]}</b><small>${t[1]}</small></span></label>`).join('')}</div>
      <div id="fit-extra">${fitExtra()}</div>
      <fieldset class="group"><legend>What usually goes wrong with your ${st.type === 'trouser' ? 'trousers' : st.type === 'blouse' ? 'blouses' : 'T-shirts'}?</legend><div class="opts text">${ISSUES[st.type].map(i => chip('issues', i[0], i[1], st.issues.includes(i[0]), 'checkbox')).join('')}</div></fieldset>`,
    () => `<h2 class="step-title" tabindex="-1">Check and send</h2><p>This is a request, not an order. We reply with questions or a quote, and nothing is cut until you approve it.</p>
      ${review()}
      <fieldset class="group" style="margin-top:28px"><legend style="font:600 24px var(--serif)">How do we reach you?</legend><div class="fields">
        <div class="field"><label for="name">Your name</label><input type="text" id="name" name="name" maxlength="80" autocomplete="name" value="${esc(st.name)}" aria-describedby="e-name"><p class="err" id="e-name" role="alert"></p></div>
        <div class="field"><label for="phone">Mobile number</label><input type="tel" id="phone" name="phone" maxlength="20" autocomplete="tel" value="${esc(st.phone)}" aria-describedby="e-phone"><p class="err" id="e-phone" role="alert"></p></div>
        <div class="field wide"><label for="email">Email (optional)</label><input type="email" id="email" name="email" maxlength="120" autocomplete="email" value="${esc(st.email)}" aria-describedby="e-email"><p class="err" id="e-email" role="alert"></p></div>
      </div><label class="check" style="margin-top:12px"><input type="checkbox" name="consent" id="consent"${st.consent ? ' checked' : ''} aria-describedby="e-consent"><span>${esc(S.name)} may contact me about this request and keep the details I have given for it. <a href="policies.html#privacy" target="_blank">Privacy</a></span></label><p class="err" id="e-consent" role="alert"></p></fieldset>
      <div id="send-note" role="alert"></div>`
  ];
  function fitExtra() {
    if (st.method === 'garment') return `<div class="field" style="margin-bottom:26px"><label for="sample">Tell us about the piece</label><textarea id="sample" name="sample" maxlength="500" aria-describedby="h-sample">${esc(st.sample)}</textarea><p class="hint" id="h-sample">What it is, what you like about the fit, and what you would change.</p></div>`;
    if (st.method !== 'self') return '';
    return `<div class="measure" style="margin-bottom:32px"><div class="measure-pic">${SKScenes.figure(st.type)}</div><div>
      <div class="actions" style="justify-content:space-between;margin-bottom:14px"><span class="seg" role="group" aria-label="Units"><button type="button" data-unit="in" aria-pressed="${st.unit === 'in'}">Inches</button><button type="button" data-unit="cm" aria-pressed="${st.unit === 'cm'}">cm</button></span></div>
      <div class="field" style="margin-bottom:16px"><label for="basis">These numbers are from</label><select id="basis" name="basis"><option value="body"${st.basis === 'body' ? ' selected' : ''}>My body</option><option value="garment"${st.basis === 'garment' ? ' selected' : ''}>A finished garment that fits me</option></select></div>
      ${points().map((p, i) => { const v = st.m[p.id]; return `<div class="field" style="margin-bottom:14px"><label for="m-${p.id}">${i + 1}. ${p.name} (${st.unit === 'in' ? 'inches' : 'cm'})</label><input type="text" inputmode="decimal" id="m-${p.id}" data-m="${p.id}" value="${v ? esc(shown(v)) : ''}" autocomplete="off" aria-describedby="h-${p.id} w-${p.id}"><p class="hint" id="h-${p.id}">${p.how}</p><p class="warn" id="w-${p.id}" role="status">${v ? warn(p, v) : ''}</p></div>`; }).join('')}
      <p class="hint">Optional. A tailor checks every number with you before anything is cut.</p></div></div>`;
  }
  const shown = v => v.unit === st.unit ? v.raw : String(+(cm(v.raw, v.unit) / (st.unit === 'in' ? 2.54 : 1)).toFixed(1));
  function warn(p, v) {
    if (!v || !v.raw) return '';
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(v.raw)) return 'Please enter a number, such as 34 or 34.5.';
    const c = cm(v.raw, v.unit), conv = v.unit !== st.unit ? ` You entered ${v.raw} ${v.unit}.` : '';
    if (c < p.cm[0] || c > p.cm[1]) return `Please check this number and the unit (${v.unit === 'in' ? 'inches' : 'cm'}). You can keep it if it is right.${conv}`;
    return conv.trim();
  }
  function review() {
    const sec = (i, t, rows) => `<section class="review"><header><h3>${t}</h3><button type="button" class="link" data-go="${i}">Edit ${t.toLowerCase()}</button></header><dl>${rows.filter(r => r[1]).map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></section>`;
    return sec(0, 'Brief', [['Garment', OPT[st.type].label], ['Starting from', styleName()], ['For', st.occasion], ['Needed by', st.flexible ? 'Flexible' : niceDate(st.date) || 'Not given'], ['Delivery', st.place || 'Not given'], ['Fabric', FAB[st.fabric]], ['Pieces', st.qty], ['Reference photo', ref ? ref.name : 'None']])
      + sec(1, 'Design', designRows().concat([['Notes', st.notes]]))
      + sec(2, 'Fit', [['Method', METHOD[st.method][0]], ['Fit problems', issueText()], ['About the piece', st.method === 'garment' ? st.sample : '']].concat(st.method === 'self' ? [['Measured from', st.basis === 'body' ? 'Body' : 'Finished garment']].concat(measured().map(p => [p.name, `${st.m[p.id].raw} ${st.m[p.id].unit}`])) : []))
      + '<section class="review"><dl><div><dt>Price</dt><dd>Quoted after we review the design</dd></div><div><dt>Timing</dt><dd>Confirmed with your quote</dd></div></dl></section>';
  }

  /* ---------- page frame ---------- */
  root.innerHTML = `<div><ol class="progress">${STEPS.map((s, i) => `<li><button type="button" data-go="${i}">${i + 1}. ${s[1]}</button></li>`).join('')}</ol><form novalidate><div id="step"></div><div class="nav"></div></form></div>
    <details class="summary" open><summary>Your design so far<span class="soft small">Show or hide</span></summary><div class="pic"></div><div class="sum-body"></div></details>`;
  const box = $('.summary'); if (matchMedia('(max-width:900px)').matches) box.open = false;

  function summary() {
    $('.summary .pic').innerHTML = st.type ? A.draw(st.type, st.design, view) : A.draw('blouse', {}, 'front', { ground: '#EFE5DB' });
    const rows = [['For', st.occasion], ['Needed by', st.flexible ? 'Flexible' : niceDate(st.date)]].concat(designRows().filter(r => r[1] !== 'Not sure'));
    $('.sum-body').innerHTML = `<h2>${st.type ? esc(OPT[st.type].label) : 'Your design'}</h2>${st.type ? `<div class="stage-bar" style="margin:0 0 10px"><span class="seg"><button type="button" data-view="front" aria-pressed="${view === 'front'}">Front</button><button type="button" data-view="back" aria-pressed="${view === 'back'}">Back</button></span></div>` : ''}<dl>${rows.filter(r => r[1]).map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}<div><dt>Price</dt><dd>After design review</dd></div></dl><p class="hint" style="margin-top:10px">Illustration only. It does not show exact fabric, colour or fit.</p>`;
  }
  const wa = /^\d{10,15}$/.test(S.whatsapp || '') ? S.whatsapp : '', endpoint = /^https?:\/\//.test(S.requestEndpoint || '') ? S.requestEndpoint : '';
  function thumb() { const t = $('#thumb'); if (t) t.innerHTML = ref ? `<div class="thumb"><img src="${ref.data}" alt="Your reference photo"><div>${esc(ref.name)}<br><button type="button" class="link" data-unphoto>Remove photo</button></div></div>` : ''; }
  function paint(focus) {
    $('#step').innerHTML = VIEW[st.step](); thumb();
    $$('.progress button').forEach((b, i) => { b.disabled = i > st.reached; b.className = i < st.step ? 'done' : ''; i === st.step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    $('.nav').innerHTML = (st.step ? '<button type="button" class="btn line" data-back>Back</button>' : '<span></span>') + `<button type="submit" class="btn">${st.step < 3 ? 'Continue' : endpoint ? 'Send my request' : wa ? 'Send on WhatsApp' : 'Copy my request'}</button>`;
    if (st.step === 3 && !endpoint) $('#send-note').innerHTML = wa ? '<p class="notice">This opens WhatsApp with your design written out. Your request reaches us only when you press send there. Measurements are left out, so we will ask for those later.</p>' : '<p class="notice">Online requests are not switched on yet, so this page cannot send your design. You can copy it and keep it.</p>';
    summary();
    if (focus) { const h = $('.step-title'); h.focus({ preventScroll: true }); window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + scrollY - 100) }); }
  }
  function go(i, push) { st.step = i; st.reached = Math.max(st.reached, i); save(); if (push !== false) history.pushState({ sk: i }, '', '#' + STEPS[i][0]); paint(true); }
  addEventListener('popstate', e => { if (root.dataset.sent) return; const i = e.state && e.state.sk; go(Math.min(i || 0, st.reached), false); });

  /* ---------- checks ---------- */
  function fail(id, msg) { const e = document.getElementById('e-' + id), f = document.getElementById(id); if (e) e.textContent = msg; if (f) msg ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return msg ? (f || $(`[name=${id}]`)) : null; }
  function check() {
    const bad = [];
    const t = (id, msg) => { const f = fail(id, msg); if (f) bad.push(f); };
    if (st.step === 0) {
      t('type', st.type ? '' : 'Choose a garment to continue.');
      t('date', !st.flexible && ($('#date').validity.badInput || (st.date && st.date < today())) ? 'Choose a date from today onwards, or tick flexible.' : '');
      const p = st.place.trim(); t('place', /^[\d\s]+$/.test(p) && !/^[1-9]\d{5}$/.test(p.replace(/\s/g, '')) ? 'A PIN code has 6 digits. You can also type your city.' : '');
      t('qty', /^\d+$/.test(st.qty) && +st.qty >= 1 && +st.qty <= 50 ? '' : 'Enter a number from 1 to 50.');
    }
    if (st.step === 2 && st.method === 'self') {
      points().forEach(p => { const v = st.m[p.id]; if (v && v.raw && !/^\d{1,3}(\.\d{1,2})?$/.test(v.raw)) bad.push($(`#m-${p.id}`)); });
    }
    if (st.step === 3) {
      t('name', st.name.trim().length > 1 ? '' : 'Enter your name.');
      const d = st.phone.replace(/[\s()-]/g, ''); t('phone', /^(\+?91|0)?[6-9]\d{9}$/.test(d) || /^\+(?!91)\d{8,15}$/.test(d) ? '' : 'Enter a 10-digit mobile number, or start with + and the country code.');
      t('email', !st.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(st.email.trim()) ? '' : 'Check the email address.');
      t('consent', st.consent ? '' : 'Please tick this so we can reply to you.');
    }
    if (bad.length) bad[0].focus(); return !bad.length;
  }

  /* ---------- events ---------- */
  root.addEventListener('input', e => {
    const f = e.target; if (f.dataset.m) {
      const raw = f.value.trim().replace(',', '.'); if (raw) st.m[f.dataset.m] = { raw, unit: st.unit }; else delete st.m[f.dataset.m];
      $('#w-' + f.dataset.m).textContent = warn(points().find(p => p.id === f.dataset.m), st.m[f.dataset.m]); return;
    }
    if (['date', 'place', 'qty', 'notes', 'sample', 'name', 'phone', 'email'].includes(f.name)) { st[f.name] = f.value; if (document.getElementById('e-' + f.name)) fail(f.name, ''); save(); if (f.name === 'date') summary(); }
  });
  root.addEventListener('change', e => {
    const f = e.target, n = f.name;
    if (f.id === 'photo') return pick(f);
    if (n === 'type') { if (st.type !== f.value) { st.design = pickShared(st.design); st.m = {}; st.issues = []; st.style = ''; st.reached = st.step; } st.type = f.value; fail('type', ''); }
    else if (['occasion', 'fabric', 'basis'].includes(n)) st[n] = f.value;
    else if (n === 'flexible') { st.flexible = f.checked; $('#date').disabled = f.checked; fail('date', ''); }
    else if (n === 'consent') { st.consent = f.checked; fail('consent', ''); }
    else if (n === 'issues') st.issues = $$('[name=issues]:checked').map(x => x.value);
    else if (n === 'method') { st.method = f.value; $('#fit-extra').innerHTML = fitExtra(); track('sk_fit_help', { method: f.value }); }
    else if (st.step === 1 && f.type === 'radio') { st.design[n] = f.value; const g = OPT[st.type].groups.find(g => g.id === n); if (g && g.box) view = g.view || 'front'; }
    else return;
    save(); summary();
  });
  const pickShared = d => Object.fromEntries(['colour', 'motif'].filter(k => d[k]).map(k => [k, d[k]]));
  root.addEventListener('focusin', e => { const m = e.target.dataset && e.target.dataset.m; if (m) $$('.mp').forEach(g => g.classList.toggle('on', g.dataset.m === m)); });
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (sending) return;
    if (d.back !== undefined) go(st.step - 1);
    else if (d.go !== undefined) { if (+d.go > st.step && !check()) return; go(+d.go); }
    else if (d.view) { view = d.view; summary(); }
    else if (d.unit) { st.unit = d.unit; save(); $('#fit-extra').innerHTML = fitExtra(); $(`[data-unit=${d.unit}]`).focus(); }
    else if (d.unphoto !== undefined) { ref = null; $('#photo').value = ''; thumb(); }
  });
  function pick(f) {
    const x = f.files[0]; if (!x) return; fail('photo', '');
    const no = m => { f.value = ''; fail('photo', m); };
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(x.type)) return no('Choose a JPG, PNG or WebP picture.');
    if (x.size > 5 * 1024 * 1024) return no('That picture is over 5 MB. Choose a smaller one.');
    const r = new FileReader(); r.onerror = () => no('We could not read that picture. Try another one.');
    r.onload = () => { const i = new Image(); i.onerror = () => no('That file does not open as a picture. Try another one.'); i.onload = () => { ref = { name: x.name.slice(0, 80), type: x.type, data: r.result }; thumb(); }; i.src = r.result; };
    r.readAsDataURL(x);
  }

  /* ---------- sending ---------- */
  const text = () => [`Hello ${S.name}, I would like a quote for a ${OPT[st.type].label.toLowerCase()}.`, styleName() && `Starting from: ${styleName()}`, st.occasion && `For: ${st.occasion}`, `Needed by: ${st.flexible ? 'flexible' : niceDate(st.date) || 'not decided'}`, st.place && `Delivery: ${st.place}`, `Fabric: ${FAB[st.fabric]}`, `Pieces: ${st.qty}`, ...designRows().map(r => `${r[0]}: ${r[1]}`), st.notes && `Notes: ${st.notes}`, `Fit: ${METHOD[st.method][0]}`, issueText() && `Fit problems: ${issueText()}`, `Name: ${st.name}`].filter(Boolean).join('\n');
  const payload = () => ({
    action: 'request', key, type: st.type, typeLabel: OPT[st.type].label, style: st.style, occasion: st.occasion, date: st.flexible ? '' : st.date, flexible: st.flexible, place: st.place.trim(), fabric: FAB[st.fabric], qty: +st.qty,
    design: designRows(), notes: st.notes.trim(), method: METHOD[st.method][0], issues: issueText(), sample: st.method === 'garment' ? st.sample.trim() : '',
    measurements: st.method === 'self' ? measured().map(p => ({ name: p.name, raw: st.m[p.id].raw, unit: st.m[p.id].unit, cm: cm(st.m[p.id].raw, st.m[p.id].unit) })) : [], basis: st.basis,
    name: st.name.trim(), phone: st.phone.trim(), email: st.email.trim(), consent: st.consent, photo: ref ? { type: ref.type, data: ref.data.split(',')[1] } : null
  });
  async function send() {
    const note = $('#send-note'), b = $('.nav [type=submit]');
    if (!endpoint && wa) { window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text())}`, '_blank', 'noopener'); track('whatsapp_click', { category: st.type }); note.innerHTML = '<p class="notice">WhatsApp should now be open with your design. Press send there to reach us. If nothing opened, tap the button again.</p>'; return; }
    if (!endpoint) { try { await navigator.clipboard.writeText(text()); note.innerHTML = '<p class="notice">Copied. It has not been sent to anyone.</p>'; } catch (e) { note.innerHTML = `<div class="notice"><p>Select and copy the text below. It has not been sent to anyone.</p><textarea readonly aria-label="Your request" style="margin-top:10px">${esc(text())}</textarea></div>`; } return; }
    sending = true; b.disabled = true; b.textContent = 'Sending...'; note.innerHTML = '';
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 60000);
    try {
      const r = await fetch(endpoint, { method: 'POST', body: JSON.stringify(payload()), signal: stop.signal });
      const j = await r.json(); if (!j || j.ok !== true || !j.ref || !j.token) throw new Error(j && j.message || '');
      done(j);
    } catch (e) {
      const known = e instanceof Error && e.name === 'Error' && e.message;
      note.innerHTML = `<p class="notice">${known ? esc(e.message) : 'We could not confirm that your request arrived. Check your connection and press send again. It will not create a second request.'}</p>`;
      b.disabled = false; b.textContent = 'Send my request';
    } finally { clearTimeout(timer); sending = false; }
  }
  function done(j) {
    root.dataset.sent = 1; try { sessionStorage.removeItem('sk-design'); } catch (e) { }
    track('generate_lead', { category: st.type, event_id: uuid() });
    const link = new URL('track.html', location.href); link.hash = 't=' + j.token;
    root.style.display = 'block';
    root.innerHTML = `<div class="done-box" tabindex="-1"><h2>Request received</h2><p>Your reference</p><p class="ref">${esc(j.ref)}</p><p>We will look at your ${esc(OPT[st.type].label.toLowerCase())} design and contact you with questions or a quote. Nothing is cut until you approve the design, the fit and the price.</p>
      <p>Save this private link to follow your request. Anyone who has it can see the status.<br><a href="${esc(link.href)}">${esc(link.href)}</a></p>
      <div class="actions"><button type="button" class="btn cream" id="copy">Copy my link</button>${wa ? `<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${S.name}, my request reference is ${j.ref} (${OPT[st.type].label}).`)}">Message us on WhatsApp</a>` : ''}</div></div>`;
    const c = document.getElementById('copy'); c.onclick = async () => { try { await navigator.clipboard.writeText(link.href); c.textContent = 'Link copied'; } catch (e) { c.textContent = 'Select the link above to copy'; } };
    $('.done-box').focus(); scrollTo(0, 0);
  }
  $('form').addEventListener('submit', e => { e.preventDefault(); if (sending || !check()) return; if (st.step < 3) { track('sk_step_complete', { step_name: STEPS[st.step][0], category: st.type }); go(st.step + 1); } else send(); });

  history.replaceState({ sk: 0 }, '', location.pathname + location.search); track('sk_design_start', { category: st.type || 'none' }); paint();
})();
