/*
  Press a light or type a code, and the receipt prints.
  With server.nim running it asks your API, so lights.json and codes.txt are always up to date.
  Without it (GitHub Pages, or no signal) it uses the copy in car-data.js.
*/
(function () {
  var data = window.CAR, live = false, buttons = [];
  var $ = function (id) { return document.getElementById(id); };
  var box = $('lights'), paper = $('receipt'), tray = $('tray'), input = $('code');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, stacked = matchMedia('(max-width: 860px)');
  var WHEN = { immediately: 'Now', soon: 'Soon', justsoyouknow: 'When you can' };

  function ask(path) {                       // give the server 1.5 seconds, then carry on without it
    var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 1500);
    return fetch(path, { signal: stop.signal }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .finally(function () { clearTimeout(t); });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function row(k, v, cls) { var r = el('p', 'row ' + (cls || '')); r.append(el('span', '', k), el('span', '', v)); return r; }

  function print(kind, name, item) {
    var now = new Date(), u = (item.urgency || '').toLowerCase();
    document.body.dataset.urgency = u;
    paper.textContent = '';
    paper.append(el('h2', '', 'Car trouble'),
      row(now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })),
      el('hr'), row(kind, name));
    if (u) paper.append(row('How urgent', WHEN[u] || item.urgency, 'big ' + u));
    paper.append(el('hr'), el('h3', '', 'What it means'), el('p', '', item.meaning));
    if (item.whatToDo) paper.append(el('h3', '', 'What to do'), el('p', '', item.whatToDo));
    paper.append(el('hr'));
    if (u === 'immediately') paper.append(el('p', 'safe', 'If you feel unsafe, pull over and call for roadside help.'));
    if (item.baddieTip) paper.append(el('p', 'tip', item.baddieTip));
    paper.append(el('p', 'small', 'General guidance, not a mechanic. Check your car’s manual.'));
    feed();
  }
  function feed() {                          // the paper comes out in small pushes, then gets torn off
    if (calm || !paper.animate) return;
    var n = 15, f = [], h = tray.getBoundingClientRect().top + scrollY + paper.offsetHeight + 30;
    for (var i = 0; i <= n; i++) f.push(stacked.matches
      ? { clipPath: 'inset(-20px -40px ' + (100 - 100 * i / n) + '% -40px)', easing: 'cubic-bezier(.3,0,.2,1)' }
      : { transform: 'translateY(' + (-h + h * i / n) + 'px)', easing: 'cubic-bezier(.3,0,.2,1)' });
    tray.getAnimations().concat(paper.getAnimations()).forEach(function (a) { a.cancel(); });
    tray.animate(f, { duration: 1400 });
    paper.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(0)', offset: .86 }, { transform: 'rotate(1.9deg)', offset: .94 }, { transform: 'rotate(1.1deg)' }], { duration: 1650, easing: 'ease-out' });
  }
  function choose(b) { buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
  function show() { if (stacked.matches) tray.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }

  function picture(src, cls, spare) { var i = el('img', cls); i.alt = ''; i.width = i.height = 192; i.onerror = function () { i.onerror = null; i.src = spare; }; i.src = src; return i; }
  function draw() {
    box.textContent = ''; buttons = [];
    data.lights.forEach(function (l) {
      var file = l.iconPath.split('/').pop().replace(/\.\w+$/, ''), b = el('button', (l.urgency || '').toLowerCase());
      b.type = 'button'; b.title = l.name; b.setAttribute('aria-label', l.name); b.setAttribute('aria-pressed', 'false');
      b.append(picture('road/lights/' + file + '-off.webp', 'off', l.iconPath), picture('road/lights/' + file + '-on.webp', 'on', l.iconPath));
      b.addEventListener('click', function () { choose(b); print('Light', l.name, l); show(); });
      box.append(b); buttons.push(b);
    });
  }
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var c = input.value.trim().toUpperCase(); if (!c) return input.focus();
    function done(item) { choose(null); print('Code', c, item || { meaning: 'I don’t know this one yet. Write it down exactly as you see it and show your mechanic.' }); show(); }
    if (!live) return done(data.codes[c]);
    ask('/api/code?c=' + encodeURIComponent(c)).then(function (r) { done(r.found ? r : data.codes[c]); }, function () { done(data.codes[c]); });
  });

  function first() { draw(); var i = data.lights.findIndex(function (l) { return l.id === 'battery'; }); i = Math.max(i, 0); choose(buttons[i]); print('Light', data.lights[i].name, data.lights[i]); }
  if (location.protocol === 'file:') first();
  else ask('/api/lights').then(function (r) { var l = Array.isArray(r) ? r : Object.values(r)[0]; if (Array.isArray(l) && l.length) { data.lights = l; live = true; } }).catch(function () {}).then(first);
})();
