/* Skills: a pile of pills with real physics (Matter.js). Drag them with a mouse, tap them on a phone.
   Without physics, or with reduced motion, they stay a normal wrapped list. */
(function () {
  var D = window.PORTFOLIO, pit = document.getElementById('pit'), bar = document.getElementById('skill-groups');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  pit.innerHTML = D.skills.map(function (g, i) { return g.items.map(function (s) { return '<li class="pill" data-g="' + i + '">' + esc(s) + '</li>'; }).join(''); }).join('');
  bar.innerHTML = D.skills.map(function (g, i) { return '<button type="button" class="filter" aria-pressed="false" data-g="' + i + '">' + esc(g.group) + '</button>'; }).join('');
  var pills = Array.prototype.slice.call(pit.children), bodies = [], engine = null;

  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var on = b.getAttribute('aria-pressed') !== 'true', g = b.getAttribute('data-g');
    Array.prototype.forEach.call(bar.children, function (x) { x.setAttribute('aria-pressed', String(on && x === b)); });
    pit.classList.toggle('focus', on);
    pills.forEach(function (p, i) {
      var hit = on && p.getAttribute('data-g') === g; p.classList.toggle('hit', hit);
      if (hit && bodies[i]) kick(bodies[i], 15);
    });
  });

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !window.Matter) return;
  var M = Matter, walls = [], held = null, mouse = { x: 0, y: 0 }, visible = false, last = 0, size = '';
  document.getElementById('skills-hint').textContent = window.matchMedia('(pointer: fine)').matches ? 'Drag them, throw them, or pick a group to find it in the pile.' : 'Tap a skill to toss it, or pick a group to find it in the pile.';

  function kick(b, v) { M.Body.setVelocity(b, { x: (Math.random() - 0.5) * 8, y: -v - Math.random() * 5 }); M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.2); }
  function build() {
    pit.classList.add('live');
    var W = pit.clientWidth, H = pit.clientHeight; size = W + 'x' + H;
    engine = M.Engine.create({ positionIterations: 8 });
    walls = [M.Bodies.rectangle(W / 2, H + 60, W + 400, 120, { isStatic: true }), M.Bodies.rectangle(-60, H / 2 - 1500, 120, H + 4000, { isStatic: true }), M.Bodies.rectangle(W + 60, H / 2 - 1500, 120, H + 4000, { isStatic: true })];
    bodies = pills.map(function (p, i) {
      var w = p.offsetWidth, h = p.offsetHeight;
      var b = M.Bodies.rectangle(w / 2 + Math.random() * Math.max(1, W - w), -60 - i * (W < 700 ? 34 : 22), w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.35, friction: 0.25, frictionAir: 0.012, angle: (Math.random() - 0.5) * 0.8 });
      b.w = w; b.h = h; return b;
    });
    M.Composite.add(engine.world, walls.concat(bodies));
  }
  function step(now) {
    if (!visible) return;
    var dt = Math.min(32, now - last || 16); last = now;
    if (held) M.Body.setVelocity(held, { x: (mouse.x - held.position.x) * 0.22, y: (mouse.y - held.position.y) * 0.22 });
    M.Engine.update(engine, dt / 2); M.Engine.update(engine, dt / 2);
    bodies.forEach(function (b, i) { pills[i].style.transform = 'translate3d(' + (b.position.x - b.w / 2).toFixed(1) + 'px,' + (b.position.y - b.h / 2).toFixed(1) + 'px,0) rotate(' + b.angle.toFixed(3) + 'rad)'; });
    requestAnimationFrame(step);
  }
  function at(e) { var r = pit.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }
  pit.addEventListener('pointerdown', function (e) {
    var p = e.target.closest('.pill'); if (!p || !engine || e.pointerType === 'touch') return;
    at(e); held = bodies[pills.indexOf(p)]; p.classList.add('held'); e.preventDefault();
  });
  window.addEventListener('pointermove', function (e) { if (held) at(e); });
  function drop() { if (held) pills[bodies.indexOf(held)].classList.remove('held'); held = null; }
  window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop);
  pit.addEventListener('click', function (e) { // tap to toss on touch screens
    var p = e.target.closest('.pill'); if (p && engine && !window.matchMedia('(pointer: fine)').matches) kick(bodies[pills.indexOf(p)], 13);
  });

  function start() {
    new IntersectionObserver(function (es) {
      var was = visible; visible = es[0].isIntersecting;
      if (visible && !engine) build();
      if (visible && !was) { last = 0; requestAnimationFrame(step); }
    }, { rootMargin: '-60px' }).observe(pit);
  }
  pit.classList.add('live');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  var timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { if (engine && size !== pit.clientWidth + 'x' + pit.clientHeight && Math.abs(parseInt(size, 10) - pit.clientWidth) > 2) { drop(); build(); } }, 250); });
})();
