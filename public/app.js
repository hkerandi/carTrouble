// A Baddie's Guide to Car Troubles: the screens.
const app = document.getElementById('app');
let lights = [];
const byId = {};

const LABEL = {
  Immediately: 'Stop safely now',
  Soon: 'Get it checked soon',
  JustSoYouKnow: 'Just so you know',
};

// Make text safe to put inside HTML
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Accept any capitalisation from the JSON, like the Nim version did
const normalise = (u) => {
  const v = String(u || '').toLowerCase();
  return v === 'immediately' ? 'Immediately' : v === 'soon' ? 'Soon' : 'JustSoYouKnow';
};

const icon = (l, cls = '') =>
  l.iconPath ? `<img class="${cls}" src="${esc(l.iconPath)}" alt="" onerror="this.remove()">` : '';

// ---------- screens ----------
function home() {
  app.innerHTML = `
    <h1 class="title"> Baddies don't get car trouble! 💅🏾 </h1>
    <div class="card photo">
      <span> 📸 Add a photo and our AI will interpret it for you</span>
      <small>Coming soon</small>
    </div>
    <button class="card pill" data-go="guide">Check out our guide</button>
    <button class="card pill" data-go="code">Got a code?</button>`;
}

function code() {
  app.innerHTML = `
    <button class="back" data-go="home">Back</button>
    <h2 class="heading">Got a code?</h2>
    <p>Type the check-engine code from your scanner or mechanic, like <b>P0300</b>.</p>
    <form id="codeForm" class="code-form">
      <input id="codeInput" class="code-input" maxlength="5" placeholder="P0300"
             autocomplete="off" autocapitalize="characters" aria-label="Check-engine code">
      <button class="card pill" type="submit">Look it up</button>
    </form>
    <div id="codeResult"></div>
    <p class="fine">No code yet? Most auto parts stores will scan your car for free. Ask at the counter.
      Codes work for cars, SUVs and vans from 1996 on (US), not trucks or buses.</p>`;
  document.getElementById('codeInput').focus();
}

async function lookUp(typed) {
  const box = document.getElementById('codeResult');
  box.innerHTML = '<p class="empty">Looking it up…</p>';
  let r;
  try {
    r = await (await fetch(`/api/code?c=${encodeURIComponent(typed)}`)).json();
  } catch {
    box.innerHTML = '<p class="warn">Couldn\'t reach the server. Is it running?</p>';
    return;
  }
  if (!r.found) {
    box.innerHTML = `<p class="tip">${esc(r.message)}</p>`;
    return;
  }
  const u = normalise(r.urgency);
  box.innerHTML = `
    <div class="code-result">
      <div class="badge ${u}">${LABEL[u]}</div>
      <h2 class="heading">${esc(r.code)}</h2>
      <h3>What it means</h3><p>${esc(r.meaning)}</p>
      <h3>What to do</h3><p>${esc(r.whatToDo)}</p>
    </div>`;
}

function guide() {
  app.innerHTML = `
    <button class="back" data-go="home">Back</button>
    <h2 class="heading">The guide</h2>
    <div class="grid">
      ${lights.map((l) => `
        <button class="tile ${l.urgency}" data-go="result" data-id="${esc(l.id)}">
          ${icon(l)}<span>${esc(l.name)}</span>
        </button>`).join('')}
    </div>`;
}

function result(id) {
  const l = byId[id];
  if (!l) return show('guide');
  app.innerHTML = `
    <button class="back" data-go="guide">Back</button>
    <div class="badge ${l.urgency}">${LABEL[l.urgency]}</div>
    <div class="result-head"><h2 class="heading">${esc(l.name)}</h2>${icon(l)}</div>
    <h3>What it means</h3><p>${esc(l.meaning)}</p>
    <h3>What to do</h3><p>${esc(l.whatToDo)}</p>
    ${l.baddieTip ? `<p class="tip">${esc(l.baddieTip)}</p>` : ''}
    ${l.urgency === 'Immediately' ? '<p class="warn">If you feel unsafe, pull over and call for roadside help.</p>' : ''}
    <p class="fine">Check your car's manual: some lights work differently in some cars.</p>`;
}


// ---------- navigation ----------
function show(screen, id) {
  app.classList.remove('enter');
  void app.offsetWidth;                       // restart the fade-in
  app.classList.add('enter');
  if (screen === 'result') result(id);
  else ({ home, guide, code })[screen]();
  window.scrollTo(0, 0);
}

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-go]');
  if (!el) return;
  if (el.dataset.go === 'save') save(el);
  else show(el.dataset.go, el.dataset.id);
});

app.addEventListener('submit', (e) => {
  if (e.target.id !== 'codeForm') return;
  e.preventDefault();                           // stay on the page instead of reloading
  const typed = document.getElementById('codeInput').value.trim();
  if (typed) lookUp(typed);
});

// ---------- start ----------
(async function start() {
  try {
    lights = await (await fetch('/api/lights')).json();
  } catch {
    app.innerHTML = '<p class="empty">Couldn\'t load the lights. Is the Nim server running?</p>';
    return;
  }
  lights.forEach((l) => { l.urgency = normalise(l.urgency); byId[l.id] = l; });
  show('home');
})();