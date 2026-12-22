/* Illustrated covers for the featured projects. Each returns an SVG that uses the
   card's own colours: currentColor for ink, var(--card) for the background. */
window.COVERS = (function () {
  function svg(body, label) { return '<svg viewBox="0 0 600 460" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function rect(x, y, w, h, r, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" ' + (extra || '') + '/>'; }
  function text(x, y, s, extra) { return '<text x="' + x + '" y="' + y + '" ' + (extra || '') + '>' + s + '</text>'; }
  var solid = 'fill="currentColor"', paper = 'fill="var(--card)" stroke="currentColor" stroke-width="3"', faint = 'fill="currentColor" opacity=".16"';

  return {
    contractguard: function () {
      function sheet(x, y, title, rows) {
        return rect(x, y, 230, 320, 14, paper) + text(x + 22, y + 42, title, 'class="t-b"') + rows.map(function (r, i) {
          var ry = y + 66 + i * 40;
          return (r[1] ? rect(x + 12, ry, 206, 32, 6, 'fill="' + r[1] + '"') : '') + text(x + 24, ry + 22, r[0], 'class="t-m"' + (r[1] ? ' fill="#fff"' : ''));
        }).join('');
      }
      return svg(
        sheet(40, 50, 'openapi v1', [['id'], ['name'], ['phone', '#d92d20'], ['status'], ['term?']]) +
        sheet(330, 90, 'openapi v2', [['id'], ['name'], ['status'], ['term', '#d92d20'], ['photoUrl', '#157f4c']]) +
        '<path d="M258 212 C300 212 296 292 342 292" fill="none" stroke="#d92d20" stroke-width="4" class="dash"/>' +
        '<g class="stamp"><g transform="rotate(-11 300 380)">' + rect(180, 346, 250, 70, 10, 'fill="#d92d20"') + text(305, 394, 'BREAKING', 'class="t-xl" fill="#fff" text-anchor="middle"') + '</g></g>',
        'Two API specs side by side with the breaking change stamped');
    },
    codemap: function () {
      var n = [[300, 220, 46, 'core'], [130, 110, 30, 'api'], [470, 100, 34, 'ui'], [110, 330, 28, 'db'], [300, 385, 30, 'auth'], [500, 320, 36, 'cli'], [300, 60, 20, '']];
      var e = [[0, 1], [0, 2], [0, 3], [0, 6], [1, 3], [2, 6]], loop = [[0, 4], [4, 5], [5, 0]];
      function line(p, c) { return '<path d="M' + n[p[0]][0] + ' ' + n[p[0]][1] + ' L' + n[p[1]][0] + ' ' + n[p[1]][1] + '" ' + c + '/>'; }
      return svg(e.map(function (p) { return line(p, 'stroke="currentColor" stroke-width="2.5" opacity=".45"'); }).join('') +
        loop.map(function (p) { return line(p, 'stroke="#ffcf3d" stroke-width="6" class="dash"'); }).join('') +
        n.map(function (c, i) {
          var hot = i === 0 || i === 4 || i === 5;
          return '<g class="bob" style="animation-delay:' + (-i * 0.7) + 's"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + (hot ? '#ffcf3d' : 'var(--card)') + '" stroke="' + (hot ? '#ffcf3d' : 'currentColor') + '" stroke-width="3"/>' +
            text(c[0], c[1] + 6, c[3], 'class="t-m" text-anchor="middle"' + (hot ? ' fill="#14183a"' : '')) + '</g>';
        }).join('') + text(420, 415, 'circular import', 'class="t-b" style="fill:#ffcf3d"'),
        'A map of modules with one circular import highlighted');
    },
    schoolpay: function () {
      var route = 'M50 110 H250 Q290 110 290 150 V190 Q290 230 330 230 H480 Q520 230 520 270 V310 Q520 350 480 350 H70';
      var stops = [[90, 110, 'Admission', -26], [230, 110, 'Fees', -26], [400, 230, 'Attendance', -26], [400, 350, 'Payroll', 44], [130, 350, 'Home by bus', 44]];
      return svg('<path d="' + route + '" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round"/><path d="' + route + '" fill="none" stroke="var(--card)" stroke-width="3" stroke-dasharray="14 12"/>' +
        stops.map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="15" ' + paper + '/>' + text(s[0], s[1] + s[3], s[2], 'class="t-b" text-anchor="middle"'); }).join('') +
        '<g class="bus" style="offset-path:path(\'' + route + '\')">' + rect(-44, -26, 88, 46, 10, 'fill="#e4432a"') + rect(-34, -17, 18, 16, 3, 'fill="#fff"') + rect(-11, -17, 18, 16, 3, 'fill="#fff"') + rect(12, -17, 24, 16, 3, 'fill="#fff"') + '<circle cx="-24" cy="21" r="9" ' + solid + '/><circle cx="24" cy="21" r="9" ' + solid + '/></g>',
        'A school bus driving a route from admission to home');
    },
    agently: function () {
      function card(x, y, w, title, sub, d) { return '<g class="bob" style="animation-delay:' + d + 's">' + rect(x, y, w, 74, 14, paper) + text(x + 20, y + 32, title, 'class="t-b"') + text(x + 20, y + 56, sub, 'class="t-m"') + '</g>'; }
      return svg('<g fill="none" stroke="currentColor" stroke-width="3" class="dash"><path d="M200 107 C260 107 240 200 275 210"/><path d="M400 92 C350 100 350 160 330 185"/><path d="M190 337 C250 337 240 270 275 255"/></g>' +
        '<circle cx="310" cy="230" r="66" ' + solid + '/><g fill="var(--card)" class="blink"><circle cx="288" cy="222" r="9"/><circle cx="332" cy="222" r="9"/></g><path d="M286 250 Q310 270 334 250" fill="none" stroke="var(--card)" stroke-width="6" stroke-linecap="round"/>' +
        card(30, 70, 178, 'Instructions', 'be brief, be kind', 0) + card(396, 52, 172, 'Knowledge', '3 files added', -1.4) + card(24, 300, 170, 'Version 4', 'roll back to 3', -2.6) +
        '<g class="pop">' + '<path d="M390 270 H550 Q566 270 566 286 V340 Q566 356 550 356 H420 L392 382 V356 Q374 356 374 340 V286 Q374 270 390 270Z" ' + solid + '/>' + text(396, 308, 'On it. Here is', 'class="t-m" style="fill:var(--card)"') + text(396, 332, 'your summary.', 'class="t-m" style="fill:var(--card)"') + '</g>',
        'An AI agent connected to instructions, knowledge and versions');
    },
    urbanpulse: function () {
      var blocks = '', pins = [[150, 150], [180, 178], [140, 190], [170, 130], [430, 300], [455, 325], [415, 330], [330, 110], [520, 130], [250, 380]];
      for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) if ((r * 7 + c * 3) % 11 !== 4) blocks += rect(20 + c * 96, 20 + r * 88, 78 + (c * r % 2 ? 0 : 6), 70, 8, faint);
      return svg('<g transform="rotate(-6 300 230)">' + blocks + '<path d="M-20 250 C160 210 260 300 640 200" stroke="#7fd4ff" stroke-width="20" fill="none"/></g>' +
        [[160, 163, 70], [433, 318, 62]].map(function (h, i) { return '<circle class="pulse" style="animation-delay:' + i * -1.2 + 's" cx="' + h[0] + '" cy="' + h[1] + '" r="' + h[2] + '" fill="#ffcf3d" opacity=".5"/><circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + h[2] + '" fill="none" stroke="#ffcf3d" stroke-width="3"/>'; }).join('') +
        pins.map(function (p, i) { return '<path d="M' + p[0] + ' ' + (p[1] + 14) + ' c-16 -18 -13 -32 0 -32 s16 14 0 32z" fill="' + (i < 7 ? '#ff5a36' : '#f3f4e6') + '" stroke="#08342b" stroke-width="2"/>'; }).join('') +
        rect(214, 194, 150, 38, 19, 'fill="#ffcf3d"') + text(289, 219, 'Potholes, 4', 'class="t-b" style="fill:#17130a" text-anchor="middle"') + rect(350, 390, 180, 38, 19, 'fill="#ffcf3d"') + text(440, 415, 'Broken lights, 3', 'class="t-b" style="fill:#17130a" text-anchor="middle"'),
        'A city map where citizen reports are clustered into hotspots');
    },
    saveany: function () {
      var bars = ''; for (var i = 0; i < 34; i++) { var h = 20 + Math.abs(Math.sin(i * 0.9) * 62 + Math.sin(i * 0.37) * 34); bars += '<rect class="eq" style="animation-delay:' + (-i * 0.13).toFixed(2) + 's" x="' + (52 + i * 14.8) + '" y="' + (236 - h / 2) + '" width="8" height="' + h + '" rx="4" ' + solid + '/>'; }
      return svg(rect(40, 50, 520, 72, 36, paper) + text(72, 94, 'Paste any link', 'class="t-l"') + '<circle cx="522" cy="86" r="26" ' + solid + '/><path d="M522 72 v26 m-11 -11 l11 12 l11 -12" stroke="var(--card)" stroke-width="5" fill="none"/>' + bars +
        ['MP3', '720p', '1080p', '4K', '8K'].map(function (f, i) { var on = i === 2; return rect(40 + i * 106, 334, 94, 58, 12, on ? solid : paper) + text(87 + i * 106, 371, f, 'class="t-l" text-anchor="middle"' + (on ? ' style="fill:var(--card)"' : '')); }).join('') +
        rect(40, 420, 520, 12, 6, faint) + rect(40, 420, 520, 12, 6, solid + ' class="load"'),
        'A link turning into sound and video formats');
    }
  };
})();
