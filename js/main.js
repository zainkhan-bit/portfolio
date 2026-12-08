/* Page behaviour: renders content from data.js and wires up all interactions. */
(function () {
  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n, l) { n = String(n); while (n.length < l) n = '0' + n; return n; }

  /* ---------- render content ---------- */
  $('#featured').innerHTML = D.featured.map(function (p, i) {
    return '<section class="project" id="' + p.id + '" data-track="' + p.id + '">' +
      '<article class="project-card reveal">' +
        '<div class="fig mono"><span>FIG. ' + pad(i + 1, 2) + '</span><span>' + esc(p.kind) + '</span></div>' +
        '<h3>' + esc(p.name) + '</h3><p class="tagline">' + esc(p.tagline) + '</p>' +
        '<ul>' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="chips">' + p.stack.map(function (s) { return '<span class="chip mono">' + esc(s) + '</span>'; }).join('') + '</div>' +
        '<div class="links">' + p.links.map(function (l) { return '<a class="btn small" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'; }).join('') + '</div>' +
      '</article>' +
      '<div class="callout mono" aria-hidden="true"><i></i>ASSEMBLY ' + pad(i + 1, 2) + ' · REV. 2026</div>' +
    '</section>';
  }).join('');

  $('#more-grid').innerHTML = D.more.map(function (b) {
    return '<a class="tile" data-cat="' + b.cat + '" href="' + esc(b.href) + '" target="_blank" rel="noopener">' +
      '<span class="mono tag">' + esc(b.tag) + '</span><h4>' + esc(b.name) + ' <em>↗</em></h4><p>' + esc(b.desc) + '</p></a>';
  }).join('');

  $('#skill-list').innerHTML = D.skills.map(function (g, i) {
    return '<button class="bom-row" type="button" aria-pressed="false"><span class="mono idx">' + pad(i + 1, 2) + '</span>' +
      '<span class="grp">' + esc(g.group) + '</span><span class="items">' +
      g.items.map(function (s) { return '<span class="chip mono">' + esc(s) + '</span>'; }).join('') + '</span></button>';
  }).join('');

  $('#year').textContent = new Date().getFullYear();

  /* ---------- footer: featured links + live Islamabad clock ---------- */
  $('#foot-projects').insertAdjacentHTML('beforeend', D.featured.map(function (p) { return '<a href="#' + p.id + '">' + esc(p.name) + '</a>'; }).join(''));
  var pkTime = $('#pk-time');
  function tickClock() {
    try { pkTime.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' PKT'; }
    catch (e) { pkTime.textContent = 'UTC+5'; }
  }
  tickClock(); setInterval(tickClock, 1000);

  /* ---------- portrait: blueprint drawing that "prints" into the photo ---------- */
  var portrait = $('#portrait'), pct = $('.pp-pct'), building = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function buildPortrait() {
    if (building) return; building = true;
    var t0 = performance.now(), dur = reduceMotion ? 1 : 2400;
    portrait.classList.add('building');
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), b = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      portrait.style.setProperty('--b', b.toFixed(4));
      pct.textContent = 'BUILD ' + Math.round(b * 100) + '%';
      if (k < 1) requestAnimationFrame(step); else { building = false; portrait.classList.remove('building'); portrait.classList.add('built'); }
    })(t0);
  }
  new IntersectionObserver(function (es, obs) {
    es.forEach(function (e) { if (e.isIntersecting) { setTimeout(buildPortrait, 500); obs.disconnect(); } });
  }, { threshold: 0.45 }).observe(portrait);
  portrait.addEventListener('click', function () { portrait.classList.remove('built'); portrait.style.setProperty('--b', 0); setTimeout(buildPortrait, 250); });
  // 3D tilt that follows the pointer
  portrait.addEventListener('pointermove', function (e) {
    var r = portrait.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    portrait.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    portrait.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
    portrait.style.setProperty('--x', x.toFixed(3)); portrait.style.setProperty('--y', y.toFixed(3));
    portrait.style.setProperty('--mx', (x * 100 + 50).toFixed(1) + '%');
    portrait.style.setProperty('--my', (y * 100 + 50).toFixed(1) + '%');
  });
  portrait.addEventListener('pointerleave', function () { ['--rx', '--ry'].forEach(function (v) { portrait.style.setProperty(v, '0deg'); }); ['--x', '--y'].forEach(function (v) { portrait.style.setProperty(v, 0); }); });

  /* ---------- typed tagline ---------- */
  var typed = $('#typed'), text = D.profile.tagline, ti = 0;
  setTimeout(function tick() { typed.textContent = text.slice(0, ++ti); if (ti < text.length) setTimeout(tick, 32); }, 900);

  /* ---------- mobile menu ---------- */
  var menuBtn = $('.menu-btn'), nav = $('.nav');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('.nav-links a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- scroll: progress bar, 3D section progress, active nav link, back-to-top ---------- */
  var navLinks = $$('.nav-links a');
  var spyTargets = ['home', 'about', 'skills', 'projects', 'contact'].map(function (id) { return document.getElementById(id); });
  var featuredEl = $('#featured'), moreEl = $('.more'), toTop = $('.to-top');
  function onFrame() {
    var vh = window.innerHeight, bp = window.BLUEPRINT;
    if (bp) $$('[data-track]').forEach(function (el) {
      var r = el.getBoundingClientRect();
      bp.sections[el.getAttribute('data-track')] = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh)));
    });
    var max = document.documentElement.scrollHeight - vh;
    document.documentElement.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0);
    // scroll spy: the last section whose top has passed 40% of the screen
    var current = 'home';
    spyTargets.forEach(function (s) { if (s.getBoundingClientRect().top < vh * 0.4) current = s.id; });
    if (featuredEl.getBoundingClientRect().top < vh * 0.4 && moreEl.getBoundingClientRect().bottom > vh * 0.4) current = 'projects';
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
    toTop.classList.toggle('show', window.scrollY > vh);
    requestAnimationFrame(onFrame);
  }
  onFrame();

  /* ---------- mouse: 3D tilt + blueprint crosshair ---------- */
  var cross = $('.crosshair'), crossLabel = $('.crosshair span');
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finePointer) document.body.classList.add('has-crosshair');
  window.addEventListener('pointermove', function (e) {
    if (window.BLUEPRINT) { window.BLUEPRINT.mouse.x = e.clientX / window.innerWidth * 2 - 1; window.BLUEPRINT.mouse.y = e.clientY / window.innerHeight * 2 - 1; }
    if (!finePointer) return;
    cross.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    crossLabel.textContent = 'X ' + pad(Math.round(e.clientX), 4) + '  Y ' + pad(Math.round(e.clientY + window.scrollY), 5);
  });

  /* ---------- reveal on scroll + count-up stats ---------- */
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(function (b) {
        var to = +b.getAttribute('data-count'), t0 = performance.now();
        (function step(now) { var k = Math.min(1, (now - t0) / 1200); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
      });
      revealer.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(function (el) { revealer.observe(el); });

  /* ---------- skills: highlight a group ---------- */
  $$('.bom-row').forEach(function (row) {
    row.addEventListener('click', function () {
      var on = row.getAttribute('aria-pressed') !== 'true';
      $$('.bom-row').forEach(function (r) { r.setAttribute('aria-pressed', 'false'); });
      row.setAttribute('aria-pressed', String(on));
      $('#skill-list').classList.toggle('focus', on);
    });
  });

  /* ---------- project filter ---------- */
  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      $$('.filter').forEach(function (b) { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      $$('#more-grid .tile').forEach(function (t) { t.classList.toggle('hidden', f !== 'all' && t.getAttribute('data-cat') !== f); });
    });
  });

  /* ---------- contact form with validation ---------- */
  var form = $('#contact-form'), status = $('.form-status');
  function check(input) {
    var msg = '', v = input.value.trim();
    if (!v) msg = 'Please fill this in.';
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'That email doesn’t look right.';
    else if (input.minLength > 0 && v.length < input.minLength) msg = 'Please write at least ' + input.minLength + ' characters.';
    input.closest('.field').classList.toggle('invalid', !!msg);
    input.nextElementSibling.textContent = msg;
    return !msg;
  }
  var fields = $$('input:not(.hp), textarea', form);
  fields.forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value) check(i); });
    i.addEventListener('input', function () { if (i.closest('.field').classList.contains('invalid')) check(i); });
  });
  var submitBtn = $('button[type=submit]', form);
  function showError(html) { status.innerHTML = html; status.className = 'form-status error'; }
  function mailLink(name, email, body) {
    return 'mailto:' + D.profile.email + '?subject=' + encodeURIComponent('Portfolio message from ' + name) +
      '&body=' + encodeURIComponent('From: ' + name + ' <' + email + '>\n\n' + body);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements._honey.value) return; // spam bot
    var ok = fields.filter(function (f) { return f.name !== '_honey'; }).map(check).every(Boolean);
    if (!ok) { status.textContent = 'Please fix the highlighted fields.'; status.className = 'form-status error'; return; }
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), body = form.elements.message.value.trim();
    submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
    status.textContent = ''; status.className = 'form-status';
    // Delivered straight to the inbox with no server: Web3Forms when an access key is set, otherwise FormSubmit.
    var data = new FormData(), url;
    if (D.profile.web3formsKey) {
      url = 'https://api.web3forms.com/submit';
      [['access_key', D.profile.web3formsKey], ['name', name], ['email', email], ['message', body], ['subject', 'New portfolio message from ' + name], ['from_name', 'Portfolio contact form'], ['replyto', email]]
        .forEach(function (kv) { data.append(kv[0], kv[1]); });
    } else {
      url = 'https://formsubmit.co/ajax/' + D.profile.email;
      [['name', name], ['email', email], ['message', body], ['_replyto', email], ['_subject', 'New portfolio message from ' + name], ['_template', 'table'], ['_captcha', 'false']]
        .forEach(function (kv) { data.append(kv[0], kv[1]); });
    }
    fetch(url, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (String(res.success) === 'true') {
        status.textContent = 'Thanks, ' + name + '! Your message was sent. I’ll reply to ' + email + ' soon.';
        status.className = 'form-status success';
        form.reset();
      } else if (/activat/i.test(res.message || '')) {
        showError('This form is waiting for a one-time activation by the site owner, so your message was not delivered yet. Please try again later or <a href="' + mailLink(name, email, body) + '">email me directly</a>.');
      } else {
        throw new Error(res.message || 'failed');
      }
    }).catch(function (err) {
      if (window.console) console.error('Contact form error:', err);
      var local = location.protocol === 'file:';
      showError((local ? 'Messages can only be sent from the live website, not from a file opened on your computer. ' : 'The message couldn’t be sent right now (' + esc((err && err.message) || 'network error') + '). ') +
        'You can <a href="' + mailLink(name, email, body) + '">email me directly</a> at ' + esc(D.profile.email) + '.');
    }).then(function () { submitBtn.disabled = false; submitBtn.textContent = 'Send message'; });
  });
})();
