/* SK Fashions: garment drawings.
   Every garment on the site is drawn here from a few options (neckline, sleeve,
   colour and so on), so a catalogue item looks finished before it has a photo.
   Use: SKDraw.garment({type:'blouse', neck:'round', colour:'#702C3D', ...}) */
(function () {
  let uid = 0;

  const mix = (hex, other, t) => {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const a = p(hex), b = p(other);
    return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const dark = (c, t) => mix(c, '#1d0f16', t);
  const light = (c, t) => mix(c, '#fff6ea', t);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const pt = p => p.map(n => +n.toFixed(1)).join(' ');

  /* ---------- fabric ---------- */
  function fabric(id, kind, base, ink) {
    const p = (w, h, inner, extra) =>
      `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${extra || ''}><rect width="${w}" height="${h}" fill="${base}"/>${inner}</pattern>`;
    const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${ink}"><ellipse cy="-4" rx="1.7" ry="3"/><ellipse cy="4" rx="1.7" ry="3"/><ellipse cx="-4" rx="3" ry="1.7"/><ellipse cx="4" rx="3" ry="1.7"/><circle r="1.3" fill="${light(ink, .5)}"/></g>`;
    const leaf = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke="${ink}" stroke-width="1.2"><path d="M0 9V-9"/><path fill="${ink}" d="M0-9q5 4 0 9q-5-5 0-9M0 2q7-1 8-6q-7 0-8 6M0 2q-7-1-8-6q7 0 8 6M0 8q6 0 7-5q-6 0-7 5M0 8q-6 0-7-5q6 0 7 5" stroke="none"/></g>`;
    switch (kind) {
      case 'booti': return p(30, 34, flower(8, 9, .95) + flower(23, 26, .95));
      case 'leaf': return p(40, 46, leaf(10, 12, 0) + leaf(30, 35, 180));
      case 'stripe': return p(14, 14, `<rect width="2" height="14" fill="${ink}"/>`);
      case 'pinstripe': return p(9, 9, `<rect width=".9" height="9" fill="${ink}"/>`);
      case 'check': return p(26, 26, `<path d="M0 6h26M6 0v26" stroke="${ink}" stroke-width="5" opacity=".35"/><path d="M0 18h26M18 0v26" stroke="${ink}" stroke-width="1"/>`);
      case 'dots': return p(18, 18, `<circle cx="4.5" cy="4.5" r="2" fill="${ink}"/><circle cx="13.5" cy="13.5" r="2" fill="${ink}"/>`);
      case 'ikat': return p(30, 40, `<path d="M15 3l3 5 4 3-3 4 2 5-3 5 2 4-5 8-5-8 2-4-3-5 2-5-3-4 4-3z" fill="${ink}"/><path d="M15 12l3 8-3 8-3-8z" fill="${base}"/><path d="M0 30l3 10H0M30 30l-3 10h3M0 0h3L0 10M30 0h-3l3 10" fill="${ink}" opacity=".7"/>`);
      case 'twill': return p(5, 5, `<path d="M-1 6L6-1" stroke="${ink}" stroke-width=".9" opacity=".6"/>`);
      default: return p(20, 20, '');
    }
  }

  const hanger = `<g fill="none" stroke-linecap="round"><path d="M200 92V74c0-9 13-9 13-20s-13-15-20-6" stroke="#8d7049" stroke-width="4"/><path d="M118 134Q180 98 200 92Q220 98 282 134" stroke="#7a4f30" stroke-width="12"/><path d="M120 131Q180 96 200 90" stroke="#b98559" stroke-width="3"/></g>`;
  const clipHanger = `<g fill="none" stroke-linecap="round"><path d="M200 50V36c0-9 13-9 13-19s-13-14-20-5" stroke="#8d7049" stroke-width="4"/><path d="M128 52H272" stroke="#7a4f30" stroke-width="8"/><path d="M130 50H262" stroke="#b98559" stroke-width="2"/></g>`;
  const clips = `<g fill="#b99361"><rect x="144" y="46" width="13" height="26" rx="3"/><rect x="243" y="46" width="13" height="26" rx="3"/></g><path d="M147 50v18M246 50v18" stroke="#e7cfa4" stroke-width="2"/>`;

  /* One sleeve on the left; the right one is this mirrored. */
  function sleeve(id, d, band, o, f, trim, flip) {
    const line = dark(o.colour, .5);
    return `<g${flip ? ' transform="translate(400 0) scale(-1 1)"' : ''}>
      <clipPath id="${id}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="url(#${f})"/>
      <g clip-path="url(#${id})">
        <path d="${d}" fill="${flip ? '#1d0f16' : '#fff6ea'}" opacity="${flip ? .16 : .07}"/>
        <path d="${band.fold}" fill="#1d0f16" opacity=".16"/>
        ${trim ? `<path d="${band.line}" stroke="${trim}" stroke-width="${band.w}" fill="none"/><path d="${band.line}" stroke="${dark(trim, .35)}" stroke-width="${band.w}" stroke-dasharray="2 6" fill="none" opacity=".45"/>` : `<path d="${band.line}" stroke="${line}" stroke-width="${band.w * .8}" fill="none" opacity=".22"/>`}
      </g>
      <path d="${d}" fill="none" stroke="${line}" stroke-width="1.6" stroke-linejoin="round"/>
    </g>`;
  }

  /* ---------- blouse ---------- */
  const shoulderY = x => 112 + (160 - x) * .42;
  const NECK = {
    round: { x: 157, d: 'C 159 178 178 204 200 204 S 241 178 243 Y' },
    v: { x: 159, d: 'Q 172 182 200 236 Q 228 182 241 Y' },
    square: { x: 157, d: 'L 162 200 Q 200 205 238 200 L 243 Y' },
    boat: { x: 135, d: 'Q 200 162 265 Y' },
    sweetheart: { x: 155, d: 'C 154 158 158 180 161 194 C 170 172 194 172 200 210 C 206 172 230 172 239 194 C 242 180 246 158 245 Y' }
  };
  const BACK = {
    round: { x: 157, d: 'C 162 158 180 172 200 172 S 238 158 243 Y' },
    deepu: { x: 155, d: 'C 153 230 160 314 200 314 S 247 230 245 Y' },
    keyhole: { x: 152, d: 'Q 200 140 248 Y', hole: 'M200 146C176 172 172 236 200 240C228 236 224 172 200 146Z' },
    closed: { x: 160, d: 'Q 200 128 240 Y' }
  };
  const SLEEVE_T = { sleeveless: 0, cap: .1, elbow: .42, threequarter: .68, full: 1 };

  function blouse(o) {
    const id = 'g' + (++uid), isBack = o.view === 'back';
    const N = isBack ? (BACK[o.back] || BACK.round) : (NECK[o.neck] || NECK.round);
    const y = +shoulderY(N.x).toFixed(1);
    const neck = `M ${N.x} ${y} ${N.d.replace('Y', y)}`;
    const body = `${neck} L 278 128 C 265 152 262 198 288 232 C 291 272 276 312 270 372 Q 200 387 130 372 C 124 312 109 272 112 232 C 138 198 135 152 122 128 Z`;
    const trim = o.trim, line = dark(o.colour, .5), lining = dark(o.colour, .38);
    const t = SLEEVE_T[o.sleeve] ?? .42;
    let sl = '';
    if (t > 0) {
      let d, band;
      if (o.sleeve === 'cap') {
        d = 'M126 126 C 102 131 88 150 80 182 Q 100 196 122 200 L 146 200 L 146 128 Z';
        band = { line: 'M80 182 Q100 196 122 200', w: 18, fold: 'M112 140q-10 26-6 54l18 6v-60z' };
      } else {
        const O = lerp([82, 168], [30, 432], t), I = lerp([112, 236], [64, 440], t);
        d = `M126 126 C 100 130 86 148 82 168 L ${pt(O)} Q ${pt([(O[0] + I[0]) / 2, Math.max(O[1], I[1]) + 7])} ${pt(I)} L 114 238 L 146 232 L 146 128 Z`;
        band = { line: `M${pt(O)} Q ${pt([(O[0] + I[0]) / 2, Math.max(O[1], I[1]) + 7])} ${pt(I)}`, w: 30, fold: `M118 160 C 108 200 98 230 ${pt(lerp(O, I, .55))} L ${pt(I)} L 114 236 Z` };
      }
      sl = sleeve(id + 'l', d, band, o, id + 'f', trim, false) + sleeve(id + 'r', d, band, o, id + 'f', trim, true);
    }
    const work = o.work === 'embroidery' && trim;
    const seam = isBack
      ? `<path d="M168 378 Q160 330 166 268M232 378 Q240 330 234 268"/>`
      : `<path d="M166 378 C158 330 158 292 134 214M234 378 C242 330 242 292 266 214"/>`;
    const closure = isBack
      ? (o.back === 'deepu' ? '' : `<path d="M200 ${N.hole ? 240 : 150}V380" stroke="${line}" stroke-width="1.4"/>`)
      : `<path d="M200 200V381" stroke="${line}" stroke-width="1.4"/>${[236, 262, 288, 314, 340, 364].map(b => `<circle cx="204" cy="${b}" r="2.6" fill="${trim || light(o.colour, .3)}"/>`).join('')}`;
    const tie = isBack && o.back === 'deepu' ? `<g fill="none" stroke="${trim || light(o.colour, .3)}" stroke-width="3" stroke-linecap="round"><path d="M154 152Q178 168 198 164M246 152Q222 168 202 164"/><path d="M199 165Q188 200 184 238M201 165Q214 204 214 252"/><path d="M200 164q-20-16-24-4t24 4q20-16 24-4t-24 4"/></g><g fill="${trim || light(o.colour, .3)}"><path d="M184 236l-8 24q8 6 16 0zM214 250l-8 24q8 6 16 0z"/><circle cx="184" cy="237" r="5"/><circle cx="214" cy="251" r="5"/></g>` : '';
    return `<defs>${fabric(id + 'f', o.motif, o.colour, o.ink || light(o.colour, .55))}
      <linearGradient id="${id}s" x1="0" x2="1"><stop stop-color="#fff6ea" stop-opacity=".18"/><stop offset=".35" stop-color="#fff6ea" stop-opacity="0"/><stop offset=".62" stop-color="#1d0f16" stop-opacity=".04"/><stop offset="1" stop-color="#1d0f16" stop-opacity=".42"/></linearGradient>
      <clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
      ${o.form ? '' : `<path d="M${N.x} ${y} Q200 ${y + (N.x < 140 ? 4 : 22)} ${400 - N.x} ${y} L 258 320 H142 Z" fill="${lining}"/>`}
      ${sl}
      <path d="${body}" fill="url(#${id}f)"/>
      <g clip-path="url(#${id}c)">
        <path d="${body}" fill="url(#${id}s)"/>
        <path d="M118 262 C140 300 176 296 198 252 L198 280 C178 318 140 316 120 292Z M202 252 C224 296 260 300 284 262 L282 292 C262 316 222 318 202 280Z" fill="#1d0f16" opacity="${isBack ? .05 : .13}"/>
        <path d="M130 372 C124 312 109 272 112 232 L124 226 C124 280 142 320 146 376Z" fill="#fff6ea" opacity=".12"/>
        <g fill="none" stroke="${line}" stroke-width="1.2" opacity=".75">${seam}</g>
        ${trim ? `<path d="M130 372Q200 387 270 372" stroke="${trim}" stroke-width="34" fill="none"/><path d="M130 364Q200 379 270 364" stroke="${dark(trim, .4)}" stroke-width="7" stroke-dasharray="3 5" fill="none" opacity=".55"/><path d="M129 354Q200 369 271 354" stroke="${light(trim, .35)}" stroke-width="1.5" fill="none"/>` : ''}
        ${closure}
        <path d="${neck}" fill="none" stroke="${trim || dark(o.colour, .25)}" stroke-width="${trim ? 15 : 9}"/>
        ${work ? `<g transform="translate(0 15)"><path d="${neck}" fill="none" stroke="${trim}" stroke-width="5" stroke-dasharray="0 10" stroke-linecap="round"/></g><g transform="translate(0 24)"><path d="${neck}" fill="none" stroke="${light(trim, .4)}" stroke-width="2.6" stroke-dasharray="0 10" stroke-linecap="round"/></g>` : ''}
        ${N.hole ? `<path d="${N.hole}" fill="${o.form || lining}" stroke="${trim || line}" stroke-width="5"/>` : ''}
      </g>
      ${N.hole ? `<circle cx="200" cy="145" r="4.5" fill="${trim || light(o.colour, .3)}"/>` : ''}
      ${tie}
      <path d="${body}" fill="none" stroke="${line}" stroke-width="1.8" stroke-linejoin="round"/>`;
  }

  /* ---------- trousers ---------- */
  function trouser(o) {
    const id = 'g' + (++uid), isBack = o.view === 'back';
    const line = dark(o.colour, .5);
    const rise = { high: 66, mid: 78, low: 90 }[o.rise] || 72;
    const hem = { straight: [122, 190], tapered: [146, 192], wide: [82, 194] }[o.fit] || [122, 190];
    const knee = { straight: [124, 193], tapered: [130, 194], wide: [106, 197] }[o.fit] || [124, 193];
    const len = { cropped: 418, ankle: 446, full: 470 }[o.length] || 462;
    const hip = o.fit === 'wide' ? 117 : knee[0] - 2;
    const w = [142 - (rise - 66) * .35, rise + 22];
    const leg = `M ${w[0]} ${w[1]} C 134 128 ${hip + 3} 158 ${hip} 196 C ${hip - 3} 250 ${knee[0] + 2} 296 ${knee[0]} 330 L ${hem[0]} ${len} Q ${(hem[0] + hem[1]) / 2} ${len + 7} ${hem[1]} ${len} L ${knee[1]} 330 Q 197 270 200 214 L 200 ${w[1]} Z`;
    const crease = `M ${(w[0] + 200) / 2 - 2} ${w[1] + (o.pleats === 'flat' ? 60 : 4)} Q ${(knee[0] + knee[1]) / 2} 250 ${(hem[0] + hem[1]) / 2} ${len + 3}`;
    const half = flip => `<g${flip ? ' transform="translate(400 0) scale(-1 1)"' : ''}>
      <clipPath id="${id}${flip ? 'r' : 'l'}"><path d="${leg}"/></clipPath>
      <path d="${leg}" fill="url(#${id}f)"/>
      <g clip-path="url(#${id}${flip ? 'r' : 'l'})">
        <path d="M${w[0] - 30} 60H${knee[0] + 22}L${hem[0] + 16} 480H60Z" fill="${flip ? '#1d0f16' : '#fff6ea'}" opacity="${flip ? .2 : .13}"/>
        <path d="M200 200 Q184 280 ${knee[1] - 14} 340 L${hem[1] - 12} 480H202Z" fill="#1d0f16" opacity=".24"/>
        <path d="${crease} L ${(hem[0] + hem[1]) / 2 + 16} ${len + 3} Q ${(knee[0] + knee[1]) / 2 + 10} 250 ${(w[0] + 200) / 2} ${w[1] + 60}Z" fill="#1d0f16" opacity=".12"/>
        ${o.fit === 'wide' ? `<path d="M126 230Q112 340 104 480L118 480Q124 350 134 250Z" fill="#1d0f16" opacity=".16"/>` : ''}
        ${o.hem === 'cuff' ? `<path d="M${hem[0] - 10} ${len - 20}Q${(hem[0] + hem[1]) / 2} ${len - 13} ${hem[1] + 10} ${len - 20}V490H60Z" fill="${dark(o.colour, .14)}"/><path d="M${hem[0] - 10} ${len - 20}Q${(hem[0] + hem[1]) / 2} ${len - 13} ${hem[1] + 10} ${len - 20}" fill="none" stroke="${line}" stroke-width="1.6"/>` : `<path d="M${hem[0] - 10} ${len - 13}Q${(hem[0] + hem[1]) / 2} ${len - 6} ${hem[1] + 10} ${len - 13}" fill="none" stroke="${light(o.colour, .3)}" stroke-width="1.2" stroke-dasharray="4 3"/>`}
      </g>
      <path d="${crease}" fill="none" stroke="${line}" stroke-width="1.3" opacity=".8"/>
      ${!isBack && o.pleats === 'double' ? `<path d="M${(w[0] + 200) / 2 - 16} ${w[1] + 4}q-3 30-1 52" fill="none" stroke="${line}" stroke-width="1.3"/>` : ''}
      ${o.pockets === 'none' ? '' : isBack
        ? `<path d="M152 ${w[1] + 44}h34" stroke="${line}" stroke-width="4"/><path d="M152 ${w[1] + 44}h34" stroke="${light(o.colour, .25)}" stroke-width="1"/><circle cx="169" cy="${w[1] + 52}" r="2.6" fill="${light(o.colour, .4)}"/>`
        : o.pockets === 'patch'
          ? `<path d="M${w[0] + 2} ${w[1] + 30}h36v44q-16 10-42 2z" fill="${dark(o.colour, .08)}" stroke="${line}" stroke-width="1.5"/>`
          : `<path d="M${w[0] + 14} ${w[1] + 2}L${w[0] - 8} ${w[1] + 62}" stroke="${line}" stroke-width="2"/><path d="M${w[0] + 19} ${w[1] + 2}L${w[0] - 4} ${w[1] + 65}" stroke="${light(o.colour, .3)}" stroke-width="1" stroke-dasharray="4 3"/>`}
      <path d="${leg}" fill="none" stroke="${line}" stroke-width="1.8" stroke-linejoin="round"/></g>`;
    const L = w[0], R = 400 - w[0], band = `M${L + 2} ${rise}Q200 ${rise + 7} ${R - 2} ${rise}L${R + 1} ${w[1] + 2}Q200 ${w[1] + 9} ${L - 1} ${w[1] + 2}Z`;
    return `<defs>${fabric(id + 'f', o.motif, o.colour, o.ink || light(o.colour, .4))}</defs>
      ${o.bare ? '' : clipHanger}
      ${half(false)}${half(true)}
      ${isBack ? '' : `<path d="M200 ${w[1]}V212" stroke="${line}" stroke-width="1.5"/><path d="M216 ${w[1] + 6}V160Q214 184 201 192" fill="none" stroke="${light(o.colour, .3)}" stroke-width="1.2" stroke-dasharray="4 3"/>`}
      <path d="${band}" fill="${dark(o.colour, .1)}" stroke="${line}" stroke-width="1.8" stroke-linejoin="round"/>
      ${o.waistband === 'elastic' ? `<path d="M${L + 5} ${rise + 12}Q200 ${rise + 19} ${R - 5} ${rise + 12}" fill="none" stroke="${line}" stroke-width="18" stroke-dasharray="1.4 5" opacity=".7"/><path d="M196 ${rise + 14}q-14 30-10 56M204 ${rise + 14}q12 30 12 62" fill="none" stroke="${light(o.colour, .6)}" stroke-width="3" stroke-linecap="round"/>`
        : `${[L + 20, 200 - 28, 228, R - 24].map(x => `<rect x="${x}" y="${rise}" width="6" height="28" rx="1.5" fill="${dark(o.colour, .22)}"/>`).join('')}${isBack ? '' : `<circle cx="204" cy="${rise + 16}" r="4.6" fill="#b99361" stroke="#6f5430"/>`}`}
      ${o.bare ? '' : clips}`;
  }

  /* ---------- T-shirt ---------- */
  function tee(o) {
    const id = 'g' + (++uid), isBack = o.view === 'back', line = dark(o.colour, .5);
    const s = { regular: [78, 0, 404], boxy: [92, 6, 366], oversized: [100, 16, 420] }[o.shape] || [78, 0, 404];
    const hw = s[0], drop = s[1], hem = s[2] + ({ crop: -62, long: 34 }[o.length] || 0);
    const S = [200 - hw - 2, 130 + drop], U = [200 - hw, 224 + drop];
    const N = isBack ? 'C 172 122 186 126 200 126 S 228 122 236 108'
      : o.neck === 'v' ? 'Q 180 142 200 178 Q 220 142 236 108'
      : o.neck === 'scoop' ? 'C 166 162 182 178 200 178 S 234 162 236 108'
      : 'C 170 138 184 148 200 148 S 230 138 236 108';
    const neck = 'M164 108 ' + N;
    const body = `${neck} L ${400 - S[0]} ${S[1]} C ${392 - S[0]} ${S[1] + 30} ${390 - S[0]} ${U[1] - 30} ${400 - U[0]} ${U[1]} L ${400 - U[0] - 2} ${hem} Q200 ${hem + 9} ${U[0] + 2} ${hem} L ${pt(U)} C ${S[0] + 10} ${U[1] - 30} ${S[0] + 8} ${S[1] + 30} ${pt(S)} Z`;
    const t = { short: .24, elbow: .48, full: 1 }[o.sleeve] || .24;
    const O = lerp([S[0] - 22, S[1] + 26], [S[0] - 76, 436], t), I = lerp([U[0], U[1] + 4], [S[0] - 40, 442], t);
    const mid = pt([(O[0] + I[0]) / 2, Math.max(O[1], I[1]) + 5]);
    const d = `M ${S[0] + 4} ${S[1] - 2} Q ${S[0] - 14} ${S[1] + 4} ${S[0] - 22} ${S[1] + 26} L ${pt(O)} Q ${mid} ${pt(I)} L ${U[0]} ${U[1] + 4} L ${U[0] + 22} ${U[1]} L ${U[0] + 22} ${S[1] - 6} Z`;
    const band = { line: `M${pt(O)} Q ${mid} ${pt(I)}`, w: o.trim ? 18 : 14, fold: `M${S[0] - 2} ${S[1] + 40} L ${pt(lerp(O, I, .55))} L ${pt(I)} L ${U[0] + 4} ${U[1] + 4}Z` };
    const rib = o.trim || dark(o.colour, .2), stitch = o.stitch === 'contrast' ? (o.ink || '#b99361') : light(o.colour, .3);
    return `<defs>${fabric(id + 'f', o.motif, o.colour, o.ink || light(o.colour, .5))}
      <linearGradient id="${id}s" x1="0" x2="1"><stop stop-color="#fff6ea" stop-opacity=".2"/><stop offset=".4" stop-color="#fff6ea" stop-opacity="0"/><stop offset="1" stop-color="#1d0f16" stop-opacity=".34"/></linearGradient>
      <clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
      <path d="M164 108Q200 ${isBack ? 118 : 126} 236 108L230 190H170Z" fill="${dark(o.colour, .4)}"/>
      ${sleeve(id + 'l', d, band, o, id + 'f', o.trim, false)}${sleeve(id + 'r', d, band, o, id + 'f', o.trim, true)}
      <path d="${body}" fill="url(#${id}f)"/>
      <g clip-path="url(#${id}c)"><path d="${body}" fill="url(#${id}s)"/>
        <path d="M${U[0] + 30} ${hem + 10}q10-60 40-92q-12 50-14 92zM${360 - U[0]} ${hem + 10}q-2-70-34-110q8 60 6 110z" fill="#1d0f16" opacity=".12"/>
        ${o.panel ? `<path d="M0 ${U[1] + 34}H400V500H0Z" fill="${o.panel}"/><path d="M0 ${U[1] + 34}H400" stroke="${line}" stroke-width="1.6"/><path d="M200 ${U[1] + 34}H400V500H230Z" fill="#1d0f16" opacity=".12"/>` : ''}
        <path d="M0 ${hem - 12}Q200 ${hem - 2} 400 ${hem - 12}" fill="none" stroke="${stitch}" stroke-width="1.5" stroke-dasharray="5 3"/>
        <path d="${neck}" fill="none" stroke="${rib}" stroke-width="21"/><path d="${neck}" fill="none" stroke="${dark(rib, .35)}" stroke-width="21" stroke-dasharray="1 3.6" opacity=".45"/>
      </g>
      ${!isBack && o.pocket ? `<path d="M222 196h40v38l-20 11-20-11z" fill="${o.trim || dark(o.colour, .1)}" stroke="${line}" stroke-width="1.5"/><path d="M225 203h34" stroke="${stitch}" stroke-width="1.4" stroke-dasharray="4 3"/>` : ''}
      <path d="${body}" fill="none" stroke="${line}" stroke-width="1.8" stroke-linejoin="round"/>`;
  }

  const DEFAULTS = {
    blouse: { neck: 'round', sleeve: 'elbow', back: 'round', work: 'border', motif: 'plain', colour: '#702C3D', trim: '#B99361' },
    trouser: { fit: 'straight', rise: 'high', length: 'full', pleats: 'flat', pockets: 'slant', waistband: 'structured', hem: 'plain', motif: 'twill', colour: '#3A594C' },
    tshirt: { shape: 'regular', neck: 'crew', sleeve: 'short', length: 'regular', stitch: 'tonal', motif: 'plain', colour: '#EFE5DB' }
  };
  const FN = { blouse, trouser, tshirt: tee };

  /* Just the shapes, for use inside a bigger picture. */
  function parts(o) {
    const clean = Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '' && v !== 'unsure'));
    const full = Object.assign({}, DEFAULTS[o.type], clean);
    if (o.type === 'blouse' && (full.work === 'none' || full.trim === 'none')) full.trim = null;
    return FN[o.type](full);
  }

  /* A complete picture: coloured ground, hanger, garment. */
  function garment(o, opt) {
    opt = opt || {};
    const label = (opt.label || 'Illustration of a garment').replace(/[<>&"]/g, '');
    const top = o.type === 'trouser' ? '' : hanger;
    const ground = opt.ground === 'none' ? '' : `<rect width="400" height="500" fill="${opt.ground || '#EFE5DB'}"/><path d="M0 0H150L400 380V500H290Z" fill="#fff" opacity=".13"/>`;
    const id = 'sh' + (++uid);
    const inner = opt.ground === 'none' ? parts(o) : `<defs><filter id="${id}" x="-10%" y="-10%" width="125%" height="125%"><feDropShadow dx="11" dy="9" stdDeviation="0" flood-color="#1d0f16" flood-opacity=".2"/></filter></defs><g filter="url(#${id})">${parts(o)}</g>`;
    return `<svg viewBox="${opt.box || '0 0 400 500'}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid ${opt.fit || 'slice'}">${ground}${opt.ground === 'none' && o.type !== 'trouser' && !opt.hang ? '' : top}${inner}</svg>`;
  }

  window.SKDraw = { garment, parts, DEFAULTS, dark, light };
})();
