/* Blueprint to Reality: the 3D layer.
   Each project model starts as a wireframe drawing, its parts fly in as you scroll,
   then a scanner line "prints" the solid model from the bottom up. */
(function () {
  if (!window.THREE) return;
  var T = THREE;
  var IVORY = '#e8edf4', EMBER = '#ff6a2b', STEEL = '#8fa3bf';

  // Shared state written by main.js
  var state = window.BLUEPRINT = { sections: {}, mouse: { x: 0, y: 0 }, start: performance.now() };

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { a = a || 0; b = b === undefined ? 1 : b; return Math.min(b, Math.max(a, v)); }
  function smooth(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function damp(a, b, l, dt) { return T.MathUtils.damp(a, b, l, dt); }

  function box(w, h, d) { return new T.BoxGeometry(w, h, d); }
  function cyl(rt, rb, h, s) { return new T.CylinderGeometry(rt, rb, h, s || 12); }
  function ico(r) { return new T.IcosahedronGeometry(r, 1); }
  function rbox(w, h, d, r) { // rounded box from an extruded rounded rectangle
    var b = Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01), x = -w / 2 + b, y = -h / 2 + b, W = w - 2 * b, H = h - 2 * b, s = new T.Shape();
    s.moveTo(x, y); s.lineTo(x + W, y); s.lineTo(x + W, y + H); s.lineTo(x, y + H); s.lineTo(x, y);
    var g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3 });
    g.translate(0, 0, -(d - 2 * b) / 2); return g;
  }
  function P(g, p, c, r) { return { g: g, p: p, c: c || IVORY, r: r || [0, 0, 0] }; }
  function between(a, b) {
    var va = new T.Vector3().fromArray(a), vb = new T.Vector3().fromArray(b);
    var q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
    var e = new T.Euler().setFromQuaternion(q);
    return P(cyl(0.035, 0.035, va.distanceTo(vb), 6), va.clone().add(vb).multiplyScalar(0.5).toArray(), STEEL, [e.x, e.y, e.z]);
  }

  /* ---------- procedural models ---------- */
  var MODELS = {
    hero: function () {
      var parts = [
        P(ico(0.55), [0, 0, 0], EMBER),
        P(new T.TorusGeometry(1.05, 0.045, 6, 48), [0, 0, 0], IVORY, [Math.PI / 2, 0, 0]),
        P(new T.TorusGeometry(1.3, 0.03, 6, 56), [0, 0, 0], STEEL, [Math.PI / 2.6, 0.4, 0]),
        P(new T.TorusGeometry(0.82, 0.035, 6, 40), [0, 0, 0], IVORY, [0.3, Math.PI / 2, 0])
      ];
      for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2; parts.push(P(rbox(0.2, 0.2, 0.2, 0.03), [Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05], i % 2 ? IVORY : EMBER, [a, a, 0])); }
      return parts;
    },
    contractguard: function () {
      var s = new T.Shape();
      s.moveTo(0, 1.2); s.bezierCurveTo(0.45, 1.0, 0.8, 0.98, 0.95, 0.95); s.bezierCurveTo(0.95, 0.1, 0.7, -0.7, 0, -1.25);
      s.bezierCurveTo(-0.7, -0.7, -0.95, 0.1, -0.95, 0.95); s.bezierCurveTo(-0.8, 0.98, -0.45, 1.0, 0, 1.2);
      var outer = new T.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 10 });
      outer.translate(0, 0, -0.11);
      var inner = outer.clone(); inner.scale(0.78, 0.78, 1); inner.translate(0, 0.03, 0.12);
      return [P(outer, [0, 0, 0]), P(inner, [0, 0, 0.02], STEEL),
        P(rbox(0.22, 0.6, 0.18, 0.05), [-0.2, -0.05, 0.3], EMBER, [0, 0, 0.75]),
        P(rbox(0.22, 1.05, 0.18, 0.05), [0.2, 0.15, 0.3], EMBER, [0, 0, -0.6]),
        P(box(0.5, 0.06, 0.06), [0, 1.35, 0], STEEL), P(box(0.06, 0.06, 0.5), [1.15, 0.2, 0], STEEL), P(box(0.06, 0.06, 0.5), [-1.15, 0.2, 0], STEEL)];
    },
    codemap: function () {
      var n = [[0, 0, 0], [1, 0.6, 0.3], [-1, 0.7, -0.2], [0.6, -0.9, 0.5], [-0.8, -0.8, 0.4], [0.2, 1.2, -0.6], [1.1, -0.2, -0.7], [-1.2, 0, 0.7], [-0.2, -0.3, -1]];
      var e = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [1, 6], [3, 6], [4, 7], [2, 7], [0, 8], [6, 8], [3, 4]];
      var parts = n.map(function (p, i) { return P(ico(i === 0 ? 0.3 : 0.16 + (i % 3) * 0.03), p, i === 0 || i === 6 ? EMBER : IVORY); });
      e.forEach(function (x) { parts.push(between(n[x[0]], n[x[1]])); });
      return parts;
    },
    schoolpay: function () {
      var parts = [P(box(2.4, 0.12, 1.4), [0, -1.0, 0], STEEL), P(box(2.2, 0.1, 1.25), [0, -0.89, 0]), P(box(2.0, 1.0, 1.0), [0, -0.34, -0.05]), P(box(2.2, 0.12, 1.2), [0, 0.22, 0], STEEL)];
      var roof = cyl(0, 1.0, 0.6, 4); roof.rotateY(Math.PI / 4); roof.scale(1.55, 1, 0.85);
      parts.push(P(roof, [0, 0.58, 0], EMBER));
      for (var i = 0; i < 5; i++) parts.push(P(cyl(0.06, 0.06, 1.0, 8), [-0.8 + i * 0.4, -0.34, 0.55]));
      parts.push(P(box(0.35, 0.55, 0.05), [0, -0.57, 0.47], EMBER), P(cyl(0.02, 0.02, 0.6, 6), [0, 1.15, 0], STEEL), P(box(0.3, 0.16, 0.02), [0.16, 1.36, 0], EMBER));
      return parts;
    },
    agently: function () {
      return [P(rbox(1.5, 1.15, 1.2, 0.22), [0, 0.05, 0]), P(rbox(1.2, 0.62, 0.1, 0.04), [0, 0.1, 0.58], '#13284d'),
        P(ico(0.13), [-0.3, 0.12, 0.66], EMBER), P(ico(0.13), [0.3, 0.12, 0.66], EMBER),
        P(cyl(0.18, 0.18, 0.16), [-0.83, 0.05, 0], STEEL, [0, 0, Math.PI / 2]), P(cyl(0.18, 0.18, 0.16), [0.83, 0.05, 0], STEEL, [0, 0, Math.PI / 2]),
        P(cyl(0.03, 0.03, 0.45, 6), [0, 0.85, 0], STEEL), P(ico(0.1), [0, 1.12, 0], EMBER),
        P(cyl(0.35, 0.45, 0.25), [0, -0.66, 0], STEEL), P(rbox(1.1, 0.2, 0.8, 0.06), [0, -0.88, 0])];
    },
    urbanpulse: function () {
      var parts = [P(box(2.4, 0.08, 2.4), [0, -0.95, 0], STEEL)];
      var hs = [0.5, 1.1, 0.7, 0.4, 0.9, 1.5, 0.6, 1.0, 0.35, 0.8, 1.25, 0.55, 0.7, 0.45, 0.95, 0.6];
      for (var x = 0; x < 4; x++) for (var z = 0; z < 4; z++) {
        if (x === 2 && z === 1) continue;
        var h = hs[x * 4 + z];
        parts.push(P(box(0.4, h, 0.4), [-0.84 + x * 0.56, -0.91 + h / 2, -0.84 + z * 0.56], (x + z) % 5 === 0 ? EMBER : IVORY));
      }
      parts.push(P(ico(0.22), [0.28, 0.25, -0.28], EMBER), P(cyl(0.17, 0, 0.42, 8), [0.28, 0, -0.28], EMBER),
        P(new T.TorusGeometry(0.32, 0.02, 4, 32), [0.28, -0.86, -0.28], EMBER, [Math.PI / 2, 0, 0]));
      return parts;
    },
    saveany: function () {
      var tri = new T.Shape(); tri.moveTo(-0.6, 0); tri.lineTo(0.6, 0); tri.lineTo(0, -0.6); tri.lineTo(-0.6, 0);
      var head = new T.ExtrudeGeometry(tri, { depth: 0.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1 });
      head.translate(0, 0, -0.15);
      return [P(rbox(0.4, 1.0, 0.3, 0.05), [0, 0.55, 0], EMBER), P(head, [0, 0.08, 0], EMBER),
        P(rbox(2.0, 0.18, 0.6, 0.05), [0, -0.95, 0]), P(rbox(0.18, 0.6, 0.6, 0.05), [-0.91, -0.7, 0]), P(rbox(0.18, 0.6, 0.6, 0.05), [0.91, -0.7, 0]),
        P(box(0.9, 0.04, 0.04), [0, 1.3, 0], STEEL), P(box(0.5, 0.04, 0.04), [0, 1.42, 0], STEEL)];
    }
  };

  /* ---------- "build" material: solid only below a moving cut line, glowing seam at the cut ---------- */
  function buildMaterial(color, uniforms) {
    var m = new T.MeshStandardMaterial({ color: color, metalness: 0.25, roughness: 0.38, side: T.DoubleSide, transparent: true });
    m.onBeforeCompile = function (s) {
      s.uniforms.uCut = uniforms.uCut; s.uniforms.uFade = uniforms.uFade;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;\nuniform float uFade;\nvarying vec3 vWPos;')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vWPos.y > uCut) discard;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat seam = 1.0 - smoothstep(0.0, 0.14, uCut - vWPos.y);\ntotalEmissiveRadiance += vec3(0.35, 0.85, 1.0) * seam * 2.6;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= uFade;');
    };
    return m;
  }

  /* ---------- holographic plinth under each model ---------- */
  function circle(r, n) { var pts = []; for (var i = 0; i <= n; i++) { var a = i / n * Math.PI * 2; pts.push(new T.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); } return new T.BufferGeometry().setFromPoints(pts); }
  function makePlinth() {
    var g = new T.Group(); g.position.y = -1.6;
    var mats = [0, 1, 2].map(function () { return new T.LineBasicMaterial({ color: '#8fe0ff', transparent: true, depthWrite: false }); });
    var ticks = [];
    for (var i = 0; i < 72; i++) { var a = i / 72 * Math.PI * 2, l = i % 6 ? 0.06 : 0.16; ticks.push(new T.Vector3(Math.cos(a) * 1.7, 0, Math.sin(a) * 1.7), new T.Vector3(Math.cos(a) * (1.7 + l), 0, Math.sin(a) * (1.7 + l))); }
    var r1 = new T.Group(); r1.add(new T.LineLoop(circle(1.7, 96), mats[0]), new T.LineSegments(new T.BufferGeometry().setFromPoints(ticks), mats[0]));
    var sq = [[-1.9, -1.9], [1.9, -1.9], [1.9, 1.9], [-1.9, 1.9], [-1.9, -1.9]].map(function (p) { return new T.Vector3(p[0], 0, p[1]); });
    var r2 = new T.Group(); r2.add(new T.LineLoop(circle(1.35, 64), mats[1]), new T.Line(new T.BufferGeometry().setFromPoints(sq), mats[2]));
    var beamMat = new T.MeshBasicMaterial({ color: '#8fe0ff', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending });
    var beam = new T.Mesh(new T.RingGeometry(1.5, 1.62, 64), beamMat); beam.rotation.x = -Math.PI / 2;
    g.add(r1, r2, beam);
    g.update = function (t, a, b) {
      r1.rotation.y = t * 0.15; r2.rotation.y = -t * 0.1;
      mats[0].opacity = 0.55 * a; mats[1].opacity = 0.3 * a; mats[2].opacity = 0.18 * a;
      beam.position.y = T.MathUtils.lerp(-1.9, 1.9, b) + 1.6; beamMat.opacity = 0.55 * Math.sin(Math.PI * b);
    };
    return g;
  }

  /* ---------- assemble a model ---------- */
  function makeModel(id) {
    var uniforms = { uCut: { value: -5 }, uFade: { value: 1 } };
    var lineMat = new T.LineBasicMaterial({ color: '#8fe0ff', transparent: true, opacity: 0.8, depthWrite: false });
    var root = new T.Group(), spin = new T.Group(), plinth = makePlinth();
    root.add(plinth, spin); root.visible = false;
    var parts = MODELS[id]().map(function (p, i) {
      var g = new T.Group();
      g.add(new T.Mesh(p.g, buildMaterial(p.c, uniforms)), new T.LineSegments(new T.EdgesGeometry(p.g, 22), lineMat));
      spin.add(g);
      var ex = new T.Vector3().fromArray(p.p);
      if (ex.lengthSq() < 0.01) ex.set(Math.sin(i * 2.3), Math.cos(i * 1.7), Math.sin(i * 0.9));
      ex.normalize().multiplyScalar(2.2 + (i % 4) * 0.5);
      return { g: g, base: p.p, rot: p.r, ex: ex, i: i };
    });

    root.update = function (t, dt, w, vw, vh) {
      var assemble, visible;
      if (id === 'hero') {
        var intro = easeOut(clamp(((performance.now() - state.start) / 1000 - 0.4) / 3.6));
        assemble = intro * (1 - smooth(0.5, 0.95, state.sections.hero === undefined ? 0.5 : state.sections.hero));
        visible = assemble > 0.001 || intro < 1;
      } else {
        var p = state.sections[id] || 0;
        assemble = smooth(0.12, 0.45, p) * (1 - smooth(0.78, 0.97, p));
        visible = p > 0.02 && p < 0.99;
      }
      root.visible = visible;
      if (!visible) return;
      var fly = easeOut(clamp(assemble / 0.6)), build = smooth(0.4, 1.0, assemble), k = 1 - fly;
      parts.forEach(function (r) {
        var wob = Math.sin(t * 1.3 + r.i) * 0.03 * k;
        r.g.position.set(r.base[0] + r.ex.x * k, r.base[1] + r.ex.y * k + wob, r.base[2] + r.ex.z * k);
        r.g.rotation.set(r.rot[0] + k * (r.i % 3), r.rot[1] + k * 1.4, r.rot[2] + k * ((r.i % 2) - 0.5));
      });
      var wide = w > 860;
      var s = wide ? Math.min(0.95, vw / 8) : Math.min(0.8, vw / 3.8);
      root.scale.setScalar(s);
      root.position.x = damp(root.position.x, wide ? vw * 0.25 : 0, 4, dt);
      root.position.y = damp(root.position.y, (wide ? -0.1 : vh * 0.28) + Math.sin(t * 0.8) * 0.06, 4, dt);
      uniforms.uCut.value = T.MathUtils.lerp(-1.9, 1.9, build) * s + root.position.y;
      uniforms.uFade.value = clamp(assemble * 3);
      lineMat.opacity = 0.15 + 0.75 * (1 - build) * clamp(assemble * 4);
      plinth.update(t, assemble, build);
      var yaw = id === 'hero' ? t * 0.3 : Math.sin(t * 0.35) * 0.55 - 0.25;
      spin.rotation.y = damp(spin.rotation.y, yaw + state.mouse.x * 0.5, 3, dt);
      spin.rotation.x = damp(spin.rotation.x, 0.15 - state.mouse.y * 0.3, 3, dt);
    };
    return root;
  }

  /* ---------- scene setup ---------- */
  var canvas = document.getElementById('scene');
  var renderer;
  try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); }
  catch (e) { canvas.style.display = 'none'; return; } // no WebGL: the page still works without 3D
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.physicallyCorrectLights = true;
  if (T.ColorManagement) T.ColorManagement.legacyMode = false;

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(40, 1, 0.1, 100); camera.position.set(0, 0, 6);
  scene.add(new T.AmbientLight('#bcd4ff', 0.55));
  var d1 = new T.DirectionalLight('#ffffff', 2.2); d1.position.set(3, 4, 5); scene.add(d1);
  var d2 = new T.DirectionalLight('#ff9a6b', 0.8); d2.position.set(-4, -2, -3); scene.add(d2);
  var pl = new T.PointLight('#4fb8ff', 6, 0, 2); pl.position.set(0, -3, 3); scene.add(pl);

  // drifting blueprint dust
  var n = 500, arr = new Float32Array(n * 3);
  for (var i = 0; i < n; i++) { arr[i * 3] = (Math.random() - 0.5) * 22; arr[i * 3 + 1] = (Math.random() - 0.5) * 14; arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; }
  var dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(arr, 3));
  var dust = new T.Points(dg, new T.PointsMaterial({ size: 0.025, color: '#7fc8ff', transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(dust);

  var models = Object.keys(MODELS).map(function (id) { var m = makeModel(id); scene.add(m); return m; });

  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  var clock = new T.Clock();
  function frame() {
    var dt = Math.min(clock.getDelta(), 0.1), t = clock.elapsedTime;
    var vh = 2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * camera.position.z, vw = vh * camera.aspect;
    dust.rotation.y = t * 0.01; dust.position.y = window.scrollY / window.innerHeight * 0.6;
    models.forEach(function (m) { m.update(t, dt, window.innerWidth, vw, vh); });
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();
})();
