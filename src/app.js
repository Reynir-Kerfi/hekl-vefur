{
  const store = { get: k => { try { return JSON.parse(localStorage.getItem('hekl:' + k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('hekl:' + k, JSON.stringify(v)); } catch { /* geymsla lokuð */ } } };
  // Myndbönd: spilarinn er sóttur til YouTube þegar smellt er, ekki fyrr.
  if (!document.documentElement.dataset.forskodun) document.addEventListener('click', e => {
    const v = e.target.closest('.vf'); if (!v || e.ctrlKey || e.metaKey) return; e.preventDefault();
    const f = document.createElement('iframe'); f.className = 'yt'; f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    f.title = v.dataset.t; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; v.replaceWith(f); f.focus();
  });
  // Merkt við umferðir og umferðateljari, geymt í vafra lesandans.
  for (const p of document.querySelectorAll('[data-verk]')) {
    const id = p.dataset.verk, boxes = [...p.querySelectorAll('.rows input')], out = p.querySelector('output');
    const done = store.get('m:' + id) || []; boxes.forEach((b, i) => { b.checked = done.includes(i); b.addEventListener('change', () => store.set('m:' + id, boxes.flatMap((x, j) => x.checked ? [j] : []))); });
    let n = +store.get('t:' + id) || 0; const show = () => { out.value = n; store.set('t:' + id, n); }; out.value = n;
    p.querySelector('.plus').addEventListener('click', () => { n++; show(); }); p.querySelector('.minus').addEventListener('click', () => { n = Math.max(0, n - 1); show(); });
    p.querySelector('.z').addEventListener('click', () => { n = 0; show(); boxes.forEach(b => { b.checked = false; }); store.set('m:' + id, []); });
  }
  const cur = document.querySelector('nav.m [aria-current]'); if (cur) cur.parentElement.scrollLeft = cur.offsetLeft - 90;
  // Forskoðun: allar síður í einu skjali.
  if (document.documentElement.dataset.forskodun) {
    const pages = [...document.querySelectorAll('[data-sida]')];
    const go = () => { const h = decodeURIComponent(location.hash.slice(1)) || 'forsida'; let p = pages.find(x => x.dataset.sida === h), el = null; if (!p) { el = document.getElementById(h); p = el?.closest('[data-sida]') || pages[0]; } pages.forEach(x => { x.hidden = x !== p; }); document.querySelectorAll('nav.m a').forEach(a => { a.toggleAttribute('aria-current', a.hash.slice(1) === p.dataset.sida || a.hash.slice(1) === p.dataset.stig); }); if (el) el.scrollIntoView(); else scrollTo(0, 0); };
    addEventListener('hashchange', go); go();
  }
}
