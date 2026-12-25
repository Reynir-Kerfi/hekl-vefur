// Allar teikningar vefsins. Teiknaðar í kóða, ekkert er fengið frá öðrum.
const f = n => +n.toFixed(1);
const svg = (w, h, body, label, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" role="img" aria-label="${label}">${body}</svg>`;
const mix = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');
// Garn: dökk brún, litur og ljósir snúningar ofan á.
const yarn = (d, c, w) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${mix(c, -.32)}" stroke-width="${w}"/><path d="${d}" stroke="${c}" stroke-width="${f(w * .78)}"/><path d="${d}" stroke="${mix(c, .45)}" stroke-width="${f(w * .22)}" stroke-dasharray="${f(w * .45)} ${f(w * .7)}"/></g>`;
export const L = { lyng: '#c2183f', bleikt: '#ff9fb2', gult: '#ffc629', hvitt: '#fff6ee', blatt: '#2f6fb3', graent: '#4d8b57', svart: '#2a2529', appels: '#f26a1b' };

/* ---------- Ömmuferningur ---------- */
export function grannyBody(n, colors, u) {
  let o = '';
  for (let k = n; k >= 1; k--) {
    const c = colors[(k - 1) % colors.length], w = u * .27;
    for (let s = 0; s < 4; s++) {
      let g = '';
      for (let i = 0; i < k; i++) {
        const x = (i - (k - 1) / 2) * u * 1.18, y = -k * u * .82 - u * .12;
        for (const j of [-1, 1, 0]) g += yarn(`M${f(x + j * u * .13)} ${f(y + u * .78)}Q${f(x + j * u * .3)} ${f(y + u * .4)} ${f(x + j * u * .32)} ${f(y)}`, c, f(w));
        g += yarn(`M${f(x - u * .42)} ${f(y - u * .05)}Q${f(x)} ${f(y - u * .16)} ${f(x + u * .42)} ${f(y - u * .05)}`, c, f(w * .62));
      }
      const e = (k / 2) * u * 1.18, y = -k * u * .82 - u * .17; // hornbogi, 2 loftlykkjur
      g += yarn(`M${f(e - u * .17)} ${f(y)}Q${f(e + u * .32)} ${f(y - u * .2)} ${f(-y + u * .02)} ${f(-e + u * .17)}`, c, f(w * .62));
      o += `<g transform="rotate(${s * 90})">${g}</g>`;
    }
  }
  return o + yarn(`M${f(-u * .16)} 0A${f(u * .16)} ${f(u * .16)} 0 1 1 ${f(u * .16)} 0A${f(u * .16)} ${f(u * .16)} 0 1 1 ${f(-u * .16)} 0`, colors[0], f(u * .14));
}
export const hookShape = (len, w, c = '#ffc629') => { // liggjandi nál, krókur til vinstri við 0,0
  const h = w / 2;
  return `<path d="M${len} ${-h}H${w * 2.6}Q${w * 1.9} ${-h * .5} ${w * 1.5} ${-h}Q${w * .5} ${-h * 1.5} 0 0Q${w * .4} ${h * 1.2} ${w * 1.2} ${h * .3}L${w * 1.55} ${h * .1}Q${w * 1.7} ${h} ${w * 2.6} ${h}H${len}A${h} ${h} 0 0 0 ${len} ${-h}Z" fill="${c}"/><path d="M${w * 2.8} ${-h * .45}H${len - w * .5}" stroke="#fff" stroke-opacity=".55" stroke-width="${w * .14}" stroke-linecap="round"/>`;
};
export function hero() {
  const cs = [L.gult, L.hvitt, L.bleikt, L.hvitt, L.gult, L.bleikt, L.hvitt];
  return `<svg viewBox="0 0 760 640" class="heroart" role="img" aria-label="Stór heklaður ömmuferningur í gulu, bleiku og hvítu með heklunál" preserveAspectRatio="xMidYMid slice">
<g transform="translate(430 330) rotate(-9)"><g transform="translate(12 16)" opacity=".28"><rect x="-335" y="-335" width="670" height="670" rx="46" fill="#4a0418"/></g>${grannyBody(6, cs, 60)}</g>
${yarn('M118 640C70 560 20 520 60 450S190 420 150 340', L.hvitt, 13)}
<g transform="translate(148 322) rotate(38)"><g transform="translate(6 12)" opacity=".3">${hookShape(560, 26, '#4a0418').replace(/<path d="M7.*$/, '')}</g>${hookShape(560, 26)}</g></svg>`;
}

/* ---------- Táknmyndir: hver lykkja á fót í fyrri umferð og höfuð í sinni ---------- */
const head = (t, x, y, a) => {
  const tr = `transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"`;
  if (t === 'll') return `<ellipse ${tr} rx="4.6" ry="2.6" class="q0"/>`;
  if (t === 'kl') return `<circle ${tr} r="2.6" class="sf"/>`;
  if (t === 'fp') return `<path ${tr} d="M-4 -4L4 4M-4 4L4 -4" class="q1"/>`;
  return '';
};
const post = (t, x0, y0, x1, y1) => {
  if (t === 'fp') return `<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" class="q2"/>`;
  if (t === 'll' || t === 'kl') return '';
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux;
  const at = (k, w, sk = 0) => { const cx = x0 + dx * k, cy = y0 + dy * k; return `M${f(cx - nx * w - ux * sk)} ${f(cy - ny * w - uy * sk)}L${f(cx + nx * w + ux * sk)} ${f(cy + ny * w + uy * sk)}`; };
  let d = `M${f(x0 + ux * 2)} ${f(y0 + uy * 2)}L${f(x1)} ${f(y1)}` + at(1, 4.5);
  if (t === 'st' || t === 'uf' || t === 'ua') d += at(.55, 3.4, 2);
  if (t === 'tst') d += at(.45, 3.4, 2) + at(.65, 3.4, 2);
  let e = '';
  if (t === 'uf' || t === 'ua') { const s = t === 'uf' ? 1 : -1; e = `<path d="M${f(x0)} ${f(y0)}q${f(nx * 6 * s)} ${f(ny * 6 * s)} ${f(-ux * 5)} ${f(-uy * 5)}" class="q1"/>`; }
  return `<path d="${d}" class="q1"/>${e}`;
};
// layers: [{h, s:[{t, p:[vísar], w}]}]
export function chartRound(layers, label, r0 = 10) {
  let r = r0, prev = null, o = `<circle r="${r0 - 3}" class="q0"/>`;
  layers.forEach((l, li) => {
    const R = r + l.h, W = l.s.reduce((a, s) => a + (s.w || 1), 0); let acc = 0;
    let hs = l.s.map(s => { const a = (acc + (s.w || 1) / 2) / W * 2 * Math.PI; acc += s.w || 1; return { ...s, a }; });
    if (prev) { let sx = 0, sy = 0; for (const s of hs) for (const p of s.p || []) { const d = prev[p].a - s.a; sx += Math.cos(d); sy += Math.sin(d); } const off = Math.atan2(sy, sx); hs = hs.map(s => ({ ...s, a: s.a + off })); }
    let g = '';
    for (const s of hs) {
      const rr = s.t === 'll' ? R + (s.up || 0) : R; s.x = Math.sin(s.a) * rr; s.y = -Math.cos(s.a) * rr;
      const feet = s.p?.length ? s.p.map(p => prev ? prev[p] : null).filter(Boolean) : [];
      if (!prev) g += post(s.t, Math.sin(s.a) * r0, -Math.cos(s.a) * r0, s.x, s.y);
      for (const q of feet) g += post(s.t, q.x, q.y, s.x, s.y);
      g += head(s.t, s.x, s.y, s.a * 180 / Math.PI);
    }
    o += `<g class="c${li % 2}">${g}</g>`; prev = hs; r = R;
  });
  const S = r + 12; return `<svg viewBox="${-S} ${-S} ${2 * S} ${2 * S}" class="chart" role="img" aria-label="${label}">${o}</svg>`;
}
export function chartRows(rows, label, dx = 20) { // rows: [{h, s:[{t,p}] , n}] frá neðstu umferð
  let y = 0, prev = null, o = '', minx = 0, maxx = 0;
  rows.forEach((l, li) => {
    y -= l.h; const n = l.s.length;
    const hs = l.s.map((s, i) => ({ ...s, x: s.x ?? (i - (n - 1) / 2) * dx, y: y + (s.dy || 0) }));
    let g = '';
    for (const s of hs) { minx = Math.min(minx, s.x); maxx = Math.max(maxx, s.x); for (const p of s.p || []) if (prev) g += post(s.t, prev[p].x, prev[p].y, s.x, s.y); g += head(s.t, s.x, s.y, 0); }
    if (l.n) g += `<text x="${l.n % 2 ? 'R' : 'V'}" y="${f(y + l.h * .5 + 4)}" class="ct" text-anchor="${l.n % 2 ? 'start' : 'end'}">${l.n % 2 ? '← ' + l.n : l.n + ' →'}</text>`;
    o += `<g class="c${li % 2}">${g}</g>`; prev = hs;
  });
  o = o.replaceAll('x="R"', `x="${f(maxx + 14)}"`).replaceAll('x="V"', `x="${f(minx - 14)}"`);
  const x0 = minx - 52, w = maxx - minx + 104; return `<svg viewBox="${f(x0)} ${f(y - 14)} ${f(w)} ${f(-y + 24)}" class="chart" role="img" aria-label="${label}">${o}</svg>`;
}
const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).flat();
const incRound = (t, prevN, every, h) => ({ h, s: rep(prevN, i => (i + 1) % every === 0 ? [{ t, p: [i] }, { t, p: [i] }] : [{ t, p: [i] }]) });
const plain = (t, n, h, num) => ({ h, n: num, s: rep(n, i => ({ t, p: [i] })) });
const chain = n => ({ h: 8, s: rep(n, () => ({ t: 'll' })) });
const ring = (t, n, h) => ({ h, s: rep(n, () => ({ t })) });
function doilyLayers(upto = 9) {
  const N = 12, l = [ring('st', 24, 20)];
  l.push({ h: 20, s: rep(24, i => [{ t: 'st', p: [i] }, { t: 'll', w: .8 }]) });
  l.push({ h: 20, s: rep(24, i => [{ t: 'st', p: [2 * i + 1] }, { t: 'st', p: [2 * i + 1] }]) });
  l.push({ h: 20, s: rep(N, i => [{ t: 'fp', p: [4 * i], w: 1 }, ...rep(7, j => ({ t: 'll', up: 7 * Math.sin((j + 1) / 8 * Math.PI) }))]) });
  l.push({ h: 24, s: rep(N, i => { const p = [8 * i + 4]; return [...rep(3, () => ({ t: 'st', p })), { t: 'll', w: .8 }, { t: 'll', w: .8 }, ...rep(3, () => ({ t: 'st', p })), { t: 'll', w: .8 }]; }) });
  l.push({ h: 22, s: rep(N, i => { const p = [9 * i + 3, 9 * i + 4]; return [...rep(3, () => ({ t: 'st', p: [p[0]] })), { t: 'll', w: .7 }, { t: 'll', w: .7 }, ...rep(3, () => ({ t: 'st', p: [p[1]] })), ...rep(3, () => ({ t: 'll', w: .7 }))]; }) });
  l.push({ h: 22, s: rep(N, i => { const p = [11 * i + 3, 11 * i + 4]; return [...rep(4, () => ({ t: 'st', p: [p[0]] })), { t: 'll', w: .7 }, { t: 'll', w: .7 }, ...rep(4, () => ({ t: 'st', p: [p[1]] })), ...rep(3, () => ({ t: 'll', w: .7 }))]; }) });
  l.push({ h: 26, s: rep(N, i => [...rep(11, j => ({ t: 'tst', p: [13 * i + (j < 6 ? 4 : 5)] })), { t: 'fp', p: [13 * i + 11], w: 2 }]) });
  l.push({ h: 10, s: rep(N, i => [...rep(11, j => ({ t: 'fp', p: [12 * i + j] })), { t: 'kl', p: [12 * i + 11], w: 2 }]) });
  return l.slice(0, upto);
}
const zig = (h, n, num) => { // bylgja: ein eining á milli tveggja hálfra dala; 14n+1 lykkjur
  const s = [], N = 14 * n + 1; let i = 0; const push = p => s.push({ t: 'st', p });
  push([0, 1]); i = 2;
  for (let k = 0; k < n; k++) { rep(5, () => push([i++])); push([i]); push([i]); push([i]); i++; rep(5, () => push([i++])); if (k < n - 1) { push([i, i + 1, i + 2]); i += 3; } else { push([i, i + 1]); i += 2; } }
  if (i !== N || s.length !== N) throw Error('bylgjan gengur ekki upp');
  return { h, n: num, s: s.map((q, j) => ({ ...q, dy: -26 * (1 - Math.abs((j % 14) - 7) / 7) })) };
};
export const charts = {
  bokamerki: () => chartRows([chain(8), plain('fp', 8, 18, 1), plain('fp', 8, 18, 2), plain('fp', 8, 18, 3), plain('fp', 8, 18, 4)], 'Táknmynd: fjórar umferðir af 8 fastapinnum'),
  thvottaklutur: () => chartRows([chain(10), plain('fp', 10, 18, 1), plain('fp', 10, 18, 2), plain('fp', 10, 18, 3), plain('fp', 10, 18, 4)], 'Táknmynd: fastapinnar fram og til baka, sýndar 10 lykkjur af 30'),
  ennisband: () => chartRows([chain(15), plain('hst', 15, 24, 1), plain('hst', 15, 24, 2), plain('hst', 15, 24, 3), plain('hst', 15, 24, 4)], 'Táknmynd: fjórar umferðir af 15 hálfstuðlum'),
  bylgjuteppi: () => chartRows([{ h: 8, s: rep(29, j => ({ t: 'll', dy: -26 * (1 - Math.abs((j % 14) - 7) / 7) })) }, zig(28, 2, 1), zig(28, 2, 2), zig(28, 2, 3)], 'Táknmynd: tvær bylgjueiningar, 29 lykkjur', 15),
  kadlatrefill: () => { const row = (n, wr, cross) => ({ h: 28, n, s: rep(28, i => { const c = i >= 4 && (i - 4) % 8 < 4, k = (i - 4) % 8; if (!c) return { t: 'st', p: [i] }; if (cross) return { t: 'tst', p: [i + (k < 2 ? 2 : -2)] }; return { t: wr ? 'ua' : 'uf', p: [i] }; }) }); return chartRows([chain(28), plain('st', 28, 28, 1), row(2), row(3, 1), row(4, 0, 1), row(5, 1)], 'Táknmynd: fimm fyrstu umferðirnar með þremur köðlum', 15); },
  hufa: () => chartRound([ring('hst', 8, 20), incRound('hst', 8, 1, 20), incRound('hst', 16, 2, 20), incRound('hst', 24, 3, 20), incRound('hst', 32, 4, 20)], 'Táknmynd: fimm fyrstu umferðir húfunnar, úr 8 í 40 hálfstuðla'),
  lundi: () => chartRound([ring('fp', 6, 14), incRound('fp', 6, 1, 14), incRound('fp', 12, 2, 14), incRound('fp', 18, 3, 14), incRound('fp', 24, 4, 14)], 'Táknmynd: fimm fyrstu umferðir lundans, úr 6 í 30 fastapinna'),
  innkaupanet: () => { const l = [ring('st', 12, 20), incRound('st', 12, 1, 20), incRound('st', 24, 2, 20), incRound('st', 36, 3, 20), incRound('st', 48, 4, 20)]; const net = (p0) => ({ h: 18, s: rep(20, i => [...rep(5, j => ({ t: 'll', up: 7 * Math.sin((j + 1) / 6 * Math.PI) })), { t: 'fp', p: [p0(i)] }]) }); return chartRound([...l, net(i => (3 * i + 3) % 60), net(i => 6 * i + 2), net(i => 6 * i + 2)], 'Táknmynd: botn netsins og þrjár fyrstu netumferðirnar'); },
  blundudukur: () => chartRound(doilyLayers(), 'Táknmynd: blúndudúkurinn allur, níu umferðir'),
  ommuferningur: () => { // ferningslaga táknmynd, 3 umferðir
    const u = 38; let o = '<circle r="7" class="q0"/>';
    for (let k = 1; k <= 3; k++) { let g = ''; for (let s = 0; s < 4; s++) { let q = ''; for (let i = 0; i < k; i++) { const x = (i - (k - 1) / 2) * u * 1.15, y = -k * u * .8; for (const j of [-1, 0, 1]) q += post('st', x + j * 2, y + u * .66, x + j * 10, y); if (i < k - 1) q += head('ll', x + u * .575, y - 1, 0); } const e = k * u * .575; q += head('ll', e - 1, -k * u * .8 - 5, 20) + head('ll', k * u * .8 + 4, -e + 1, 70); g += `<g transform="rotate(${s * 90})">${q}</g>`; } o += `<g class="c${k % 2}">${g}</g>`; }
    return `<svg viewBox="-112 -112 224 224" class="chart" role="img" aria-label="Táknmynd: þrjár fyrstu umferðir ömmufernings">${o}</svg>`;
  },
};
export const symbols = [['ll', 'Loftlykkja'], ['kl', 'Keðjulykkja'], ['fp', 'Fastapinni'], ['hst', 'Hálfstuðull'], ['st', 'Stuðull'], ['tst', 'Tvöfaldur stuðull'], ['uf', 'Upphleyptur stuðull að framan'], ['ua', 'Upphleyptur stuðull að aftan']]
  .map(([t, n]) => ({ n, svg: `<svg viewBox="-14 -34 28 40" class="chart sym" aria-hidden="true"><g class="c0">${t === 'fp' ? head(t, 0, -14, 0) : post(t, 0, 0, 0, t === 'tst' ? -30 : t === 'hst' ? -20 : -25) + head(t, 0, -14, 0)}</g></svg>` }));

/* ---------- Skref fyrir skref: hvað er mikið af lykkjum á nálinni ---------- */
// p: {l: lykkjur á nál, u: uppslættir, inn: nál stungið í, gegn: garn dregið í gegnum svo margar, h: hæð lykkjunnar}
export function step(p, label) {
  const HY = 62, c = L.lyng, g = L.gult; let o = '', back = '', front = '';
  for (let i = 0; i < 5; i++) { const x = 30 + i * 34; back += yarn(`M${x} 158q-13 -15 2 -24q9 -4 14 5`, c, 9) + yarn(`M${x + 3} 158q14 -13 18 -20`, c, 9); }
  const loops = []; const n = p.l || 0, x0 = 76;
  for (let i = 0; i < n; i++) loops.push(yarn(`M${x0 + i * 21 + 5} ${HY - 13}C${x0 + i * 21 - 8} ${HY - 15} ${x0 + i * 21 - 9} ${HY + 14} ${x0 + i * 21 + 3} ${HY + 17}`, c, 8.5));
  const ends = n ? x0 + (n - 1) * 21 + 4 : 90;
  if (p.h) for (let k = 0; k < p.h; k++) o += yarn(`M${ends - 7} ${134 - k * 17}l12 -13M${ends + 9} ${134 - k * 17}l-12 -13`, c, 8);
  const topH = 134 - (p.h || 0) * 17;
  if (n) o += yarn(`M${ends - 4} ${HY + 17}Q${ends - 6} ${(HY + topH) / 2 + 8} ${ends - 3} ${topH}M${ends + 6} ${HY - 12}Q${ends + 13} ${HY + 6} ${ends + 5} ${topH}`, c, 8);
  if (p.inn) { o += yarn(`M70 ${HY + 34}q-16 12 -8 28M84 ${HY + 34}q14 12 6 30`, c, 8); }
  const uppsl = Array.from({ length: p.u || 0 }, (_, i) => { const x = x0 + n * 21 - 6 + i * 17; return yarn(`M${x + 12} ${HY - 14}Q${x - 3} ${HY} ${x + 3} ${HY + 15}`, g, 8); }).join('');
  let arrow = '';
  if (p.gegn) { front += yarn(`M14 ${HY - 34}Q40 ${HY - 34} 52 ${HY - 9}Q56 ${HY + 14} 36 ${HY + 20}`, g, 8); const e = x0 + (p.gegn - 1) * 21 + 22; arrow = `<path d="M54 26H${e - 6}" class="ar"/><path d="M${e} 26l-10 -6v12z" class="arf"/>`; }
  return svg(200, 170, `${back}${o}<g transform="translate(44 ${HY})">${hookShape(190, 13, '#8d99a6')}</g>${loops.join('')}${uppsl}${front}${arrow}`, label, 'step');
}
export const steps = {
  ll: [[{ l: 1 }, 'Byrjaðu með eina lykkju á nálinni.'], [{ l: 1, gegn: 1 }, 'Sláðu garninu upp á nálina og dragðu það í gegnum lykkjuna.'], [{ l: 1, h: 1 }, 'Ein loftlykkja er komin og áfram er ein lykkja á nálinni.']],
  kl: [[{ l: 1, inn: 1 }, 'Stingdu nálinni í lykkjuna sem á að hekla í.'], [{ l: 2, gegn: 2 }, 'Sláðu garninu upp á og dragðu það í gegnum allt sem er á nálinni.'], [{ l: 1 }, 'Ein lykkja er eftir á nálinni. Keðjulykkjan bætir nánast engri hæð við.']],
  fp: [[{ l: 1, inn: 1 }, 'Stingdu nálinni í lykkjuna fyrir neðan.'], [{ l: 2 }, 'Sæktu garnið og dragðu það upp. Nú eru 2 lykkjur á nálinni.'], [{ l: 2, gegn: 2 }, 'Sláðu garninu upp á og dragðu það í gegnum báðar.'], [{ l: 1, h: 1 }, 'Einn fastapinni er kominn.']],
  hst: [[{ l: 1, u: 1 }, 'Sláðu garninu einu sinni upp á nálina og stingdu henni svo í.'], [{ l: 3 }, 'Dragðu garnið upp. Nú eru 3 lykkjur á nálinni.'], [{ l: 3, gegn: 3 }, 'Sláðu garninu upp á og dragðu það í gegnum allar 3.'], [{ l: 1, h: 2 }, 'Einn hálfstuðull er kominn.']],
  st: [[{ l: 1, u: 1 }, 'Sláðu garninu einu sinni upp á nálina og stingdu henni svo í.'], [{ l: 3, gegn: 2 }, 'Dragðu garnið upp, 3 lykkjur á nál. Sláðu upp á og dragðu í gegnum 2.'], [{ l: 2, gegn: 2 }, 'Nú eru 2 eftir. Sláðu aftur upp á og dragðu í gegnum þær.'], [{ l: 1, h: 3 }, 'Einn stuðull er kominn.']],
  tst: [[{ l: 1, u: 2 }, 'Sláðu garninu tvisvar upp á nálina og stingdu henni svo í.'], [{ l: 4, gegn: 2 }, 'Dragðu garnið upp, 4 lykkjur á nál. Sláðu upp á og dragðu í gegnum 2.'], [{ l: 3, gegn: 2 }, 'Þá eru 3 eftir. Sláðu upp á og dragðu í gegnum 2, og svo aftur í gegnum síðustu 2.'], [{ l: 1, h: 4 }, 'Einn tvöfaldur stuðull er kominn.']],
};

/* ---------- Myndir af fullgerðum verkum ---------- */
const pat = (id, w, h, c, kind) => {
  const lo = mix(c, -.28), hi = mix(c, .22);
  const V = `<path d="M${w * .12} ${h * .2}Q${w * .2} ${h * .8} ${w * .5} ${h * .9}Q${w * .8} ${h * .8} ${w * .88} ${h * .2}" fill="none" stroke="${hi}" stroke-width="${w * .2}" stroke-linecap="round"/>`;
  const R = `<rect width="${w}" height="${h * .42}" fill="${hi}"/><path d="M0 ${h * .1}L${w} ${h * .34}" stroke="${c}" stroke-width="${h * .1}"/>`;
  return `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${lo}"/><rect width="${w}" height="${h * .9}" fill="${c}"/>${kind === 'rif' ? R : V}</pattern>`;
};
const scene = (bg, body, label) => svg(400, 300, `<rect width="400" height="300" fill="${bg}"/>${body}`, label, 'verk');
const sh = (d, c = 'rgba(40,0,15,.25)') => `<path d="${d}" fill="${c}" transform="translate(7 10)"/>`;
let uid = 0;
export const pictures = {
  bokamerki: () => { const i = 'b' + uid++; const fr = rep(7, k => yarn(`M${172 + k * 9.4} 236q${(k - 3) * 2} 22 ${(k - 3) * 4} 42`, L.gult, 5)).join(''); return scene('#2f6fb3', `<defs>${pat(i, 7.5, 7, L.gult)}</defs><g transform="rotate(14 200 150)"><path d="M168 28h64v208h-64z" fill="rgba(0,20,50,.3)" transform="translate(7 9)"/><rect x="168" y="28" width="64" height="208" rx="4" fill="url(#${i})"/>${fr}</g>`, 'Gult heklað bókamerki með kögri'); },
  thvottaklutur: () => { const i = 't' + uid++; const d = 'M108 52Q200 44 294 54Q302 150 292 250Q200 258 106 248Q98 150 108 52Z'; return scene('#ffc629', `<defs>${pat(i, 12, 10, '#f7f1ea')}</defs><g transform="rotate(-7 200 150)">${sh(d)}<path d="${d}" fill="url(#${i})"/><path d="${d}" fill="none" stroke="${mix(L.lyng, -.3)}" stroke-width="11"/><path d="${d}" fill="none" stroke="${L.lyng}" stroke-width="8" stroke-dasharray="6 2"/></g>`, 'Hvítur þvottaklútur með rauðum kanti'); },
  ommuferningur: () => scene('#7a0f2c', `<g transform="translate(200 150) rotate(6)"><rect x="-122" y="-120" width="250" height="250" rx="20" fill="rgba(30,0,10,.35)"/>${grannyBody(5, [L.gult, L.bleikt, L.hvitt, '#4fa3a5', L.hvitt], 27)}</g>`, 'Ömmuferningur með fimm umferðum'),
  ennisband: () => { const i = 'e' + uid++; const lit = '#4fa3a5'; return scene('#ff9fb2', `<defs><pattern id="${i}" width="13" height="8" patternUnits="userSpaceOnUse"><rect width="13" height="8" fill="${mix(lit, -.3)}"/><rect width="9.5" height="8" rx="3" fill="${lit}"/><path d="M2 1.5l5 5" stroke="${mix(lit, .4)}" stroke-width="2" stroke-linecap="round"/></pattern></defs><ellipse cx="206" cy="232" rx="142" ry="26" fill="rgba(90,0,30,.22)"/><ellipse cx="200" cy="112" rx="136" ry="42" fill="${mix(lit, -.55)}"/><path d="M64 112A136 42 0 0 0 336 112V188A136 42 0 0 1 64 188Z" fill="url(#${i})"/><path d="M64 112A136 42 0 0 0 336 112A136 42 0 0 0 64 112" fill="none" stroke="${mix(lit, .15)}" stroke-width="7"/><path d="M64 112A136 42 0 0 0 100 142V218A136 42 0 0 1 64 188Z" fill="#00323a" opacity=".22"/>`, 'Grænblátt ennisband með þverrifflum'); },
  hufa: () => { const i = 'h' + uid++; const d = 'M92 214C84 96 140 44 200 44S316 96 308 214Z'; const lines = rep(9, k => `<path d="M${92 + k * 1.2} ${204 - k * 17}Q200 ${222 - k * 17 + 4} ${308 - k * 1.2} ${204 - k * 17}" stroke="#fff" stroke-opacity=".12" stroke-width="3" fill="none"/>`).join(''); return scene('#4fa3a5', `<defs>${pat(i, 12, 16, L.lyng)}${pat(i + 'k', 9, 9, L.hvitt)}<clipPath id="${i}c"><path d="${d}"/></clipPath></defs><ellipse cx="206" cy="252" rx="128" ry="18" fill="rgba(0,30,35,.3)"/><path d="${d}" fill="url(#${i})"/><g clip-path="url(#${i}c)">${lines}<path d="M92 214C84 96 140 44 200 44C130 80 120 150 130 220Z" fill="#40000f" opacity=".2"/></g><path d="M84 196Q200 220 316 196L313 238Q200 264 87 238Z" fill="url(#${i}k)"/>`, 'Rauð hekluð húfa með hvítum kanti'); },
  innkaupanet: () => { let net = ''; for (let r = 0; r < 9; r++) { const y = 118 + r * 16, hw = 74 + 26 * Math.sin((r + 1) / 10 * Math.PI) , n = 9; for (let k = 0; k < n; k++) { const w = 2 * hw / n, x = 200 - hw + (k + (r % 2 ? .5 : 0)) * w; if (r % 2 && k === n - 1) continue; net += `M${f(x)} ${y}q${f(w / 2)} 26 ${f(w)} 0`; } } const c = '#f0dfc0';
    const fruit = `<circle cx="176" cy="212" r="33" fill="${L.appels}"/><circle cx="232" cy="206" r="36" fill="${L.lyng}"/><circle cx="204" cy="168" r="30" fill="${L.gult}"/><path d="M232 170q2 -12 12 -16" stroke="#5b3a1e" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return scene('#2f6fb3', `<ellipse cx="206" cy="268" rx="92" ry="13" fill="rgba(0,15,45,.35)"/>${yarn('M150 106C150 20 250 20 250 106', mix(c, -.25), 10)}${fruit}${yarn(net, c, 4.4)}${yarn('M146 250Q200 274 254 250', c, 9)}${yarn('M126 112Q200 124 274 112', c, 11)}${yarn('M146 112C146 34 254 34 254 112', c, 11)}`, 'Heklað innkaupanet með ávöxtum'); },
  bylgjuteppi: () => { let s = ''; const cs = [L.lyng, L.hvitt, L.gult, '#4fa3a5']; for (let k = 0; k < 13; k++) { let d = `M-20 ${20 + k * 24}`; for (let i = 0; i < 9; i++) d += `l25 -22l25 22`; const c = cs[k % 4]; s += `<path d="${d}" fill="none" stroke="${mix(c, -.25)}" stroke-width="25"/><path d="${d}" fill="none" stroke="${c}" stroke-width="22"/><path d="${d}" fill="none" stroke="${mix(c, -.12)}" stroke-width="16" stroke-dasharray="1.6 6"/>`; } return scene('#7a0f2c', s, 'Bylgjuteppi í rauðu, hvítu, gulu og grænbláu'); },
  lundi: () => { const i = 'l' + uid++; const body = 'M200 32C246 32 262 66 256 98C290 130 288 236 200 238C112 236 110 130 144 98C138 66 154 32 200 32Z'; return scene('#4fa3a5', `<defs>${pat(i, 9, 8, '#35303a')}${pat(i + 'v', 8, 7, '#f7f1ea')}${pat(i + 'a', 8, 7, L.appels)}</defs><ellipse cx="204" cy="262" rx="98" ry="14" fill="rgba(0,30,35,.32)"/><path d="M150 236q-30 22 6 26q38 2 36 -22zM250 236q30 22 -6 26q-38 2 -36 -22z" fill="url(#${i}a)"/><path d="${body}" fill="url(#${i})"/><path d="M130 128q-40 40 -24 86q26 -10 34 -50zM270 128q40 40 24 86q-26 -10 -34 -50z" fill="${mix('#35303a', -.35)}"/><path d="M130 128q-40 40 -24 86q26 -10 34 -50zM270 128q40 40 24 86q-26 -10 -34 -50z" fill="url(#${i})" opacity=".75"/><circle cx="200" cy="182" r="43" fill="url(#${i}v)"/><circle cx="172" cy="76" r="25" fill="url(#${i}v)"/><circle cx="228" cy="76" r="25" fill="url(#${i}v)"/><circle cx="174" cy="70" r="6" fill="#1a1418"/><circle cx="226" cy="70" r="6" fill="#1a1418"/><circle cx="176" cy="68" r="2" fill="#fff"/><circle cx="228" cy="68" r="2" fill="#fff"/><path d="M180 78Q200 62 220 78Q218 100 200 116Q182 100 180 78Z" fill="url(#${i}a)"/><path d="M181 84Q200 74 219 84" stroke="${L.gult}" stroke-width="5" fill="none"/>`, 'Heklaður lundi'); },
  kadlatrefill: () => { const i = 'k' + uid++; const c = '#efe3d2'; let o = ''; for (const x of [138, 200, 262]) for (let k = -1; k < 6; k++) { const y = k * 56; o += `<g>${[0, 9].map(d => yarn(`M${x + 14 - d} ${y}C${x + 14 - d} ${y + 28} ${x - 14 + 9 - d} ${y + 28} ${x - 14 + 9 - d} ${y + 56}`, c, 9)).join('')}${[0, 9].map(d => yarn(`M${x - 14 + d} ${y}C${x - 14 + d} ${y + 28} ${x + 14 - 9 + d} ${y + 28} ${x + 14 - 9 + d} ${y + 56}`, c, 9)).join('')}</g>`; } return scene('#c2183f', `<defs>${pat(i, 11, 15, '#e2d3bd')}</defs><rect x="112" y="-4" width="192" height="312" fill="rgba(50,0,15,.35)"/><rect x="102" y="-4" width="196" height="312" fill="url(#${i})"/>${o}`, 'Ljós trefill með þremur köðlum'); },
  blundudukur: () => { const d = charts.blundudukur().replace(/^<svg viewBox="(\S+)[^>]*>/, '').replace('</svg>', ''); return scene('#7a0f2c', `<g transform="translate(200 150) scale(.68)"><circle r="196" fill="rgba(30,0,10,.3)" transform="translate(6 10)"/><g class="lace">${d}</g></g>`, 'Hvítur blúndudúkur á rauðum fleti'); },
};

/* ---------- Allt um hekl ---------- */
export const hookAnatomy = () => svg(720, 190, `<g transform="translate(40 95) scale(1)">${hookShape(640, 34)}<rect x="230" y="-19" width="92" height="38" rx="10" fill="#e2a200"/></g>
${[[62, 'Höfuð', 'krækir í garnið', 40], [98, 'Háls', 'heldur garninu', 158], [200, 'Leggur', 'stærðin er mæld hér', 40], [316, 'Gripflötur', 'þumallinn hvílir hér', 158], [560, 'Skaft', 'liggur í lófanum', 40]].map(([x, a, b, y]) => { const up = y < 95; const an = x < 90 ? 'start' : 'middle', tx = x < 90 ? 20 : x; return `<path d="M${x} ${up ? 74 : 116}V${up ? 52 : 136}" class="ln"/><text x="${tx}" y="${up ? 22 : 154}" text-anchor="${an}" class="tb">${a}</text><text x="${tx}" y="${up ? 42 : 174}" text-anchor="${an}" class="tx">${b}</text>`; }).join('')}`, 'Hlutar heklunálar: höfuð, háls, leggur, gripflötur og skaft', 'anat');
export const yarnLine = (mm, c) => { const w = 6 + mm * 5.4; return `<svg viewBox="0 0 300 44" class="yl" aria-hidden="true" preserveAspectRatio="xMinYMid slice">${yarn('M-10 22Q40 14 90 22T190 22T310 22', c, f(w))}</svg>`; };
export const stitchTop = () => { let o = ''; for (let i = 0; i < 4; i++) { const x = 50 + i * 70; o += yarn(`M${x} 74Q${x + 30} 40 ${x + 66} 62`, L.bleikt, 15) + yarn(`M${x} 78Q${x + 34} 104 ${x + 66} 70`, L.lyng, 15); } return svg(360, 150, `${o}<text x="180" y="24" text-anchor="middle" class="tb">Aftari lykkjubogi (fjær þér)</text><text x="180" y="136" text-anchor="middle" class="tb">Fremri lykkjubogi (nær þér)</text>`, 'Efsti hluti lykkju: aftari lykkjubogi er fjær þér og fremri nær þér', 'anat'); };
export const height = () => { const H = [['ll', 'll', 14], ['kl', 'kl', 5], ['fp', 'fp', 30], ['hst', 'hst', 50], ['st', 'st', 74], ['tst', 'tvöf. st', 100]]; return svg(420, 156, H.map(([t, n, h], i) => { const x = 40 + i * 68; return `<g transform="translate(${x} 128)">${h > 20 ? [-9, 9].map(d => yarn(`M${d * .5} 0Q${d * 1.4} ${-h / 2} ${d * .8} ${-h}`, L.lyng, 11)).join('') : ''}${yarn(`M-17 ${-h}Q0 ${-h - 8} 17 ${-h}`, L.bleikt, 9)}</g><text x="${x}" y="150" text-anchor="middle" class="tb">${n}</text>`; }).join(''), 'Hæð lykkjanna borin saman, frá keðjulykkju upp í tvöfaldan stuðul', 'anat'); };
// Lítil mynd á stigaspjöldum: garnhnykill, ferningur, hringur, kaðall.
export const levelIcon = i => `<svg viewBox="-60 -60 120 120" aria-hidden="true">${[
  () => `<circle r="42" fill="${mix(L.gult, -.3)}"/>` + [-28, -14, 0, 14, 28].map(k => yarn(`M${-Math.sqrt(1700 - k * k)} ${k}Q0 ${k - 22} ${Math.sqrt(1700 - k * k)} ${k}`, L.gult, 13)).join('') + yarn('M30 30Q50 54 56 40', L.gult, 8),
  () => grannyBody(3, [L.gult, L.hvitt, L.bleikt], 19),
  () => [44, 30, 16].map((r, j) => yarn(`M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0`, [L.hvitt, L.gult, L.hvitt][j], 12)).join(''),
  () => [-60, -20, 20].map(y => yarn(`M20 ${y}C20 ${y + 20} -20 ${y + 20} -20 ${y + 40}`, L.bleikt, 16) + yarn(`M-20 ${y}C-20 ${y + 20} 20 ${y + 20} 20 ${y + 40}`, L.gult, 16)).join(''),
][i]()}</svg>`;

export const slipKnot = () => svg(400, 220, `${yarn('M-10 60C80 40 150 60 190 112C240 178 330 170 330 104S240 36 200 100C176 140 120 176 40 190', L.lyng, 15)}${yarn('M190 112C214 144 236 154 258 154', L.lyng, 15)}<g transform="translate(168 96) rotate(-4)">${hookShape(300, 17, '#8d99a6')}</g>${yarn('M214 118C218 104 222 92 230 82', L.lyng, 15)}<text x="20" y="34" class="tb">Frá hnyklinum</text><text x="20" y="214" class="tb">Lausi endinn</text>`, 'Byrjunarlykkja: garnið liggur í lykkju og nálin sækir þráðinn frá hnyklinum', 'step');
export const turning = () => charts.bokamerki().replace('class="chart"', 'class="chart turn"');
