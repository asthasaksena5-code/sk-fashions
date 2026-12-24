/* SK Fashions: the larger pictures (hero, process drawings, measuring figures). */
(function () {
  const D = window.SKDraw;

  /* ---------- hero: the fitting room ---------- */
  function hero() {
    const scallop = 'M330 640V262C330 236 350 234 356 214C364 190 390 192 400 168C412 142 440 150 456 128C474 104 498 108 520 74C542 108 566 104 584 128C600 150 628 142 640 168C650 192 676 190 684 214C690 234 710 236 710 262V640Z';
    return `<svg viewBox="0 0 900 760" role="img" aria-label="Illustration of a fitting room: a wine silk blouse and gold dupatta on a dress form, with trousers and a T-shirt on a brass rail" preserveAspectRatio="xMidYMax slice">
    <defs>
      <pattern id="hp" width="96" height="144" patternUnits="userSpaceOnUse"><g fill="none" stroke="#8d4457" stroke-width="1.5"><path d="M20 20q13 15 0 32q-13-17 0-32m0 8v18M68 92q13 15 0 32q-13-17 0-32m0 8v18"/></g></pattern>
      <linearGradient id="hw" gradientUnits="userSpaceOnUse" x1="-600" y1="0" x2="1000" y2="500"><stop stop-color="#7d3447"/><stop offset="1" stop-color="#5a2030"/></linearGradient>
      <linearGradient id="hn" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#f3d9b8"/><stop offset=".55" stop-color="#e3ab8c"/><stop offset="1" stop-color="#c77f74"/></linearGradient>
      <linearGradient id="hg" x1="0" x2="1"><stop stop-color="#f0cc83"/><stop offset=".5" stop-color="#d39f4b"/><stop offset="1" stop-color="#a87330"/></linearGradient>
      <linearGradient id="hf" x1="0" x2="1"><stop stop-color="#f0e2cf"/><stop offset="1" stop-color="#bfa587"/></linearGradient>
      <linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f0cc83"/><stop offset="1" stop-color="#93692f"/></linearGradient>
      <clipPath id="hc"><path d="${scallop}"/></clipPath>
    </defs>
    <rect x="-3000" y="-1400" width="4500" height="2160" fill="url(#hw)"/>
    <rect x="-3000" y="-1400" width="4500" height="2030" fill="url(#hp)" opacity=".55"/>
    <path d="M-3000 640H1500V760H-3000Z" fill="#3e1623"/><path d="M-3000 628H1500V644H-3000Z" fill="#8a4052"/>
    <path d="M314 640V256Q314 226 344 204Q470 120 520 44Q570 120 696 204Q726 226 726 256V640Z" fill="#4a1a29"/>
    <path d="${scallop}" fill="url(#hn)"/>
    <g clip-path="url(#hc)">
      <path d="M320 520Q380 470 430 500T540 480T640 498T730 470V650H320Z" fill="#b9696a" opacity=".55"/>
      <g fill="#a9565f" opacity=".7"><path d="M352 540V470q0-34 30-46q30 12 30 46v70zM378 424l4-22 4 22zM420 540v-46h34v46zM640 540v-54q0-22 20-30q20 8 20 30v54zM658 456l2-16 2 16z"/></g>
      <path d="M320 560Q520 520 730 560V650H320Z" fill="#8c3f50" opacity=".75"/>
      <path d="M330 90L470 90L710 560V640H640Z" fill="#fff3dc" opacity=".16"/>
    </g>
    <path d="${scallop}" fill="none" stroke="#d9a960" stroke-width="5"/>
    <path d="M308 640h424v14H308z" fill="#d9a960"/>

    <!-- brass rail -->
    <g><path d="M716 176H890M736 176V700M872 176V700" stroke="url(#hb)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M712 700h50M848 700h50" stroke="#93692f" stroke-width="9" stroke-linecap="round"/><circle cx="714" cy="176" r="8" fill="#f0cc83"/><circle cx="892" cy="176" r="8" fill="#d39f4b"/>
      <g transform="translate(596 152) scale(.86)">${D.garment({ type: 'trouser', fit: 'wide', pleats: 'double', colour: '#3A594C' }, { ground: 'none' }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
      <g transform="translate(664 143) scale(.74)">${D.garment({ type: 'tshirt', shape: 'boxy', colour: '#EFE5DB', trim: '#B99361', pocket: true, stitch: 'contrast' }, { ground: 'none', hang: true }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
    </g>

    <!-- dress form -->
    <ellipse cx="528" cy="712" rx="150" ry="17" fill="#210a12" opacity=".6"/>
    <path d="M514 520h16v170h-16z" fill="#8a5634"/><path d="M514 520h6v170h-6z" fill="#c08a58"/>
    <path d="M452 712q4-22 62-28h16q58 6 62 28q-12 5-24 0q-10-12-46-12t-46 12q-12 5-24 0z" fill="#6f4128"/><path d="M460 706q10-14 54-18" stroke="#c08a58" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g transform="translate(300 96) scale(1.11)">
      <path d="M182 60h36c0 26 4 42 24 52l38 18c-12 30-14 60 8 100-2 60-16 100-18 142 10 30 16 46 14 62q-84 20-168 0c-2-16 4-32 14-62-2-42-16-82-18-142 22-40 20-70 8-100l38-18c20-10 24-26 24-52z" fill="url(#hf)"/>
      <path d="M200 60V440" stroke="#a88f72" stroke-width="1.3"/><path d="M116 428q84 20 168 0v10q-84 20-168 0z" fill="#8a5634"/>
      <path d="M180 62q20 9 40 0l-1-9q-19 8-38 0z" fill="#6f4128"/><ellipse cx="200" cy="53" rx="19" ry="6" fill="#a86f45"/><path d="M194 48q-2-16 6-20q8 4 6 20z" fill="#c08a58"/>
      ${D.parts({ type: 'blouse', neck: 'sweetheart', sleeve: 'elbow', work: 'embroidery', motif: 'booti', ink: '#d9a960', colour: '#8a1f3c', trim: '#d9a960', form: '#efe0cc' })}
    </g>
    <!-- dupatta -->
    <path d="M590 206C632 204 650 226 646 258C632 330 548 394 474 462C430 504 424 566 404 622C392 660 366 690 332 706L436 716C452 660 470 596 520 540C590 466 664 392 668 268C668 220 640 190 600 190Z" fill="#7a4d1c" opacity=".35" transform="translate(8 8)"/>
    <path d="M572 214C606 192 646 202 652 250C654 330 556 390 482 458C438 500 432 566 408 624C392 664 362 694 322 712Q380 728 446 716C458 660 474 596 522 540C596 460 676 384 672 262C670 206 622 176 572 214Z" fill="url(#hg)"/>
    <path d="M604 206C640 218 646 250 640 280C620 350 540 402 478 474C448 516 444 580 420 640C408 676 388 700 364 716M626 200C660 222 660 262 652 296C630 364 556 416 504 484C466 536 460 600 440 654C432 682 420 704 408 718" fill="none" stroke="#8a5a22" stroke-width="2.5" opacity=".6"/>
    <path d="M590 206C624 206 640 232 636 268C618 336 534 394 476 458" fill="none" stroke="#fbe6b4" stroke-width="4" opacity=".7"/>
    <path d="M334 700Q388 714 448 704L446 716Q380 728 322 712Z" fill="#8a1f3c"/><path d="M322 712q62 16 124 4" stroke="#f0cc83" stroke-width="16" stroke-dasharray="2 5" fill="none" transform="translate(0 9)"/>
    <g fill="#8a1f3c">${[[640, 232], [648, 292], [618, 344], [570, 398], [520, 446], [486, 500], [458, 556], [442, 612], [412, 662]].map(p => `<path transform="translate(${p[0]} ${p[1]}) rotate(35)" d="M0-8q6 6 0 14q-6-8 0-14m-8 6q6-2 7 5q-6 1-7-5m16 0q-6-2-7 5q6 1 7-5"/>`).join('')}</g>

    <!-- table -->
    <g class="hero-table"><path d="M60 716V600h230v116" fill="none" stroke="#5d3320" stroke-width="15"/><path d="M36 584H312v20H36z" fill="#8a5634"/><path d="M36 584H312v5H36z" fill="#c99462"/>
      ${[['#3A594C', 560, 74, 158], ['#e8cfa2', 536, 82, 146], ['#b5503f', 512, 70, 160], ['#efe5db', 488, 88, 138], ['#2f3f66', 464, 80, 150]].map(b => `<rect x="${b[2]}" y="${b[1]}" width="${b[3]}" height="24" rx="11" fill="${b[0]}"/><path d="M${b[2] + 9} ${b[1] + 8}h${b[3] - 24}" stroke="#fff6ea" stroke-width="2.4" opacity=".4" stroke-linecap="round"/><path d="M${b[2] + b[3] * .6} ${b[1]}h${b[3] * .4 - 11}q11 0 11 12t-11 12h-${(b[3] * .4 - 11).toFixed(0)}z" fill="#1d0f16" opacity=".2"/>`).join('')}
      <path d="M244 584C262 566 296 566 300 592C304 620 282 646 290 690" fill="none" stroke="#f0cc83" stroke-width="11"/><path d="M244 584C262 566 296 566 300 592C304 620 282 646 290 690" fill="none" stroke="#5a2030" stroke-width="11" stroke-dasharray="1.6 8"/><path d="M284 690h12v9h-12z" fill="#d9d9d9"/>
      <g transform="translate(150 452) rotate(-14)" fill="none"><path d="M0 0L78-15M0-12L78 4" stroke="#e9e4de" stroke-width="7" stroke-linecap="round"/><path d="M0 0L78-15" stroke="#9d958d" stroke-width="1.5"/><ellipse cx="-15" cy="5" rx="16" ry="10" stroke="#302329" stroke-width="6"/><ellipse cx="-15" cy="-17" rx="16" ry="10" stroke="#302329" stroke-width="6"/><circle cx="36" cy="-6" r="3" fill="#302329"/></g>
    </g></svg>`;
  }

  /* ---------- process drawings, 280 x 200 ---------- */
  const frame = (bg, label, inner) => `<svg viewBox="0 0 280 200" role="img" aria-label="${label}"><rect width="280" height="200" fill="${bg}"/>${inner}</svg>`;
  const mini = (o, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${D.parts(o)}</g>`;
  const process = {
    share: () => frame('#E3C9BF', 'Illustration of a board of fabric and style references', `
      <rect x="34" y="22" width="212" height="156" rx="4" fill="#8a5634"/><rect x="42" y="30" width="196" height="140" fill="#c99b6d"/>
      <g transform="rotate(-5 100 95)"><rect x="60" y="44" width="78" height="100" fill="#1d0f16" opacity=".2" transform="translate(4 5)"/><rect x="60" y="44" width="78" height="100" fill="#FAF6F1"/>${mini({ type: 'blouse', neck: 'v', sleeve: 'elbow', colour: '#702C3D' }, 56, 34, .215)}</g>
      <g transform="rotate(6 190 80)"><rect x="152" y="40" width="70" height="56" fill="#3A594C"/><path d="M152 50h70M152 62h70M152 74h70M152 86h70" stroke="#d9b679" stroke-width="2"/></g>
      <g transform="rotate(-4 190 130)"><path d="M156 106h64v46l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4-6-4z" fill="#b5503f"/><path d="M160 116h56M160 128h56M160 140h56" stroke="#f3d9b8" stroke-width="3" stroke-dasharray="2 6"/></g>
      <g fill="#702C3D"><circle cx="98" cy="48" r="5"/><circle cx="190" cy="42" r="5"/><circle cx="186" cy="107" r="5"/></g>`),
    fit: () => frame('#3A594C', 'Illustration of a tape measure around a dress form', `
      <g transform="translate(48 -28) scale(.46)"><path d="M182 60h36c0 26 4 42 24 52l38 18c-12 30-14 60 8 100-2 60-16 100-18 142 10 30 16 46 14 62q-84 20-168 0c-2-16 4-32 14-62-2-42-16-82-18-142 22-40 20-70 8-100l38-18c20-10 24-26 24-52z" fill="#efe0cc"/><path d="M200 60q22 40 62 60 14 60 2 160-8 90 20 154-40 12-84 10z" fill="#1d0f16" opacity=".13"/><path d="M200 60V440M112 232q88 34 176 0M130 372q70 24 140 0" stroke="#a88f72" stroke-width="2.5" fill="none"/></g>
      <path d="M96 80Q140 100 184 80Q236 66 232 116T262 176" fill="none" stroke="#f0cc83" stroke-width="13"/><path d="M96 80Q140 100 184 80Q236 66 232 116T262 176" fill="none" stroke="#5a2030" stroke-width="13" stroke-dasharray="1.6 7.4"/>
      <path d="M118 176h48v24h-48z" fill="#6f4128"/>`),
    quote: () => frame('#D9B679', 'Illustration of an itemised quote', `
      <path d="M80 18H204V188${'l-6.2-7l-6.2 7'.repeat(10)}Z" fill="#5a3a12" opacity=".25" transform="translate(7 7)"/><path d="M80 18H204V188${'l-6.2-7l-6.2 7'.repeat(10)}Z" fill="#FAF6F1"/>
      <g fill="#302329" font-family="Inter,Arial,sans-serif" font-size="11"><text x="94" y="42" font-family="Playfair Display,Georgia,serif" font-size="16" font-weight="700">Your quote</text><text x="94" y="68">Stitching</text><text x="94" y="88">Fabric</text><text x="94" y="108">Lining</text><text x="94" y="128">Delivery</text></g>
      <path d="M154 65h36M154 85h36M154 105h36M154 125h36" stroke="#cdbfb1" stroke-width="7"/><path d="M94 138h96" stroke="#302329"/><rect x="94" y="147" width="96" height="16" rx="3" fill="#702C3D"/>
      <g transform="translate(214 126) rotate(24)"><path d="M0-62h14v64l-7 16-7-16z" fill="#702C3D"/><path d="M0-62h5v64H0z" fill="#a4566a"/><path d="M0 2l7 16 7-16z" fill="#efe0cc"/></g>`),
    approve: () => frame('#702C3D', 'Illustration of a design sheet marked approved', `
      <g transform="rotate(-3 140 100)"><rect x="52" y="20" width="176" height="160" fill="#1d0f16" opacity=".3" transform="translate(6 6)"/><rect x="52" y="20" width="176" height="160" fill="#FAF6F1"/>
      ${mini({ type: 'blouse', neck: 'sweetheart', sleeve: 'cap', colour: '#3A594C', trim: '#B99361' }, 44, 8, .27)}${mini({ type: 'blouse', view: 'back', back: 'deepu', sleeve: 'cap', colour: '#3A594C', trim: '#B99361' }, 128, 8, .27)}
      <path d="M68 130h56M68 142h44M68 154h50" stroke="#cdbfb1" stroke-width="5"/>
      <g transform="translate(182 146) rotate(-10)"><circle r="25" fill="none" stroke="#702C3D" stroke-width="3"/><circle r="20" fill="none" stroke="#702C3D"/><path d="M-10 0l7 8 14-16" fill="none" stroke="#702C3D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g>`)
  };

  /* ---------- measuring figures ---------- */
  const M = {
    blouse: {
      figure: 'body',
      points: [
        { id: 'bust', name: 'Bust', how: 'Around the fullest part, tape level across the back. Snug, not tight.', d: 'M147 196Q200 214 253 196', at: [268, 194], cm: [60, 170] },
        { id: 'underbust', name: 'Underbust', how: 'Around the ribcage directly under the bust.', d: 'M152 226Q200 240 248 226', at: [132, 228], cm: [50, 160] },
        { id: 'waist', name: 'Waist', how: 'Around the narrowest part of the torso.', d: 'M158 268Q200 280 242 268', at: [258, 268], cm: [45, 170] },
        { id: 'shoulder', name: 'Shoulder', how: 'Across the back, from one shoulder bone to the other.', d: 'M146 138Q200 126 254 138', at: [200, 118], cm: [28, 60] },
        { id: 'sleeve', name: 'Sleeve length', how: 'From the shoulder bone down to where you want the sleeve to end.', d: 'M138 146L110 236', at: [104, 190], cm: [5, 75] },
        { id: 'length', name: 'Blouse length', how: 'From the top of the shoulder, over the bust, to where the blouse should end.', d: 'M178 134Q172 190 176 254', at: [186, 172], cm: [25, 70] }
      ]
    },
    trouser: {
      figure: 'body',
      points: [
        { id: 'waist', name: 'Waist', how: 'Around the body where you want the waistband to sit.', d: 'M158 268Q200 280 242 268', at: [258, 268], cm: [45, 170] },
        { id: 'hip', name: 'Hip', how: 'Around the fullest part of the seat, feet together.', d: 'M140 322Q200 340 260 322', at: [276, 322], cm: [60, 180] },
        { id: 'thigh', name: 'Thigh', how: 'Around the fullest part of one thigh.', d: 'M143 366Q170 376 197 366', at: [126, 366], cm: [30, 110] },
        { id: 'rise', name: 'Rise', how: 'Seated: from the waistband line down to the chair, along the side.', d: 'M228 270V344', at: [240, 306], cm: [15, 50] },
        { id: 'inseam', name: 'Inseam', how: 'Inside leg, from the top of the thigh to the ankle or chosen hem.', d: 'M205 356L209 556', at: [200, 470], cm: [40, 100] },
        { id: 'hem', name: 'Hem opening', how: 'Around the bottom of the trouser leg as you want it finished.', d: 'M152 548Q168 555 184 548', at: [136, 548], cm: [20, 90] }
      ]
    },
    tshirt: {
      figure: 'body',
      points: [
        { id: 'chest', name: 'Chest', how: 'Around the fullest part of the chest, tape level across the back.', d: 'M147 196Q200 214 253 196', at: [268, 194], cm: [60, 180] },
        { id: 'shoulder', name: 'Shoulder', how: 'Across the back, from one shoulder bone to the other.', d: 'M146 138Q200 126 254 138', at: [200, 118], cm: [28, 65] },
        { id: 'length', name: 'Body length', how: 'From the top of the shoulder to where the T-shirt should end.', d: 'M178 134Q170 220 174 322', at: [186, 238], cm: [35, 100] },
        { id: 'sleeve', name: 'Sleeve length', how: 'From the shoulder bone to where the sleeve should end.', d: 'M138 146L110 236', at: [104, 190], cm: [5, 75] },
        { id: 'neck', name: 'Neck', how: 'Around the base of the neck, with one finger under the tape.', d: 'M182 110Q200 120 218 110', at: [236, 106], cm: [25, 60] }
      ]
    }
  };
  const halfBody = 'M200 30C178 30 172 50 174 68C176 84 184 92 184 98C184 112 180 118 166 124C150 130 138 134 134 152C128 184 116 214 108 244C100 276 94 304 90 328C86 344 88 354 94 354C102 352 104 338 106 326C116 296 128 268 134 242L146 202C150 230 158 248 157 268C148 290 138 308 139 334C142 390 150 420 150 452C146 490 154 530 158 566C154 582 148 590 152 594C164 598 180 596 182 588C182 576 180 570 182 560C190 510 190 480 190 452C192 420 198 390 200 352Z';
  function figure(type, active) {
    const set = M[type];
    return `<svg viewBox="60 20 280 590" class="measure-fig" role="img" aria-label="Body outline showing where to measure for a ${type === 'tshirt' ? 'T-shirt' : type}">
      <g><path d="${halfBody}" fill="#E3C9BF"/><path d="${halfBody}" fill="#D3B3A8" transform="translate(400 0) scale(-1 1)"/>
      <path d="M146 142Q170 150 176 134M254 142Q230 150 224 134M157 268Q200 282 243 268M139 330Q176 346 200 352Q224 346 261 330" fill="none" stroke="#a98075" stroke-width="1.2" opacity=".7"/></g>
      ${set.points.map((p, i) => `<g class="mp${p.id === active ? ' on' : ''}" data-m="${p.id}"><path d="${p.d}"/><circle cx="${p.at[0]}" cy="${p.at[1]}" r="11.5"/><text x="${p.at[0]}" y="${p.at[1] + 4.5}">${i + 1}</text></g>`).join('')}</svg>`;
  }

  window.SKScenes = { hero, process, figure, measures: M };
})();
