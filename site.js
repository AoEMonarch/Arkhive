{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Top bar turns solid once the title picture has gone; the clock runs through a sol down the home page.
  const top = $('.top'), clock = $('#clock'), stops = $$('[data-time]');
  const tick = () => {
    top.classList.toggle('solid', scrollY > 40);
    if (!clock) return;
    const y = scrollY + 80;
    const at = stops.map(e => [e.getBoundingClientRect().top + scrollY, +e.dataset.time]);
    let i = at.findLastIndex(a => a[0] <= y); if (i < 0) i = 0;
    const [y0, t0] = at[i], [y1, t1] = at[i + 1] || [y0 + 1, t0];
    const t = t0 + (t1 - t0) * Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    const m = Math.floor(t * 60 / 10) * 10;
    $('#sol').textContent = 'Sol ' + (1 + Math.floor(m / 1440));
    clock.textContent = String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();

  // Crew line-up
  $$('.crew-tabs button').forEach(b => b.onclick = () => {
    $$('.crew-tabs button').forEach(o => o.setAttribute('aria-pressed', o === b));
    $('#role-name').textContent = b.textContent; $('#role-text').textContent = b.dataset.text;
  });

  // Building list
  $$('.dock button').forEach(b => b.onclick = () => {
    $$('.dock button').forEach(o => o.setAttribute('aria-pressed', o === b));
    $$('.group').forEach(g => g.hidden = b.dataset.group !== 'all' && g.id !== b.dataset.group);
    const list = $('#list'); if (list.getBoundingClientRect().top < 0) list.scrollIntoView();
  });

  // Screenshots
  const box = $('#viewer');
  if (box) {
    const shots = $$('.gallery button'); let now = 0;
    const show = i => {
      now = (i + shots.length) % shots.length;
      const s = shots[now], img = $('img', box);
      img.src = s.dataset.full; img.alt = $('img', s).alt; $('p', box).textContent = $('.cap', s).textContent;
    };
    shots.forEach((s, i) => s.onclick = () => { show(i); box.showModal(); });
    $('#prev').onclick = () => show(now - 1); $('#next').onclick = () => show(now + 1); $('#shut').onclick = () => box.close();
    box.onkeydown = e => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); };
    box.onclose = () => shots[now].focus();
  }

  // Download page and the card on the title screen
  const r = window.ARKHIVE_RELEASE;
  if (r && r.available && /^https:\/\//.test(r.url)) {
    const lin = r.linux && /^https:\/\//.test(r.linux.url) ? r.linux : null;
    $$('[data-soon]').forEach(e => e.textContent = 'Version ' + r.version + ' for Windows' + (lin ? ' and Linux' : ''));
    const b = $('#get');
    if (b) {
      b.href = r.url; b.removeAttribute('aria-disabled'); b.removeAttribute('role'); b.textContent = 'Download for Windows';
      const l = $('#get-linux');
      if (lin) l.href = lin.url; else l.hidden = $('#linux-note').hidden = true;
      $('#get-title').textContent = 'ARKHIVE ' + r.version;
      const rows = [['Version', r.version], ['Size', lin ? r.size + ' for Windows, ' + lin.size + ' for Linux' : r.size], ['Released', r.date], [lin ? 'SHA-256, Windows' : 'SHA-256', r.sha256], ['SHA-256, Linux', lin && lin.sha256]].filter(x => x[1]);
      $('#get-facts').replaceChildren(...rows.flatMap(([k, v]) => { const t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = k; d.textContent = v; return [t, d]; }));
      // Downloads: GitHub's own count of the packed games, all versions and systems together. Left out if GitHub can't be reached.
      const repo = r.url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/releases\//);
      if (repo) fetch('https://api.github.com/repos/' + repo[1] + '/releases?per_page=100')
        .then(x => x.ok ? x.json() : Promise.reject())
        .then(list => {
          const n = list.flatMap(v => v.assets).filter(f => /\.(zip|tar\.gz)$/i.test(f.name)).reduce((sum, f) => sum + f.download_count, 0);
          if (!n) return;
          const t = document.createElement('dt'), d = document.createElement('dd');
          t.textContent = 'Downloads'; d.textContent = n.toLocaleString('en-GB'); d.id = 'get-count';
          const at = $('#get-facts').children[2] || null;   // straight after Version
          $('#get-facts').insertBefore(t, at); $('#get-facts').insertBefore(d, at);
        }).catch(() => {});
    }
  }
}
