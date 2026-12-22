/* Page behaviour: renders content from data.js, dresses the page, and runs the scroll motion. */
(function () {
  var D = window.PORTFOLIO, root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!calm) root.classList.add('js');

  /* ---------- render content ---------- */
  $$('.word').forEach(function (w, n) {
    w.innerHTML = w.textContent.split('').map(function (c, i) { return '<span style="--i:' + (n * 4 + i) + '">' + c + '</span>'; }).join('');
  });
  $('#steps').innerHTML = D.process.map(function (s, i) { return '<li' + (i ? '' : ' class="on"') + '><h2>' + esc(s.title) + '</h2><p><span>' + esc(s.text) + '</span></p></li>'; }).join('');
  $('#featured').innerHTML = D.featured.map(function (p, i) {
    return '<article class="card" id="' + p.id + '" style="--bg:' + p.bg + ';--fg:' + p.ink + ';--n:' + i + '"><div class="card-text">' +
      '<p class="kind">' + esc(p.kind) + '</p><h3>' + esc(p.name) + '</h3><p class="tagline">' + esc(p.tagline) + '</p>' +
      '<ul>' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="stack">' + p.stack.map(esc).join(', ') + '</p>' +
      '<div class="links">' + p.links.map(function (l, n) { return '<a class="btn' + (n ? ' line' : '') + '" href="' + esc(l[1]) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name + ', ' + l[0]) + '">' + esc(l[0]) + '</a>'; }).join('') + '</div>' +
      '</div><div class="cover">' + (window.COVERS[p.id] ? window.COVERS[p.id]() : '') + '</div></article>';
  }).join('');
  $('#more-rows').innerHTML = D.more.map(function (b) {
    return '<a class="row" data-cat="' + b.cat + '" href="' + esc(b.href) + '" target="_blank" rel="noopener"><h3>' + esc(b.name) + '</h3><p>' + esc(b.desc) + '</p><span>' + esc(b.tag) + '</span></a>';
  }).join('');
  function tape(list) { var s = list.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(''); return s + s + s; }
  $('#tape-a').innerHTML = tape(D.skills[0].items.concat(D.skills[1].items));
  $('#tape-b').innerHTML = tape(D.skills[2].items.concat(D.skills[3].items));
  $('#read').innerHTML = $('#read').textContent.split(' ').map(function (w) { return '<span>' + esc(w) + '</span>'; }).join(' ');
  $('#year').textContent = new Date().getFullYear();

  var pkTime = $('#pk-time');
  function tickClock() {
    try { pkTime.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    catch (e) { pkTime.parentNode.hidden = true; }
  }
  tickClock(); setInterval(tickClock, 1000);

  /* ---------- wardrobe: change the jacket, and the whole page with it ---------- */
  var looks = D.looks, current = 0, fields = $('#fields'), people = $('#people'), swatches = $('#swatches');
  function src(l) { return 'img/' + l.id + '.webp'; }
  function jacket(l) {
    return '<svg viewBox="0 0 58 74" aria-hidden="true"><rect width="58" height="74" fill="' + l.field + '"/><path d="M18 16 L29 24 L40 16 L44 74 H14Z" fill="' + l.shirt + '"/>' +
      '<path d="M18 15 L6 22 V74 H27 L19 38Z M40 15 L52 22 V74 H31 L39 38Z" fill="' + l.suit + '"/><path d="M18 15 L12 36 L18 38 L16 43 L28 74 M40 15 L46 36 L40 38 L42 43 L30 74" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.4"/></svg>';
  }
  swatches.innerHTML = looks.map(function (l, i) { return '<button type="button" class="swatch" role="radio" aria-checked="' + !i + '" tabindex="' + (i ? -1 : 0) + '" aria-label="' + esc(l.name) + ' jacket" title="' + esc(l.name) + '">' + jacket(l) + '</button>'; }).join('');
  $('#strips').innerHTML = [0, 1, 2, 3].map(function (i) { return '<i style="--off:' + [1, -0.7, 0.5, -1][i] + ';--x:' + [0, 30, 59, 89][i] + '%"></i>'; }).join('');

  function layer(l) {
    var f = document.createElement('i'); f.style.setProperty('--c', l.field); if (l.glow) f.style.setProperty('--light', l.glow);
    var p = document.createElement('div'); p.innerHTML = '<img src="' + src(l) + '" width="1240" height="1057" alt="Portrait of Muhammad Zain Khan in a ' + l.name.toLowerCase() + ' jacket">';
    return [f, p];
  }
  function paint(l) {
    root.style.setProperty('--field', l.field); root.style.setProperty('--glow', l.glow || 'transparent'); root.style.setProperty('--on-field', l.ink); root.style.setProperty('--accent', l.accent); root.style.setProperty('--foot', l.foot); $('.skills').style.setProperty('--hit', l.glow ? l.accent : 'var(--snow)');
    $('meta[name=theme-color]').content = l.field;
    $('#peek').innerHTML = '<img src="' + src(l) + '" alt="">';
    // each strip of the About portrait wears a different jacket, starting with the current one
    $$('#strips i').forEach(function (s, i) { var k = looks[(looks.indexOf(l) + i) % looks.length]; s.style.setProperty('--c', k.glow ? '#fffdf8' : k.field); s.style.backgroundImage = 'url("' + src(k) + '")'; });
    window.LAPTOP.setColor(l.accent, l.glow || l.field);
  }
  function wear(i, x, y) {
    if (i === current) return;
    current = i;
    var l = looks[i], pair = layer(l), img = $('img', pair[1]);
    $$('.swatch').forEach(function (b, n) { b.setAttribute('aria-checked', String(n === i)); b.tabIndex = n === i ? 0 : -1; });
    function show() {
      if (current !== i) return;
      fields.appendChild(pair[0]); people.appendChild(pair[1]); paint(l);
      // once the new layer covers the stage, drop everything beneath it
      function tidy() { pair.forEach(function (el) { while (el.previousSibling) el.parentNode.removeChild(el.previousSibling); }); }
      if (calm || !pair[0].animate) return tidy();
      var r = Math.hypot(window.innerWidth, window.innerHeight), opt = { duration: 950, easing: 'cubic-bezier(.6,0,.2,1)' };
      pair.forEach(function (el) { el.animate([{ clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)' }], opt); });
      setTimeout(tidy, 960);
    }
    if (img.decode) img.decode().then(show, show); else show();
  }
  var first = layer(looks[0]); first[1].className = 'enter'; fields.appendChild(first[0]); people.appendChild(first[1]); paint(looks[0]);
  swatches.addEventListener('click', function (e) {
    var b = e.target.closest('.swatch'); if (!b) return;
    var r = b.getBoundingClientRect(), s = $('.stage').getBoundingClientRect();
    wear($$('.swatch').indexOf(b), r.left + r.width / 2 - s.left, r.top + r.height / 2 - s.top);
  });
  swatches.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); var b = $$('.swatch')[(current + d + looks.length) % looks.length]; b.focus(); b.click();
  });
  window.addEventListener('load', function () { looks.forEach(function (l) { new Image().src = src(l); }); });
  if (document.fonts) document.fonts.load('900 40px Archivo').then(function () { var l = looks[current]; window.LAPTOP.setColor(l.accent, l.glow || l.field); });

  /* ---------- smooth scroll and menu ---------- */
  var lenis = !calm && window.Lenis ? new Lenis({ lerp: 0.11, anchors: false }) : null;
  var nav = $('.nav'), menuBtn = $('.menu-btn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (lenis) lenis[open ? 'stop' : 'start']();
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    setMenu(false);
    var t = $(a.getAttribute('href')); if (!t || !lenis) return;
    e.preventDefault();
    lenis.scrollTo(t.id === 'home' ? 0 : t, { duration: 1.5, offset: t.id === 'about' ? 0 : -20 });
    history.replaceState(null, '', a.getAttribute('href'));
    t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  });

  /* ---------- scroll motion ---------- */
  var hero = $('.hero'), stage = $('.stage'), letters = $$('.word span'), strips = $('#strips'), read = $('#read'), words = $$('span', read);
  var tapes = [$('#tape-a'), $('#tape-b')], tapeX = [0, 0], proc = $('.process'), steps = $$('#steps li'), cards = $$('.card'), foot = $('.foot-poster'), stretch = $$('.stretch');
  var spy = ['home', 'about', 'projects', 'skills', 'contact'].map(function (id) { return document.getElementById(id); }), links = $$('.nav-links a');
  var mouse = { x: -1, y: 0 }, widths = letters.map(function () { return 70; }), lastY = window.scrollY, speed = 0, lastT = 0;
  window.addEventListener('pointermove', function (e) { if (fine) { mouse.x = e.clientX; mouse.y = e.clientY; } });

  function set(el, k, v) { if (el['_' + k] !== v) { el['_' + k] = v; el.style.setProperty(k, v); } }

  function frame(now) {
    if (lenis) lenis.raf(now);
    var vh = window.innerHeight, vw = window.innerWidth, y = window.scrollY, dt = Math.min(50, now - lastT || 16), phone = vw <= 860;
    lastT = now; speed += ((y - lastY) - speed) * 0.12;
    set(root, '--p', (y / Math.max(1, root.scrollHeight - vh)).toFixed(4));
    if (Math.abs(y - lastY) > 2 && !nav.classList.contains('open')) nav.classList.toggle('away', y > lastY && y > vh);
    lastY = y;

    // hero: the name splits apart and the portrait walks forward
    var hr = hero.getBoundingClientRect();
    if (hr.bottom > 0) {
      var hp = calm ? 0 : clamp(-hr.top / Math.max(1, hr.height - vh));
      set(stage, '--split', (hp * hp).toFixed(4)); set(people, '--ps', (1 + hp * 0.22).toFixed(4));
      letters.forEach(function (l, i) {
        // letters widen near the pointer; without one, a slow wave runs through them
        var goal = 74 + Math.sin(now / 1400 + i * 0.8) * 9;
        if (calm) goal = 74;
        else if (mouse.x >= 0) { var r = l.getBoundingClientRect(); goal = 66 + 34 * Math.exp(-Math.pow((mouse.x - r.left - r.width / 2) / (vw * 0.13), 2)); }
        widths[i] += (goal - widths[i]) * 0.09;
        set(l, '--w', widths[i].toFixed(1) + '%');
      });
    }
    nav.classList.toggle('solid', hr.bottom < 60);

    if (!calm) {
      var sr = strips.getBoundingClientRect();
      if (sr.top < vh && sr.bottom > 0) set(strips, '--gap', ((1 - clamp((vh - sr.top) / (vh * 0.85))) * 150).toFixed(1));
      var rr = read.getBoundingClientRect();
      if (rr.top < vh * 1.1 && rr.bottom > -100) {
        var lit = clamp((vh * 0.86 - rr.top) / (rr.height + vh * 0.3)) * words.length;
        words.forEach(function (w, i) { set(w, '--o', clamp(lit - i + 0.4).toFixed(2) < 0.22 ? 0.22 : clamp(lit - i + 0.4).toFixed(2)); });
      }
      tapes.forEach(function (t, i) {
        var third = t.scrollWidth / 3, dir = i ? 1 : -1;
        tapeX[i] += dir * (0.05 * dt + Math.abs(speed) * 0.5);
        if (tapeX[i] < -third) tapeX[i] += third; if (tapeX[i] > 0) tapeX[i] -= third;
        t.style.transform = 'translate3d(' + tapeX[i].toFixed(1) + 'px,0,0)';
      });
      cards.forEach(function (c, i) {
        if (phone || !cards[i + 1]) return set(c, '--s', 1);
        var gap = cards[i + 1].getBoundingClientRect().top - c.getBoundingClientRect().top;
        set(c, '--s', (1 - (1 - clamp(gap / c.offsetHeight)) * 0.06).toFixed(4));
      });
      stretch.forEach(function (h) { var r = h.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) set(h, '--w', (62 + clamp((vh - r.top) / (vh * 0.7)) * 48).toFixed(1) + '%'); });
      var fr = foot.getBoundingClientRect();
      if (fr.top < vh) set(foot, '--fp', clamp((vh - fr.top) / fr.height).toFixed(4));
    }

    // process: scroll position drives the 3D build
    var pr = proc.getBoundingClientRect();
    if (pr.top < vh && pr.bottom > 0) {
      var pp = clamp(-pr.top / Math.max(1, pr.height - vh)), on = pp < 0.34 ? 0 : pp < 0.68 ? 1 : 2;
      window.LAPTOP.progress = pp;
      steps.forEach(function (s, i) { s.classList.toggle('on', i === on); });
      if (window.LAPTOP.render) window.LAPTOP.render(calm ? 0 : now / 1000);
    }

    var id = 'home';
    spy.forEach(function (s) { if (s.getBoundingClientRect().top < vh * 0.45) id = s.id; });
    links.forEach(function (a) { var is = a.getAttribute('href') === '#' + id; a.classList.toggle('active', is); if (is) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- things that wake up when seen ---------- */
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); if (e.target.classList.contains('counts')) count(e.target); seen.unobserve(e.target); } });
  }, { threshold: 0.2 });
  $$('.rise').forEach(function (r, i) { r.style.setProperty('--d', i * 0.1 + 's'); seen.observe(r); });
  var totals = { projects: D.featured.length + D.more.length, languages: D.skills[0].items.length };
  function count(box) {
    $$('[data-count]', box).forEach(function (b) {
      var to = totals[b.getAttribute('data-count')], t0 = performance.now();
      if (calm) { b.textContent = to; return; }
      (function step(now) { var k = clamp((now - t0) / 1300); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  var covers = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); }); }, { threshold: 0.25 });
  $$('.cover').forEach(function (c) { covers.observe(c); });
  if (fine && !calm) $$('.card').forEach(function (c) {
    var svg = $('.cover svg', c);
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); svg.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5) * -26 + 'px'); svg.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5) * -26 + 'px'); });
  });

  /* ---------- API demo ---------- */
  var switches = $('#switches'), spec = $('#spec'), verdict = $('#verdict');
  switches.innerHTML = D.demo.map(function (d, i) { return '<label><span>' + esc(d.label) + '</span><input type="checkbox" role="switch" id="demo-' + i + '"' + (i === 3 ? ' checked' : '') + '></label>'; }).join('');
  function judge() {
    var on = {}, picked = D.demo.filter(function (d, i) { if ($('#demo-' + i).checked) return on[d.line] = true; });
    var level = picked.reduce(function (m, d) { return Math.max(m, d.level); }, 0);
    spec.innerHTML = [
      ['', 'GET /students/{id}'], [on.term && 'mod', '  ?term=' + (on.term ? 'required' : 'optional')], ['', ''], ['', '200 {'], ['', '  id: string'], ['', '  name: string'],
      [on.phone && 'del', '  phone: string'], [on.status && 'mod', '  status: active | left' + (on.status ? ' | paused' : '')]
    ].concat(on.photoUrl ? [['add', '  photoUrl?: string']] : []).concat([['', '}']]).map(function (l) { return '<span class="' + (l[0] || '') + '">' + (esc(l[1]) || '&nbsp;') + '</span>'; }).join('');
    verdict.setAttribute('data-level', level);
    $('strong', verdict).textContent = !picked.length ? 'No changes' : ['Safe to ship', 'Check first', 'This breaks clients'][level];
    $('ul', verdict).innerHTML = picked.map(function (d) { return '<li>' + esc(d.why) + '</li>'; }).join('') || '<li>Flip a switch to change the API.</li>';
    return level;
  }
  judge();
  switches.addEventListener('change', function (e) {
    var level = judge(); verdict.classList.remove('shake');
    if (level === 2 && e.target.checked) { void verdict.offsetWidth; verdict.classList.add('shake'); }
  });

  /* ---------- project filter ---------- */
  $$('.more .filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      $$('.more .filter').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      $$('.row').forEach(function (t) { t.classList.toggle('hidden', f !== 'all' && t.getAttribute('data-cat') !== f); });
      if (lenis) lenis.resize();
    });
  });
})();
