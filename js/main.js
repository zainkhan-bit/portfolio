/* Page behaviour: renders content from data.js and runs the scroll motion. */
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
  $('#steps').innerHTML = D.process.map(function (s, i) {
    return '<li' + (i ? '' : ' class="on"') + '><h2 aria-label="' + esc(s.title) + '">' + s.title.toUpperCase().split('').map(function (c, n) { return '<span aria-hidden="true" style="--i:' + n + '">' + c + '</span>'; }).join('') + '</h2><p>' + esc(s.text) + '</p></li>';
  }).join('');
  // floating scene: glossy balls and project windows; depth sets how far each one moves
  var balls = [['b1', 60], ['b2', -26], ['b3', 34], ['b4', 80], ['b5', -44]];
  var windows = [['w1', 'codemap', 46], ['w2', 'me', -34], ['w3', 'urbanpulse', 26], ['w4', 'schoolpay', -58]];
  var skeleton = '<svg class="wire" viewBox="0 0 320 220" preserveAspectRatio="none"><path pathLength="1" d="M14 16H110V40H14Z"/><path pathLength="1" d="M14 58H180V204H14Z"/><path pathLength="1" d="M14 58L180 204M180 58L14 204"/><path pathLength="1" d="M198 58H306V120H198Z"/><path pathLength="1" d="M198 138H306M198 160H306M198 182H270"/><path pathLength="1" d="M230 28H306"/></svg>';
  $('#floaters').innerHTML = balls.map(function (b) { return '<i class="ball ' + b[0] + '" data-depth="' + b[1] + '"></i>'; }).join('') + windows.map(function (w) {
    var p = D.featured.filter(function (f) { return f.id === w[1]; })[0];
    var screen = p ? window.COVERS[p.id]() : '<b>ZAIN<br>KHAN</b><img src="img/portrait.webp" alt="">';
    return '<div class="float ' + w[0] + '" data-depth="' + w[2] + '"><div class="win' + (p ? '' : ' me') + '" style="--card:' + (p ? p.bg : '#ff5a36') + ';color:' + (p ? p.ink : '#0d0d10') + '"><header><i></i><i></i><i></i><span>' + (p ? esc(p.name) : 'Portfolio') + '</span></header><div class="screen">' + skeleton + '<div class="real">' + screen + '</div></div></div></div>';
  }).join('');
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

  /* ---------- About portrait: one photo cut into four strips that slide together ---------- */
  $('#strips').innerHTML = [0, 1, 2, 3].map(function (i) { return '<i style="--off:' + [1, -0.7, 0.5, -1][i] + ';--x:' + [0, 30, 59, 89][i] + '%"></i>'; }).join('');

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
  var tapes = [$('#tape-a'), $('#tape-b')], tapeX = [0, 0], proc = $('.process'), build = $('#build'), steps = $$('#steps li'), floats = $$('[data-depth]').map(function (el) { return { el: el, d: +el.getAttribute('data-depth') }; }), lean = { x: 0, y: 0 }, cards = $$('.card'), foot = $('.foot-poster'), stretch = $$('.stretch');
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

    // process: scrolling takes the windows from sketch to wireframe to finished
    var pr = proc.getBoundingClientRect();
    if (pr.top < vh && pr.bottom > 0) {
      var pp = clamp(-pr.top / Math.max(1, pr.height - vh)), on = pp < 0.33 ? 0 : pp < 0.66 ? 1 : 2;
      set(build, '--t', pp.toFixed(4));
      set(build, '--wire', clamp((pp - 0.1) / 0.4).toFixed(3));
      set(build, '--real', clamp((pp - 0.66) / 0.18).toFixed(3));
      steps.forEach(function (s, i) { s.classList.toggle('on', i === on); s.classList.toggle('past', i < on); });
      if (!calm) {
        lean.x += ((mouse.x >= 0 ? mouse.x / vw - 0.5 : 0) - lean.x) * 0.06; lean.y += ((mouse.x >= 0 ? mouse.y / vh - 0.5 : 0) - lean.y) * 0.06;
        var travel = (vh - pr.top) / (pr.height + vh) - 0.5;
        floats.forEach(function (f, i) {
          var k = phone ? 0.5 : 1;
          f.el.style.transform = 'translate3d(' + (-lean.x * f.d * k).toFixed(1) + 'px,' + ((-lean.y * f.d - travel * f.d * 4) * k + Math.sin(now / 1500 + i * 1.3) * 8).toFixed(1) + 'px,0)';
        });
      }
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
