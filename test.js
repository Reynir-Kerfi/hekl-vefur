// Sannreynir lykkjufjölda, tilvísanir og innri tengla. Keyrt áður en vefurinn er birtur.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as D from './src/draw.js';
const J = f => JSON.parse(fs.readFileSync(f, 'utf8')); let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
const vid = J('content/myndbond.json'), adf = J('content/adferdir.json'), tech = Object.values(adf).flat();
for (const [k, v] of Object.entries(vid)) { ok(/^[\w-]{11}$/.test(v.id), k); for (const f of ['titill', 'ras', 'mal', 'lengd', 'synir']) ok(v[f], `${k}: vantar ${f}`); }
for (const a of tech) { for (const v of a.v) ok(vid[v], `${a.id}: ${v}`); if (a.t) ok(D.steps[a.t], a.id); }
const sum = (r, i) => r.reduce((s, x) => s + x[0] * x[i], 0);
for (const f of fs.readdirSync('content/verkefni')) {
  const p = J('content/verkefni/' + f); ok(p.id + '.json' === f, f);
  for (const k of ['n', 'stig', 'stutt', 'timi', 'mal', 'nal', 'auka', 'efni', 'festa', 'kann', 'rad', 'kaflar', 'fragangur', 'utskyring', 'v']) ok(p[k]?.length, `${f}: vantar ${k}`);
  ok(/^\d+,\d+ mm/.test(p.nal[0]), 'nál í mm ' + f); ok(p.v.every(v => vid[v]), f); ok(p.kann.every(a => tech.some(t => t.id === a)), 'aðferð ' + f); ok(D.charts[p.id] && D.pictures[p.id], 'teikning ' + f);
  let prev = null, last = 0;
  for (const c of p.kaflar) { if (/^(1\.|Byrjun)/.test(c.r[0].u)) { prev = null; last = 0; }
    for (const r of c.r) { const id = `${p.id} ${c.n || ''} ${r.u}`;
      if (r.r) { const inn = r.af === 'bogar' ? prev.bogar : r.af ?? prev?.tala; ok(sum(r.r, 1) === inn, `${id}: tekur ${sum(r.r, 1)} en ${inn} eru til`); ok(sum(r.r, 2) === r.tala, `${id}: gefur ${sum(r.r, 2)} en skráð er ${r.tala}`); }
      const m = r.u.match(/^(\d+)\.(?:–(\d+)\.)? umf/); if (m) { ok(+m[1] === last + 1, `${id}: umferð vantar`); last = +(m[2] || m[1]); }
      prev = r; } }
}
// Fjöldi á táknmyndum: reiknað með sömu reglum og í uppskriftunum.
for (const [k, fn] of Object.entries(D.charts)) { const s = fn(); ok(!/NaN|undefined/.test(s), 'táknmynd ' + k); }
for (const [k, fn] of Object.entries(D.pictures)) ok(!/NaN|undefined/.test(fn()), 'mynd ' + k);
// Heklorð: aðeins orðin sem ákveðið var að nota.
const all = fs.readdirSync('content/verkefni').map(f => fs.readFileSync('content/verkefni/' + f, 'utf8')).join('');
ok(!/fastalykkj|galdralykkj|töfrahring/i.test(all), 'rangt heklorð í uppskrift');
// Allir innri tenglar og akkeri vísa á eitthvað sem er til.
execFileSync('node', ['build.js']);
const files = []; const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, e.name); e.isDirectory() ? walk(q) : q.endsWith('.html') && files.push(q); } }; walk('dist');
const html = Object.fromEntries(files.map(f => [f, fs.readFileSync(f, 'utf8')]));
for (const [f, h] of Object.entries(html)) { ok(!/undefined|NaN/.test(h), f);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); ok(new Set(ids).size === ids.length, `tvítekið id í ${f}`);
  for (const [, l] of h.matchAll(/href="([/#][^"]*)"/g)) { const [p, a] = l.split('#'); const t = p ? path.join('dist', p, /\.\w+$/.test(p) ? '' : 'index.html') : f; ok(fs.existsSync(t), `${f}: ${l}`); if (a) ok(html[t].includes(` id="${a}"`), `${f}: ${l}`); } }
console.log(`${n} atriði sannreynd, ${files.length} síður.`);
