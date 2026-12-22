/* The 3D object in the process section: loose particles gather into a wireframe laptop,
   then a solid one is printed from the ground up. window.LAPTOP.progress goes from 0 to 1. */
(function () {
  var canvas = document.getElementById('laptop');
  var api = window.LAPTOP = { progress: 0, visible: false };
  if (!window.THREE) return;
  var T = THREE, renderer;
  try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return; }
  renderer.localClippingEnabled = true;
  renderer.outputEncoding = T.sRGBEncoding;

  var scene = new T.Scene(), camera = new T.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 1.5, 9.4); camera.lookAt(0, 0.35, 0);
  scene.add(new T.HemisphereLight('#ffffff', '#30303a', 0.75));
  var key = new T.DirectionalLight('#ffffff', 1.1); key.position.set(4, 6, 5); scene.add(key);
  var rim = new T.PointLight('#ff6d4a', 2.2, 16); rim.position.set(-4, 2, -2); scene.add(rim);

  var rig = new T.Group(); scene.add(rig);
  var plane = new T.Plane(new T.Vector3(0, -1, 0), 0);
  var edgeMat = new T.LineBasicMaterial({ color: '#ff6d4a', transparent: true });
  var points = []; // surface positions that the particles fly to

  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function ease(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }

  function add(parent, w, h, d, x, y, z, color, count) {
    var g = new T.BoxGeometry(w, h, d);
    var m = new T.Mesh(g, new T.MeshStandardMaterial({ color: color, metalness: 0.35, roughness: 0.42, clippingPlanes: [plane] }));
    m.position.set(x, y, z); parent.add(m);
    var e = new T.LineSegments(new T.EdgesGeometry(g), edgeMat); e.position.copy(m.position); parent.add(e);
    m.updateWorldMatrix(true, false);
    var pos = new T.EdgesGeometry(g).attributes.position, a = new T.Vector3(), b = new T.Vector3();
    for (var i = 0; i < count; i++) {
      var s = Math.floor(Math.random() * pos.count / 2) * 2;
      a.fromBufferAttribute(pos, s); b.fromBufferAttribute(pos, s + 1);
      points.push(a.clone().lerp(b, Math.random()).applyMatrix4(m.matrixWorld));
    }
    return m;
  }

  add(rig, 3.7, 0.16, 2.4, 0, 0, 0, '#c9ccd4', 420);
  add(rig, 1.15, 0.02, 0.66, 0, 0.09, 0.74, '#a9adb8', 60);
  for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) add(rig, 0.23, 0.05, 0.23, -1.54 + c * 0.28, 0.1, -0.86 + r * 0.29, '#1a1b21', 12);
  var lid = new T.Group(); lid.position.set(0, 0.08, -1.18); lid.rotation.x = -0.24; rig.add(lid);
  add(lid, 3.7, 2.4, 0.09, 0, 1.2, 0, '#c9ccd4', 420);

  // the screen: a tiny drawing of a page
  var sc = document.createElement('canvas'); sc.width = 1024; sc.height = 640;
  var tex = new T.CanvasTexture(sc); tex.encoding = T.sRGBEncoding;
  var photo = new Image();
  function drawScreen() {
    var x = sc.getContext('2d');
    x.fillStyle = '#ff5a36'; x.fillRect(0, 0, 1024, 640);
    x.fillStyle = '#0d0d10'; x.font = '900 210px Archivo, Arial, sans-serif'; x.textBaseline = 'top';
    x.fillText('ZAIN', 48, 90, 560); x.fillText('KHAN', 48, 280, 560);
    x.fillRect(48, 530, 230, 56);
    if (photo.complete && photo.naturalWidth) { var h = 560, w = h * photo.naturalWidth / photo.naturalHeight; x.drawImage(photo, 1040 - w * 0.86, 640 - h, w, h); }
    tex.needsUpdate = true;
  }
  var screen = new T.Mesh(new T.PlaneGeometry(3.46, 2.16), new T.MeshBasicMaterial({ map: tex, clippingPlanes: [plane] }));
  screen.position.set(0, 1.2, 0.052); lid.add(screen);

  var N = points.length, from = new Float32Array(N * 3), pos = new Float32Array(N * 3), lag = new Float32Array(N);
  for (var i = 0; i < N; i++) {
    var th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), rad = 1.4 + Math.random() * 2.2;
    from[i * 3] = Math.sin(ph) * Math.cos(th) * rad * 1.25; from[i * 3 + 1] = Math.cos(ph) * rad * 0.8 + 0.9; from[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * rad;
    lag[i] = Math.random() * 0.16;
  }
  var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  var dotMat = new T.PointsMaterial({ color: '#ffffff', size: 0.04, transparent: true });
  var dots = new T.Points(geo, dotMat); dots.frustumCulled = false; rig.add(dots);

  photo.onload = drawScreen; photo.src = window.LAPTOP_PHOTO || '';
  drawScreen();
  if (document.fonts) document.fonts.load('900 40px Archivo').then(drawScreen);

  var cw = 0, ch = 0;
  api.render = function (time) {
    var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    if (w !== cw || h !== ch) {
      cw = w; ch = h; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.position.z = w / h < 1.15 ? 9.4 * 1.15 / (w / h) : 9.4; camera.updateProjectionMatrix();
    }
    var p = api.progress;
    for (var i = 0; i < N; i++) {
      var k = ease(0.05 + lag[i], 0.3 + lag[i], p), t = points[i], j = i * 3, drift = (1 - k) * 0.12;
      pos[j] = from[j] + (t.x - from[j]) * k + Math.sin(time * 0.6 + i) * drift;
      pos[j + 1] = from[j + 1] + (t.y - from[j + 1]) * k + Math.cos(time * 0.5 + i * 1.7) * drift;
      pos[j + 2] = from[j + 2] + (t.z - from[j + 2]) * k;
    }
    geo.attributes.position.needsUpdate = true;
    dotMat.opacity = 1 - ease(0.55, 0.75, p);
    edgeMat.opacity = ease(0.34, 0.5, p) * (1 - ease(0.8, 0.95, p));
    rig.rotation.y = -0.75 + p * 1.1 + Math.sin(time * 0.4) * 0.05;
    rig.rotation.x = 0.16;
    rig.position.y = -0.7;
    plane.constant = -1.6 + ease(0.62, 0.92, p) * 4.6;
    renderer.render(scene, camera);
  };
})();
