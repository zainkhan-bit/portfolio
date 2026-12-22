/* The drawn half of the About portrait: the photo ends at the chest, and these sketch lines
   carry the suit on down. Coordinates match the photo's pixels (1240 wide), so the lines join up.
   Each path draws itself as the section scrolls in (see --draw in js/main.js). */
(function () {
  var shapes = [
    // [fill, path]; later shapes sit on top of earlier ones
    ['trouser', 'M118 2280 C120 2450 128 2620 140 2900 H545 L572 2640 L608 2900 H1000 C1022 2620 1032 2450 1032 2280Z'],
    ['shirt', 'M330 940 L455 1740 L360 2215 H665 L520 1740 L640 940Z'],
    ['none', 'M352 2170 H668 M356 2240 H674'], // belt
    ['none', 'M470 2172 H550 V2238 H470Z M496 2186 H526 V2224 H496Z'], // buckle
    ['none', 'M512 2242 C516 2400 530 2520 572 2640'], // fly
    ['none', 'M330 2420 C322 2580 326 2740 334 2900 M806 2420 C814 2580 812 2740 802 2900'], // creases
    // jacket, one front at a time
    ['suit', 'M96 940 C112 1300 160 1500 172 1720 C168 1940 110 2130 84 2330 C190 2382 290 2388 372 2352 C416 2150 470 1960 484 1752 C430 1480 360 1240 336 940Z'],
    ['suit', 'M1078 940 C1062 1300 986 1500 968 1720 C978 1940 1036 2130 1060 2330 C950 2386 840 2392 744 2352 C690 2150 540 1960 500 1752 C540 1480 604 1240 636 940Z'],
    ['suit', 'M226 940 C222 1250 330 1560 484 1752 C430 1480 360 1240 336 940Z'], // lapels
    ['suit', 'M800 940 C770 1290 650 1560 500 1752 C540 1480 604 1240 636 940Z'],
    ['none', 'M826 1330 L968 1296 L974 1336 L832 1370Z'], // breast pocket
    ['none', 'M204 2030 L372 2056 L366 2122 L196 2094Z M786 2056 L950 2030 L960 2094 L794 2122Z'], // flaps
    ['none', 'M262 1500 C270 1700 252 1860 236 2010 M892 1500 C880 1700 898 1860 914 2010'], // darts
    ['none', 'M172 1720 C240 1752 330 1770 440 1752 M968 1720 C880 1756 760 1776 560 1756 M200 1790 C270 1806 330 1810 400 1800 M940 1790 C860 1812 780 1814 690 1804'], // folds at the button
    // arms, with the hands in the trouser pockets
    ['hand', 'M66 2196 C52 2262 74 2330 128 2392 L236 2352 C250 2296 238 2230 214 2176Z M1080 2196 C1096 2262 1074 2330 1020 2392 L912 2352 C898 2296 910 2230 934 2176Z'],
    ['cuff', 'M38 2150 L212 2098 L228 2168 L58 2222Z M1108 2150 L936 2098 L920 2168 L1090 2222Z'],
    ['suit', 'M41 940 C-9 1220 -112 1480 -128 1700 C-112 1880 -30 2030 34 2166 L218 2110 C190 1960 118 1830 84 1690 C104 1480 112 1240 104 940Z'],
    ['suit', 'M1171 940 C1223 1220 1282 1480 1284 1700 C1268 1880 1176 2030 1112 2166 L930 2110 C958 1960 1032 1830 1064 1690 C1054 1480 1062 1240 1072 940Z'],
    ['none', 'M-104 1640 C-60 1668 -10 1680 60 1664 M-116 1740 C-60 1752 0 1748 70 1716 M-70 1840 C-20 1836 40 1812 92 1780 M1262 1640 C1218 1668 1160 1680 1088 1664 M1272 1740 C1210 1752 1150 1748 1080 1716 M1226 1840 C1176 1836 1110 1812 1058 1780'], // elbow folds
    ['none', 'M104 2300 C160 2330 214 2318 262 2280 M1044 2300 C988 2330 934 2318 886 2280'], // pocket openings
    ['none', 'M492 1700 m-17 0 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0 M498 1180 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M494 1400 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M512 2010 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'] // buttons
  ];
  var hatch = ''; // loose pencil shading down one side
  for (var i = 0; i < 15; i++) hatch += 'M' + (900 + i * 4) + ' ' + (1420 + i * 34) + ' l' + (62 - i) + ' -58 ';
  for (i = 0; i < 13; i++) hatch += 'M' + (1120 + i * 2) + ' ' + (1210 + i * 36) + ' l70 -62 ';
  for (i = 0; i < 12; i++) hatch += 'M' + (850 + i * 2) + ' ' + (2520 + i * 34) + ' l110 -92 ';
  document.getElementById('about-photo').insertAdjacentHTML('afterbegin',
    '<svg class="figure" viewBox="-260 0 1760 2750" aria-hidden="true">' +
    shapes.map(function (s) { return '<path pathLength="1" class="f-' + s[0] + '" d="' + s[1] + '"/>'; }).join('') +
    '<path pathLength="1" class="f-hatch" d="' + hatch + '"/></svg>');
})();
