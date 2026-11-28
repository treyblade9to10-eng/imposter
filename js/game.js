// IMPOSTER — screens + game flow.
(function () {
  const VER = '1.1.0';
  const KEY = 'imposter_v1';
  const $app = document.getElementById('app');

  // ---------- icons ----------
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><path d="M15 5l-7 7 7 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"><path d="M12 4v16M4 12h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3.5c-4.4 0-8 3.4-8 7.8M20 11.3c0-2.2-.9-4.2-2.3-5.6"/><path d="M7.2 19.5c-1-1.8-1.5-3.9-1.5-6 0-3.4 2.8-6.2 6.3-6.2s6.3 2.8 6.3 6.2v1"/><path d="M10 20.5c-.9-1.9-1.3-4-1.3-6.3 0-1.8 1.5-3.3 3.3-3.3s3.3 1.5 3.3 3.3c0 2.6-.5 5-1.4 7"/><path d="M12 14.3c0 2.5-.4 4.8-1.2 6.7M17.8 17.6c.3-1 .5-2 .5-3.1"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3"/><path d="M7.5 15h9"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 12a8 8 0 108-8H8"/><path d="M10 1L7 4l3 3"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/></svg>',
    cam: '<svg class="cam" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
    sil: '<svg class="sil" viewBox="0 0 100 110" fill="currentColor"><circle cx="50" cy="34" r="22"/><path d="M8 110c0-26 19-44 42-44s42 18 42 44z"/></svg>'
  };

  // ---------- storage ----------
  const DEF = { players: [], picked: ['food', 'animals', 'sports', 'places'], rules: { imp: 1, hint: 'cat', timer: 0, vote: 'secret', len: 5 }, custom: [], scores: {}, recent: [], cases: 0, caught: 0, escaped: 0, photos: {}, shelf: 'all', match: null };
  let S;
  try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); S.rules = Object.assign({}, DEF.rules, S.rules); } catch (e) { S = JSON.parse(JSON.stringify(DEF)); }
  if (!S.photos) S.photos = {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; } };

  // ---------- helpers ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = n => String(n).padStart(2, '0');
  const allCats = () => CATS.concat(S.custom.map(c => Object.assign({ lab: true, tag: 'LAB' }, c)));
  const catById = id => allCats().find(c => c.id === id);
  const maxImp = n => Math.max(1, Math.min(3, Math.floor((n - 1) / 2)));
  const caseNo = () => pad(S.cases + 1).padStart(4, '0');
  const toast = msg => {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };
  // photos (stay on this device only)
  const photo = n => S.photos[n] || null;
  const phImg = n => photo(n) ? '<img class="ph" alt="" src="' + photo(n) + '">' : '';
  const thumb = n => '<span class="thumb">' + (photo(n) ? phImg(n) : I.sil) + '</span>';
  const polaroid = (n, size) => '<span class="polaroid' + (size ? ' ' + size : '') + '"><span class="pic" style="display:block">' + (photo(n) ? phImg(n) : I.sil) + '</span></span>';
  let timerInt = null;
  function stopTimer() { if (timerInt) { clearInterval(timerInt); timerInt = null; } }

  function render(html, cls) {
    stopTimer();
    if (window.__labStopMic) window.__labStopMic();
    $app.innerHTML = '<div class="sheet ' + (cls || '') + '">' + html + '</div>';
    window.scrollTo(0, 0);
    return $app.firstChild;
  }
  function strip(left, right) {
    return '<div class="strip">' + left + '<span>' + (right || '') + '</span></div>';
  }
  function backBtn(label) { return '<button class="back" data-back>' + I.back + (label || 'BACK') + '</button>'; }
  function on(root, sel, ev, fn) { root.querySelectorAll(sel).forEach(el => el.addEventListener(ev, e => fn(e, el))); }

  // ================= HOME =================
  function home() {
    const root = render(
      strip('<span>DEPT. OF SUS / <b>CASE FILE</b></span>', '<button class="iconbtn" data-snd aria-label="Sound">' + (SFX.on ? I.soundOn : I.soundOff) + '</button>') +
      '<span class="stamp corner-stamp">TOP SECRET</span>' +
      '<div class="home-title-wrap">' +
        '<div class="kicker">A party game for 3 to 12 agents</div>' +
        '<h1 class="title riso">Imposter</h1>' +
        '<span class="marker sub">one of you is lying.' +
          '<svg class="scribble" viewBox="0 0 300 14" preserveAspectRatio="none"><path d="M3 9 C 60 2, 120 13, 180 6 S 270 4, 297 8"/></svg></span>' +
      '</div>' +
      '<div class="brief-lines">' +
        '<div>Everyone gets the secret word.</div>' +
        '<div><span class="redact">The imposter</span> doesn\'t.</div>' +
        '<div>Give one-word clues. Find the liar. <span class="redact">Don\'t get caught.</span></div>' +
      '</div>' +
      '<div class="stack">' +
        '<button class="btn" data-go="setup">Open a new case ' + I.arrow + '</button>' +
        '<button class="btn ghost tall" data-go="lab"><span style="display:flex;gap:10px;align-items:center">' + I.flask + 'The Lab</span><span class="sub">Tell the AI what you like. It builds a category.</span></button>' +
        '<button class="btn ghost" data-go="howto">' + I.book + 'How to play</button>' +
      '</div>' +
      '<div class="stats-strip"><div><b>' + S.cases + '</b>cases</div><div><b>' + S.caught + '</b>caught</div><div><b>' + S.escaped + '</b>got away</div><div><b>' + S.custom.length + '</b>lab files</div></div>' +
      '<div class="small center" style="margin-top:14px">v' + VER + '</div>'
    );
    on(root, '[data-go]', 'click', (e, el) => { SFX.tap(); ({ setup, lab: () => lab('home'), howto })[el.dataset.go](); });
    on(root, '[data-snd]', 'click', (e, el) => { const v = SFX.toggle(); el.innerHTML = v ? I.soundOn : I.soundOff; });
  }

  // ================= HOW TO =================
  function howto() {
    const root = render(
      strip(backBtn(), '<span>FIELD MANUAL</span>') +
      '<h2 class="h">How it<br>works</h2>' +
      '<ol class="steps">' +
        '<li><b>Get briefed</b><span>Pass the phone. Each agent holds the envelope to see the secret word. The imposter sees <span class="stamp" style="font-size:10px;padding:1px 5px;transform:rotate(-3deg)">imposter</span> instead.</span></li>' +
        '<li><b>Give clues</b><span>Go around in order. Each person says ONE word about the secret word. Too obvious and the imposter figures it out. Too vague and people think it\'s you.</span></li>' +
        '<li><b>Vote</b><span>Pass the phone again and secretly pick who you think the imposter is. Or decide out loud as a group.</span></li>' +
        '<li><b>Last chance</b><span>If the imposter gets caught, they get one guess at the word. Guess it and they steal the win.</span></li>' +
      '</ol>' +
      '<div class="sec"><span class="n">+</span><span class="t">Imposter hint</span></div>' +
      '<table class="pts-table">' +
        '<tr><td><b>Category</b> &mdash; imposter knows it is "Food"</td><td>Easier</td></tr>' +
        '<tr><td><b>Nothing</b> &mdash; imposter has zero info</td><td>Hard</td></tr>' +
        '<tr><td><b>Decoy</b> &mdash; imposter gets a different word and doesn\'t even know they\'re the imposter</td><td>Sneaky</td></tr>' +
      '</table>' +
      '<div class="sec"><span class="n">+</span><span class="t">Points</span></div>' +
      '<table class="pts-table">' +
        '<tr><td>Crew catches the imposter</td><td>+1 each crew</td></tr>' +
        '<tr><td>Imposter caught but guesses the word</td><td>+2 imposter</td></tr>' +
        '<tr><td>Imposter gets away</td><td>+3 imposter</td></tr>' +
      '</table>' +
      '<div style="margin-top:22px"><button class="btn" data-go>Got it ' + I.arrow + '</button></div>'
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); home(); });
    on(root, '[data-go]', 'click', () => { SFX.tap(); setup(); });
  }

  // ================= SETUP =================
  function setup() {
    const n = S.players.length, mi = maxImp(n);
    if (S.rules.imp > mi) S.rules.imp = mi;
    S.picked = S.picked.filter(id => catById(id));
    const r = S.rules;
    const seg = (key, opts) => '<div class="seg" data-seg="' + key + '">' + opts.map(o => '<button data-v="' + o[0] + '"' + (String(r[key]) === String(o[0]) ? ' class="on"' : '') + (o[2] ? ' disabled' : '') + '>' + o[1] + '</button>').join('') + '</div>';
    const hintTxt = { cat: 'Imposter sees the category name.', none: 'Imposter sees nothing at all. Hard mode.', decoy: 'Imposter gets a similar word and thinks they\'re crew. No last-chance guess.' }[r.hint];
    const cats = allCats();
    if (S.shelf === 'lab' && !S.custom.length) S.shelf = 'all';
    const inShelf = (c, sh) => sh === 'all' || (sh === 'lab' ? c.lab : !c.lab && c.group === sh);
    const shelves = [['all', 'All', cats.length]].concat(CAT_GROUPS.map(g => [g[0], g[1], cats.filter(c => inShelf(c, g[0])).length]));
    if (S.custom.length) shelves.push(['lab', 'Lab', S.custom.length]);
    const pickedIn = sh => cats.filter(c => inShelf(c, sh) && S.picked.includes(c.id)).length;
    shelves.forEach(sh => { const k = pickedIn(sh[0]); if (k && sh[0] !== 'all') sh[2] = k + '/' + sh[2]; });
    const shown = cats.filter(c => inShelf(c, S.shelf));
    const root = render(
      strip(backBtn(), '<span>CASE NO. <b>' + caseNo() + '</b></span>') +
      '<h2 class="h">The<br>briefing</h2>' +
      '<p class="lede">Add your agents, pick the case files, set the rules.</p>' +

      '<div class="sec"><span class="n">01</span><span class="t">Agents</span><span class="r">' + n + ' / 12</span></div>' +
      '<form class="field" data-add><input maxlength="14" placeholder="Agent name" autocomplete="off" enterkeyhint="done" aria-label="Agent name"><button class="add" aria-label="Add">' + I.plus + '</button></form>' +
      '<div class="tags">' + S.players.map((p, i) => '<span class="agent-tag"><button class="phb" data-ph="' + i + '" aria-label="Photo for ' + esc(p) + '">' + (photo(p) ? phImg(p) : I.cam) + '</button><span class="num">' + pad(i + 1) + '</span><span class="nm">' + esc(p) + '</span><button class="x" data-rm="' + i + '" aria-label="Remove ' + esc(p) + '">' + I.x + '</button></span>').join('') + '</div>' +
      (n < 3 ? '<div class="hint">Need at least 3 agents.</div>' : '<div class="hint">Tap the camera on a tag to add a mugshot. Photos stay on this phone.</div>') +

      '<div class="sec"><span class="n">02</span><span class="t">Case files</span><span class="r">' + S.picked.length + ' picked &nbsp; <button data-all style="border-bottom:1.5px solid">' + (shown.every(c => S.picked.includes(c.id)) ? 'Clear' : 'Pick all') + '</button></span></div>' +
      '<div class="shelves">' + shelves.map(sh => '<button data-shelf="' + sh[0] + '"' + (S.shelf === sh[0] ? ' class="on"' : '') + '>' + sh[1] + '<i>' + sh[2] + '</i></button>').join('') + '</div>' +
      '<div class="folders">' + shown.map(c => '<button class="folder' + (S.picked.includes(c.id) ? ' on' : '') + (c.lab ? ' lab' : '') + '" data-cat="' + esc(c.id) + '"><div class="body"><span class="code">' + esc(c.tag) + '</span><span class="nm">' + esc(c.name) + '</span><span class="cnt">' + c.words.length + ' words</span></div><span class="stamp ok">IN</span></button>').join('') +
        '<button class="folder mk" data-mk><div class="body"><span class="nm">+ Make one<br>in the Lab</span></div></button>' +
      '</div>' +

      '<div class="sec"><span class="n">03</span><span class="t">Rules</span></div>' +
      '<div class="ruleset">' +
        '<div class="rule-row"><div class="lab">Game length<span>' + (r.len ? 'Most points after ' + r.len + ' cases wins' : 'Play until you stop') + '</span></div>' + seg('len', [[3, '3'], [5, '5'], [10, '10'], [0, 'Endless']]) + '</div>' +
        '<div class="rule-row"><div class="lab">Imposters<span>' + (n < 5 ? '2+ needs 5 agents' : '') + '</span></div>' + seg('imp', [[1, '1'], [2, '2', mi < 2], [3, '3', mi < 3]]) + '</div>' +
        '<div class="rule-row"><div class="lab">Imposter hint</div>' + seg('hint', [['cat', 'Category'], ['none', 'Nothing'], ['decoy', 'Decoy']]) + '<div class="hint">' + hintTxt + '</div></div>' +
        '<div class="rule-row"><div class="lab">Talk timer</div>' + seg('timer', [[0, 'Off'], [60, '1:00'], [120, '2:00'], [180, '3:00']]) + '</div>' +
        '<div class="rule-row"><div class="lab">Voting</div>' + seg('vote', [['secret', 'Secret'], ['group', 'Group']]) + '<div class="hint">' + (r.vote === 'secret' ? 'Pass the phone, everyone votes in private.' : 'Argue it out, then tap who the group picked.') + '</div></div>' +
      '</div>' +
      '<div class="err" data-err></div>' +
      '<button class="btn" data-start>' + (S.match && S.match.n > 0 && !S.match.done ? 'Start a new game' : 'Start the game') + ' ' + I.arrow + '</button>' +
      (S.match && S.match.n > 0 && !S.match.done ? '<div class="center" style="margin-top:14px"><button class="small" data-resume style="border-bottom:1px solid">Keep going: case ' + (S.match.n + 1) + (S.match.len ? ' of ' + S.match.len : '') + ' (scores kept)</button></div>' : '')
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); home(); });
    const inp = root.querySelector('[data-add] input');
    on(root, '[data-add]', 'submit', e => {
      e.preventDefault();
      const v = inp.value.replace(/\s+/g, ' ').trim();
      if (!v) return;
      if (S.players.length >= 12) return toast('12 agents max');
      if (S.players.some(p => p.toLowerCase() === v.toLowerCase())) return toast('Already on the list');
      S.players.push(v); save(); SFX.stamp(); setup();
      document.querySelector('[data-add] input').focus();
    });
    on(root, '[data-rm]', 'click', (e, el) => { const gone = S.players.splice(+el.dataset.rm, 1)[0]; delete S.photos[gone]; save(); SFX.tap(); setup(); });
    on(root, '[data-cat]', 'click', (e, el) => {
      const id = el.dataset.cat, i = S.picked.indexOf(id);
      if (i >= 0) S.picked.splice(i, 1); else S.picked.push(id);
      el.classList.toggle('on'); save(); i >= 0 ? SFX.paper() : SFX.stamp();
    });
    on(root, '[data-all]', 'click', () => {
      const ids = shown.map(c => c.id), allOn = ids.every(id => S.picked.includes(id));
      S.picked = allOn ? S.picked.filter(id => !ids.includes(id)) : S.picked.concat(ids.filter(id => !S.picked.includes(id)));
      save(); SFX.paper(); const y = window.scrollY; setup(); window.scrollTo(0, y);
    });
    on(root, '[data-shelf]', 'click', (e, el) => { S.shelf = el.dataset.shelf; save(); SFX.tap(); const y = window.scrollY; setup(); window.scrollTo(0, y); });
    on(root, '[data-ph]', 'click', (e, el) => { SFX.tap(); photoMenu(S.players[+el.dataset.ph]); });
    on(root, '[data-resume]', 'click', () => { if (!S.picked.length) return toast('Pick at least one case file'); SFX.stamp(); newRound(); });
    on(root, '[data-mk]', 'click', () => { SFX.tap(); lab('setup'); });
    on(root, '[data-seg] button', 'click', (e, el) => {
      const key = el.parentNode.dataset.seg; let v = el.dataset.v;
      if (key === 'imp' || key === 'timer' || key === 'len') v = +v;
      S.rules[key] = v; save(); SFX.tap(); const y = window.scrollY; setup(); window.scrollTo(0, y);
    });
    on(root, '[data-start]', 'click', () => {
      const err = root.querySelector('[data-err]');
      if (S.players.length < 3) { err.textContent = 'Add at least 3 agents.'; SFX.lose(); return; }
      if (!S.picked.length) { err.textContent = 'Pick at least one case file.'; SFX.lose(); return; }
      SFX.stamp();
      S.match = { len: S.rules.len, n: 0, scores: {}, imp: {}, crew: {}, done: false };
      newRound();
    });
  }

  // ================= ROUND =================
  let R = null;
  function newRound() {
    const players = S.players.slice(), cats = S.picked.map(catById).filter(Boolean);
    // pick category, then a word not used recently
    const cat = cats[rnd(cats.length)];
    let pool = cat.words.filter(w => !S.recent.includes(w));
    if (!pool.length) pool = cat.words.slice();
    const word = pool[rnd(pool.length)];
    const others = cat.words.filter(w => w !== word);
    const decoy = others.length ? others[rnd(others.length)] : word;
    S.recent.push(word); if (S.recent.length > 80) S.recent = S.recent.slice(-80);
    const imps = shuffle(players.map((_, i) => i)).slice(0, Math.min(S.rules.imp, maxImp(players.length)));
    let start = rnd(players.length);
    if (imps.includes(start) && S.rules.hint !== 'decoy') start = rnd(players.length); // imposter going first is rough; reroll once
    const order = players.map((_, i) => (start + i) % players.length);
    if (!S.match || S.match.done) S.match = { len: S.rules.len, n: 0, scores: {}, imp: {}, crew: {}, done: false };
    R = { cats, players, cat, word, decoy, imps, order, lap: 1, idx: 0, votes: [], voter: 0, hint: S.rules.hint, timeLeft: S.rules.timer, accused: null };
    save();
    reveal();
  }
  const isImp = i => R.imps.includes(i);

  // ---------- reveal (pass the phone) ----------
  function reveal() {
    const i = R.idx, name = R.players[i], last = i === R.players.length - 1;
    const dots = R.players.map((_, k) => '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>').join('');
    let inner;
    if (isImp(i) && R.hint !== 'decoy') {
      inner = '<span class="kicker">Agent ' + esc(name) + ', you are the</span><span class="stamp big">Imposter</span>' +
        (R.hint === 'cat' ? '<span class="cat">Category: <b>' + esc(R.cat.name) + '</b></span><span class="what">Blend in. Listen to the clues and fake it.</span>'
          : '<span class="what">No hint. Nothing. Listen close and fake it.</span>') +
        (R.imps.length > 1 ? '<span class="what">There are ' + R.imps.length + ' imposters this case.</span>' : '');
    } else {
      const w = isImp(i) ? R.decoy : R.word;
      inner = '<span class="kicker">The secret word is</span><span class="word">' + esc(w) + '</span>' +
        '<span class="cat">Category: <b>' + esc(R.cat.name) + '</b></span><span class="what">Don\'t say it. Don\'t make it obvious.</span>';
    }
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>BRIEFING ' + (i + 1) + ' / ' + R.players.length + '</span>') +
      '<div class="progress-dots">' + dots + '</div>' +
      '<div class="pass-to">' + (photo(name) ? polaroid(name) : '') + '<span class="kicker" style="display:block">Hand the phone to</span><span class="marker">' + esc(name) + '</span></div>' +
      '<div class="envelope" data-env>' +
        '<div class="env-in"></div>' +
        '<div class="env-paper">' + inner + '</div>' +
        '<div class="env-body"><div class="addr">CONFIDENTIAL<br>FOR: ' + esc(name.toUpperCase()) + '<br>CASE ' + caseNo() + '</div><div class="post">SUS</div><div class="lbl">Hold the seal to open</div><div class="lbl2">Let go and it seals back up</div></div>' +
        '<div class="env-flap"></div>' +
        '<div class="env-seal">' + I.print + '</div>' +
      '</div>' +
      '<div class="below-env" data-below><div class="small center" style="width:100%">Only ' + esc(name) + ' looks. Tilt the phone away from everyone.</div></div>'
    );
    const env = root.querySelector('[data-env]'), below = root.querySelector('[data-below]');
    let seenT = null, seen = false, isOpen = false;
    const open = e => {
      if (e) e.preventDefault();
      if (isOpen) return; isOpen = true;
      env.classList.add('open'); SFX.paper();
      if (isImp(i) && R.hint !== 'decoy') setTimeout(() => { if (isOpen) SFX.sting(); }, 180);
      seenT = setTimeout(() => { seen = true; }, 700);
    };
    const close = () => {
      if (!isOpen) return; isOpen = false;
      env.classList.remove('open'); clearTimeout(seenT);
      if (seen && !below.querySelector('.btn')) {
        below.innerHTML = '<button class="btn" data-next>' + (last ? 'Everyone\'s briefed' : 'Got it. Pass it on') + I.arrow + '</button>';
        below.querySelector('[data-next]').addEventListener('click', () => {
          SFX.tap();
          if (last) interro(); else { R.idx++; reveal(); }
        });
      }
    };
    env.addEventListener('pointerdown', open);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => env.addEventListener(t, close));
    env.addEventListener('contextmenu', e => e.preventDefault());
    const kd = e => { if (e.code === 'Space' && !e.repeat) open(e); }, ku = e => { if (e.code === 'Space') close(); };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    R._unkeys = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); };
  }

  // ---------- interrogation (clues) ----------
  function interro() {
    if (R._unkeys) { R._unkeys(); R._unkeys = null; }
    const T = S.rules.timer;
    const order = R.order.map(i => R.players[i]);
    const fmt = s => Math.floor(s / 60) + ':' + pad(s % 60);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span class="lap">Lap ' + R.lap + '</span>') +
      '<h2 class="h">Inter&shy;rogation</h2>' +
      '<p class="lede">Go in this order. Each agent says <b>one word</b> about the secret word. Category: <span class="hl">' + esc(R.cat.name) + '</span></p>' +
      (T ? '<div class="timer" data-timer><span class="t" data-t>' + fmt(R.timeLeft) + '</span><div class="bar"><i data-bar style="width:' + (R.timeLeft / T * 100) + '%"></i></div><button class="tb" data-tt aria-label="Start timer">' + I.play + '</button></div>' : '') +
      '<ol class="order">' + order.map((p, k) => '<li><span class="nm">' + esc(p) + '</span>' + (k === 0 ? '<span class="stamp blue">Starts</span>' : '') + '</li>').join('') + '</ol>' +
      '<div class="row" style="margin-top:22px"><button class="btn ghost" data-lap>' + I.reset + 'Another lap</button></div>' +
      '<div style="margin-top:14px"><button class="btn red" data-vote>Call the vote ' + I.arrow + '</button></div>'
    );
    on(root, '[data-lap]', 'click', () => { SFX.paper(); R.lap++; R.order.push(R.order.shift()); interro(); });
    on(root, '[data-vote]', 'click', () => { SFX.stamp(); R.votes = []; R.voter = 0; S.rules.vote === 'group' ? groupVote() : passVote(); });
    if (T) {
      const tEl = root.querySelector('[data-t]'), bar = root.querySelector('[data-bar]'), tb = root.querySelector('[data-tt]'), box = root.querySelector('[data-timer]');
      const paint = () => { tEl.textContent = fmt(R.timeLeft); bar.style.width = (R.timeLeft / T * 100) + '%'; box.classList.toggle('low', R.timeLeft <= 10); };
      paint();
      tb.addEventListener('click', () => {
        SFX.tap();
        if (timerInt) { stopTimer(); tb.innerHTML = I.play; return; }
        if (R.timeLeft <= 0) R.timeLeft = T;
        paint(); tb.innerHTML = I.pause;
        timerInt = setInterval(() => {
          R.timeLeft--; paint();
          if (R.timeLeft <= 5 && R.timeLeft > 0) SFX.tick();
          if (R.timeLeft <= 0) { stopTimer(); tb.innerHTML = I.reset; SFX.alarm(); tEl.textContent = 'TIME'; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
        }, 1000);
      });
    }
  }

  // ---------- voting ----------
  function lineup(ids, opts) {
    opts = opts || {};
    return '<div class="lineup">' + ids.map(i => {
      const t = opts.tally ? (opts.tally[i] || 0) : 0;
      const pic = photo(R.players[i]);
      return '<button class="mug' + (pic ? ' has-ph' : '') + (i === opts.me ? ' me' : '') + (opts.sel === i ? ' on' : '') + (opts.out && opts.out.includes(i) ? ' out' : '') + '" data-mug="' + i + '">' +
        (pic ? phImg(R.players[i]) : '') + '<span class="ht">6\'<br>5\'<br>4\'</span>' + (pic ? '' : I.sil) +
        (opts.tally ? '<span class="tally">' + (t ? tallyMarks(t) : '') + '</span>' : '') +
        '<span class="plate"><span class="no">NO. ' + pad(i + 1) + '</span><span class="nm">' + esc(R.players[i]) + '</span></span></button>';
    }).join('') + '</div>';
  }
  function tallyMarks(n) { let s = ''; while (n >= 5) { s += '<s>||||</s> '; n -= 5; } return s + '|'.repeat(n); }

  function passVote() {
    const v = R.voter, name = R.players[v];
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VOTE ' + (v + 1) + ' / ' + R.players.length + '</span>') +
      '<div class="pass-to" style="margin-top:40px">' + (photo(name) ? polaroid(name) : '') + '<span class="kicker" style="display:block">Secret vote. Hand the phone to</span><span class="marker">' + esc(name) + '</span></div>' +
      '<p class="lede center" style="margin:16px 0 40px">Nobody else looks.</p>' +
      '<button class="btn" data-me>I\'m ' + esc(name) + I.arrow + '</button>'
    );
    on(root, '[data-me]', 'click', () => { SFX.tap(); pickVote(); });
  }
  function pickVote() {
    const v = R.voter; let sel = null;
    const ids = R.players.map((_, i) => i);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VOTE ' + (v + 1) + ' / ' + R.players.length + '</span>') +
      '<h2 class="h">Who\'s the<br>imposter?</h2>' +
      '<p class="lede"><span class="marker" style="font-size:18px">' + esc(R.players[v]) + '</span>, tap your suspect.</p>' +
      '<div data-l>' + lineup(ids, { me: v }) + '</div>' +
      '<div style="margin-top:20px"><button class="btn red" data-lock disabled>Lock it in</button></div>'
    );
    const lock = root.querySelector('[data-lock]');
    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mug]'); if (!m) return;
      sel = +m.dataset.mug; root.querySelectorAll('.mug').forEach(x => x.classList.toggle('on', +x.dataset.mug === sel));
      lock.disabled = false; SFX.tap();
    });
    lock.addEventListener('click', () => {
      SFX.stamp(); R.votes.push(sel);
      if (R.voter < R.players.length - 1) { R.voter++; passVote(); } else tallyUp();
    });
  }
  function groupVote(tied) {
    let sel = null;
    const ids = tied || R.players.map((_, i) => i);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>' + (tied ? 'TIEBREAK' : 'GROUP VOTE') + '</span>') +
      (tied ? '<h2 class="h">Hung<br>jury</h2><p class="lede">It\'s a tie. Talk it out and pick one of these suspects together.</p>'
        : '<h2 class="h">Who\'s the<br>imposter?</h2><p class="lede">Argue it out. Then tap the one the group picked.</p>') +
      lineup(ids, tied ? { tally: R.tally } : {}) +
      '<div style="margin-top:20px"><button class="btn red" data-lock disabled>Accuse</button></div>'
    );
    const lock = root.querySelector('[data-lock]');
    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mug]'); if (!m) return;
      sel = +m.dataset.mug; root.querySelectorAll('.mug').forEach(x => x.classList.toggle('on', +x.dataset.mug === sel));
      lock.disabled = false; SFX.tap();
    });
    lock.addEventListener('click', () => { SFX.stamp(); R.accused = sel; verdict(); });
  }
  function tallyUp() {
    const t = {}; R.votes.forEach(i => { t[i] = (t[i] || 0) + 1; });
    R.tally = t;
    const max = Math.max.apply(null, Object.values(t));
    const top = Object.keys(t).filter(k => t[k] === max).map(Number);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>THE COUNT</span>') +
      '<h2 class="h">The<br>votes</h2>' +
      '<p class="lede">' + (top.length > 1 ? 'Tie at the top.' : 'Most votes: <span class="marker" style="font-size:18px">' + esc(R.players[top[0]]) + '</span>') + '</p>' +
      lineup(R.players.map((_, i) => i), { tally: t, sel: top.length === 1 ? top[0] : null }) +
      '<div style="margin-top:20px"><button class="btn red" data-go>' + (top.length > 1 ? 'Break the tie' : 'Reveal the truth') + I.arrow + '</button></div>'
    );
    on(root, '[data-go]', 'click', () => { SFX.tap(); if (top.length > 1) groupVote(top); else { R.accused = top[0]; verdict(); } });
  }

  // ---------- verdict ----------
  function verdict() {
    const a = R.accused, caught = isImp(a);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VERDICT</span>') +
      '<div class="verdict"><div class="was">The accused</div>' + (photo(R.players[a]) ? '<div style="margin-top:10px">' + polaroid(R.players[a], 'big') + '</div>' : '') + '<div class="who">' + esc(R.players[a]) + '</div><div class="drum"><span class="dots">. . .</span></div></div>'
    );
    SFX.paper();
    setTimeout(() => {
      if (!root.isConnected) return;
      const impNames = R.imps.map(i => R.players[i]);
      const others = R.imps.filter(i => i !== a).map(i => R.players[i]);
      const pa = photo(R.players[a]);
      let html = '<div class="verdict"><div class="was">The accused</div>' + (pa ? '<div class="photo-wrap" style="margin-top:10px">' + polaroid(R.players[a], 'big') + '<span class="stamp big thud' + (caught ? '' : ' blue') + '">' + (caught ? 'Caught' : 'Wrong guy') + '</span></div>' : '') + '<div class="who">' + esc(R.players[a]) + '</div>';
      if (caught) {
        html += '<div class="was">was the imposter</div>' + (pa ? '' : '<span class="stamp big thud">Caught</span>');
        if (others.length) html += '<p class="line">The other imposter' + (others.length > 1 ? 's were ' : ' was ') + '<b>' + others.map(esc).join(' and ') + '</b>.</p>';
        if (R.hint === 'decoy') {
          html += '<p class="line">They had a decoy word and didn\'t know it.</p>' +
            '<div class="row" style="gap:10px;margin-top:4px"><div class="wordcard"><span class="kicker">Real word</span><span class="w">' + esc(R.word) + '</span></div><div class="wordcard" style="transform:rotate(1.5deg)"><span class="kicker">Decoy</span><span class="w">' + esc(R.decoy) + '</span></div></div>' +
            '</div><div style="margin-top:24px"><button class="btn" data-res="crew">Close the case ' + I.arrow + '</button></div>';
        } else {
          html += '<p class="line"><b>' + esc(R.players[a]) + '</b> gets one last chance. Guess the word and steal the win.</p></div>' +
            '<div style="margin-top:24px"><button class="btn red" data-guess>Last chance ' + I.arrow + '</button></div>';
        }
      } else {
        html += '<div class="was">was innocent</div>' + (pa ? '' : '<span class="stamp big blue thud">Wrong guy</span>') +
          '<p class="line">The imposter' + (impNames.length > 1 ? 's were ' : ' was ') + '<b>' + impNames.map(esc).join(' and ') + '</b>. They got away.</p>' +
          '<div class="wordcard"><span class="kicker">The word was</span><span class="w">' + esc(R.word) + '</span></div>' +
          (R.hint === 'decoy' ? '<p class="line">Their decoy word was <b>' + esc(R.decoy) + '</b>.</p>' : '') +
          '</div><div style="margin-top:24px"><button class="btn" data-res="escape">See the scores ' + I.arrow + '</button></div>';
      }
      root.innerHTML = root.innerHTML.replace(/<div class="verdict">[\s\S]*$/, '') + html;
      SFX.stamp(); setTimeout(() => caught ? SFX.win() : SFX.lose(), 250);
      if (navigator.vibrate) navigator.vibrate(60);
      on(root, '[data-guess]', 'click', () => { SFX.tap(); guess(); });
      on(root, '[data-res]', 'click', (e, el) => { SFX.tap(); results(el.dataset.res); });
    }, 1700);
  }

  function guess() {
    // Category hint: 8 choices from the known category.
    // No hint: pick one of the case files that were in play, then any word in it.
    const blind = R.hint === 'none';
    let cat = blind ? (R.cats.length > 1 ? null : R.cats[0]) : R.cat;
    let done = false;
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>LAST CHANCE</span>') +
      '<h2 class="h">Name the<br>word</h2>' +
      '<p class="lede"><span class="marker" style="font-size:18px">' + esc(R.players[R.accused]) + '</span>, everyone heard the clues. One guess.' + (blind ? '' : ' Category: <span class="hl">' + esc(R.cat.name) + '</span>') + '</p>' +
      '<div data-pick></div><div data-out></div>'
    );
    const pick = root.querySelector('[data-pick]');
    function paint() {
      if (!cat) {
        pick.innerHTML = '<div class="guess-step"><span>Step 1 of 2: which case file?</span></div>' +
          '<div class="guess-cats">' + R.cats.map((c, k) => '<button class="folder' + (c.lab ? ' lab' : '') + '" data-gc="' + k + '"><div class="body"><span class="code">' + esc(c.tag || 'LAB') + '</span><span class="nm">' + esc(c.name) + '</span><span class="cnt">' + c.words.length + ' words</span></div></button>').join('') + '</div>';
        on(pick, '[data-gc]', 'click', (e, el) => { SFX.paper(); cat = R.cats[+el.dataset.gc]; paint(); window.scrollTo(0, 0); });
        return;
      }
      const words = blind ? cat.words.slice().sort((a, b) => a.localeCompare(b)) : shuffle([R.word].concat(shuffle(cat.words.filter(w => w !== R.word)).slice(0, 7)));
      pick.innerHTML = (blind ? '<div class="guess-step"><span>' + (R.cats.length > 1 ? 'Step 2 of 2: ' : '') + esc(cat.name) + '</span>' + (R.cats.length > 1 ? '<button data-backcat>Change file</button>' : '') + '</div>' : '') +
        '<div class="guess-grid' + (blind ? ' all' : '') + '">' + words.map(w => '<button data-w="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div>';
      on(pick, '[data-backcat]', 'click', () => { if (done) return; SFX.tap(); cat = null; paint(); });
      on(pick, '[data-w]', 'click', (e, el) => {
        if (done) return; done = true;
        const ok = el.dataset.w === R.word && cat.id === R.cat.id;
        el.classList.add(ok ? 'right' : 'wrong');
        if (!ok) pick.querySelectorAll('[data-w]').forEach(b => { if (b.dataset.w === R.word && cat.id === R.cat.id) b.classList.add('right'); });
        const bc = pick.querySelector('[data-backcat]'); if (bc) bc.remove();
        ok ? SFX.sting() : SFX.stamp();
        root.querySelector('[data-out]').innerHTML = '<div class="verdict" style="margin-top:6px"><span class="stamp big thud' + (ok ? '' : ' ink') + '">' + (ok ? 'Stolen' : 'Case closed') + '</span>' +
          '<p class="line">' + (ok ? 'The imposter figured it out from your clues. Too obvious.' : 'Wrong. The word was <b>' + esc(R.word) + '</b>' + (blind ? ' from ' + esc(R.cat.name) : '') + '. The crew wins this one.') + '</p></div>' +
          '<div style="margin-top:18px"><button class="btn" data-res>See the scores ' + I.arrow + '</button></div>';
        root.querySelector('[data-res]').addEventListener('click', () => { SFX.tap(); results(ok ? 'steal' : 'crew'); });
        setTimeout(() => root.querySelector('[data-res]').scrollIntoView({ behavior: 'smooth', block: 'end' }), 100);
      });
    }
    paint();
  }

  // ---------- results ----------
  function results(outcome) {
    const M = S.match, gain = {};
    R.players.forEach((p, i) => {
      let g = 0;
      if (outcome === 'crew' && !isImp(i)) g = 1;
      if (outcome === 'steal' && isImp(i)) g = 2;
      if (outcome === 'escape' && isImp(i)) g = 3;
      gain[p] = g;
      M.scores[p] = (M.scores[p] || 0) + g;
      if (isImp(i)) M.imp[p] = (M.imp[p] || 0) + g; else M.crew[p] = (M.crew[p] || 0) + g;
      S.scores[p] = (S.scores[p] || 0) + g;
    });
    M.n++; S.cases++;
    if (outcome === 'escape' || outcome === 'steal') S.escaped++; else S.caught++;
    const over = M.len && M.n >= M.len;
    save();
    const imps = new Set(R.imps.map(i => R.players[i]));
    const ranked = R.players.slice().sort((a, b) => (M.scores[b] || 0) - (M.scores[a] || 0));
    const head = { crew: ['Crew', 'wins'], steal: ['Imposter', 'steals it'], escape: ['Imposter', 'wins'] }[outcome];
    const bar = M.len ? '<div class="match-bar">' + Array.from({ length: M.len }, (_, k) => '<i class="' + (k < M.n - 1 ? 'd' : k === M.n - 1 ? 'c' : '') + '"></i>').join('') + '</div>' : '';
    const root = render(
      strip('<span>CASE <b>' + M.n + (M.len ? ' / ' + M.len : '') + '</b> CLOSED</span>', '<span>' + (over ? 'FINAL CASE' : 'SCORES') + '</span>') + bar +
      '<h2 class="h">' + head[0] + '<br><span style="color:var(--red)">' + head[1] + '</span></h2>' +
      '<p class="lede">The word was <span class="hl"><b>' + esc(R.word) + '</b></span> from ' + esc(R.cat.name) + '.</p>' +
      '<ol class="board">' + ranked.map((p, k) => '<li><span class="rk">' + (k + 1) + '</span>' + thumb(p) + '<span class="nm">' + esc(p) + (imps.has(p) ? '<br><span class="role">IMPOSTER</span>' : '') + '</span><span class="pl">' + (gain[p] ? '+' + gain[p] : '') + '</span><span class="pts">' + (M.scores[p] || 0) + '</span></li>').join('') + '</ol>' +
      '<div class="stack" style="margin-top:22px">' +
        (over ? '<button class="btn red" data-win>' + I.crown + 'Reveal the winner</button>'
          : '<button class="btn" data-next>Next case' + (M.len ? ' (' + (M.n + 1) + ' of ' + M.len + ')' : '') + ' ' + I.arrow + '</button>' +
            (M.len ? '' : '<button class="btn ghost" data-win>' + I.crown + 'End game + crown a winner</button>')) +
        '<div class="row"><button class="btn ghost" data-setup>Change setup</button><button class="btn ghost" data-home>Home</button></div>' +
      '</div>'
    );
    on(root, '[data-next]', 'click', () => { SFX.stamp(); newRound(); });
    on(root, '[data-win]', 'click', () => { SFX.stamp(); M.done = true; save(); winner(); });
    on(root, '[data-setup]', 'click', () => { SFX.tap(); setup(); });
    on(root, '[data-home]', 'click', () => { SFX.tap(); home(); });
  }

  // ---------- winner reveal ----------
  function winner() {
    const M = S.match, players = R ? R.players : Object.keys(M.scores);
    const sc = p => M.scores[p] || 0;
    const ranked = players.slice().sort((a, b) => sc(b) - sc(a));
    const top = sc(ranked[0]), champs = ranked.filter(p => sc(p) === top);
    const root = render(
      strip('<span>FINAL <b>REPORT</b></span>', '<span>' + M.n + ' CASES</span>') +
      '<h2 class="h">And the<br>best agent<br>is...</h2>' +
      '<div class="final-env" data-fe><div class="body"><div class="lbl">Tap to open</div></div><div class="flap"></div><div class="env-seal">' + I.crown + '</div></div>' +
      '<div data-win></div>'
    );
    const fe = root.querySelector('[data-fe]');
    let opened = false;
    fe.addEventListener('click', () => {
      if (opened) return; opened = true;
      fe.classList.add('shake'); SFX.paper();
      setTimeout(() => SFX.paper(), 450);
      setTimeout(() => {
        if (!root.isConnected) return;
        fe.remove(); root.querySelector('h2').innerHTML = (champs.length > 1 ? 'It\'s a<br>tie' : 'Case<br>closed');
        const podium = [ranked[1], ranked[0], ranked[2]].map((p, k) => p === undefined ? '<div></div>' :
          '<div class="spot p' + [2, 1, 3][k] + '">' + thumb(p) + '<div class="nm">' + esc(p) + '</div><div class="pp">' + sc(p) + ' pts</div><div class="blk">' + [2, 1, 3][k] + '</div></div>').join('');
        const best = obj => { let b = null; players.forEach(p => { if ((obj[p] || 0) > 0 && (!b || obj[p] > obj[b])) b = p; }); return b; };
        const sneak = best(M.imp), det = best(M.crew);
        root.querySelector('[data-win]').innerHTML = '<div class="winner">' +
          '<div class="pics">' + champs.map(p => '<span class="photo-wrap">' + polaroid(p, champs.length > 1 ? 'big' : 'huge') + '</span>').join('') + '</div>' +
          '<div class="names">' + champs.map(esc).join(' + ') + '</div>' +
          '<span class="stamp big thud">' + (champs.length > 1 ? 'Co-winners' : 'Winner') + '</span>' +
          '<div class="pts-big" style="margin-top:8px">' + top + ' points</div>' +
          '</div>' +
          '<div class="podium">' + podium + '</div>' +
          '<div class="awards">' +
            '<div class="award"><div class="k">Sneakiest imposter</div><div class="v">' + (sneak ? esc(sneak) : 'Nobody') + '</div><div class="s">' + (sneak ? M.imp[sneak] + ' pts as imposter' : 'every imposter got caught') + '</div></div>' +
            '<div class="award"><div class="k">Top detective</div><div class="v">' + (det ? esc(det) : 'Nobody') + '</div><div class="s">' + (det ? M.crew[det] + ' pts as crew' : 'the imposters ran wild') + '</div></div>' +
          '</div>' +
          '<ol class="board" style="margin-top:16px">' + ranked.map((p, k) => '<li><span class="rk">' + (k + 1) + '</span>' + thumb(p) + '<span class="nm">' + esc(p) + '</span><span class="pts">' + sc(p) + '</span></li>').join('') + '</ol>' +
          '<div class="stack" style="margin-top:22px"><button class="btn" data-again>Play again ' + I.arrow + '</button><div class="row"><button class="btn ghost" data-setup>Change setup</button><button class="btn ghost" data-home>Home</button></div></div>';
        SFX.stamp(); setTimeout(() => SFX.win(), 200); if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
        confetti();
        on(root, '[data-again]', 'click', () => { SFX.stamp(); S.match = { len: S.rules.len, n: 0, scores: {}, imp: {}, crew: {}, done: false }; save(); newRound(); });
        on(root, '[data-setup]', 'click', () => { SFX.tap(); setup(); });
        on(root, '[data-home]', 'click', () => { SFX.tap(); home(); });
      }, 1100);
    });
  }
  function confetti() {
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = ['#d8332a', '#2747d6', '#ffe04a', '#1a1925', '#fffbf2'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.8 + Math.random() * 1.6) + 's'; p.style.animationDelay = (Math.random() * .6) + 's';
      p.style.transform = 'rotate(' + rnd(360) + 'deg)'; p.style.width = (6 + rnd(6)) + 'px';
      c.appendChild(p);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  }

  // ---------- photos: pick + crop into the mugshot card ----------
  function modal(html) {
    const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="box">' + html + '</div>';
    m.addEventListener('click', e => { if (e.target === m) m.remove(); });
    document.body.appendChild(m); return m;
  }
  function photoMenu(name) {
    if (!photo(name)) return pickPhoto(name);
    const m = modal('<h3>' + esc(name) + '</h3><div class="center">' + polaroid(name, 'big') + '</div>' +
      '<div class="stack" style="margin-top:14px"><button class="btn" data-new>' + I.cam + 'New photo</button><div class="row"><button class="btn ghost" data-del>Remove</button><button class="btn ghost" data-x>Cancel</button></div></div>');
    m.querySelector('[data-new]').addEventListener('click', () => { m.remove(); pickPhoto(name); });
    m.querySelector('[data-del]').addEventListener('click', () => { delete S.photos[name]; save(); m.remove(); SFX.paper(); setup(); });
    m.querySelector('[data-x]').addEventListener('click', () => m.remove());
  }
  function pickPhoto(name) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.style.display = 'none'; document.body.appendChild(inp);
    inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; inp.remove(); if (f) cropper(name, f); });
    inp.click();
  }
  function cropper(name, file) {
    const url = URL.createObjectURL(file), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); toast('Couldn\'t open that photo'); };
    img.onload = () => {
      const FW = 240, FH = 320, nw = img.naturalWidth, nh = img.naturalHeight;
      const minS = Math.max(FW / nw, FH / nh);
      let s = minS, x = (FW - nw * s) / 2, y = (FH - nh * s) / 2;
      const m = modal('<h3>Mugshot</h3><div class="small">Drag to move, pinch or slide to zoom. Line the face up in the circle.</div>' +
        '<div class="crop-frame" data-f></div><div class="zoom">ZOOM<input type="range" min="1" max="4" step="0.01" value="1" data-z></div>' +
        '<div class="row"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>Use it</button></div>');
      const f = m.querySelector('[data-f]'), z = m.querySelector('[data-z]');
      img.style.width = nw + 'px'; img.style.height = nh + 'px';
      f.appendChild(img); f.insertAdjacentHTML('beforeend', '<div class="lines"></div><div class="guide"></div>');
      const clamp = () => { x = Math.min(0, Math.max(FW - nw * s, x)); y = Math.min(0, Math.max(FH - nh * s, y)); };
      const draw = () => { clamp(); img.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; };
      const zoomTo = (ns, cx, cy) => { ns = Math.max(minS, Math.min(minS * 4, ns)); x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; z.value = s / minS; draw(); };
      draw();
      const pts = new Map(); let last = null;
      const rel = e => { const r = f.getBoundingClientRect(); return { x: (e.clientX - r.left) * FW / r.width, y: (e.clientY - r.top) * FH / r.height }; };
      f.addEventListener('pointerdown', e => { f.setPointerCapture(e.pointerId); pts.set(e.pointerId, rel(e)); last = null; });
      f.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        const prev = pts.get(e.pointerId), cur = rel(e); pts.set(e.pointerId, cur);
        if (pts.size === 1) { x += cur.x - prev.x; y += cur.y - prev.y; draw(); }
        else if (pts.size === 2) {
          const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (last) zoomTo(s * d / last, (a.x + b.x) / 2, (a.y + b.y) / 2);
          last = d;
        }
      });
      const up = e => { pts.delete(e.pointerId); last = null; };
      f.addEventListener('pointerup', up); f.addEventListener('pointercancel', up);
      f.addEventListener('wheel', e => { e.preventDefault(); const p = rel(e); zoomTo(s * (e.deltaY < 0 ? 1.08 : 0.92), p.x, p.y); }, { passive: false });
      z.addEventListener('input', () => zoomTo(minS * +z.value, FW / 2, FH / 2));
      const close = () => { URL.revokeObjectURL(url); m.remove(); };
      m.querySelector('[data-x]').addEventListener('click', close);
      m.querySelector('[data-ok]').addEventListener('click', () => {
        const c = document.createElement('canvas'), k = 300 / FW; c.width = 300; c.height = 400;
        const g = c.getContext('2d'); g.fillStyle = '#d9d3c4'; g.fillRect(0, 0, 300, 400);
        g.drawImage(img, x * k, y * k, nw * s * k, nh * s * k);
        const prev = S.photos[name];
        S.photos[name] = c.toDataURL('image/jpeg', 0.8);
        if (!save()) { if (prev) S.photos[name] = prev; else delete S.photos[name]; toast('Phone storage is full. Remove a photo first.'); }
        else SFX.stamp();
        close(); setup();
      });
    };
    img.src = url;
  }

  // ================= LAB =================
  const LAB = { history: [], view: [], draft: null, savedId: null, busy: false };
  function lab(from) {
    LAB.from = from || LAB.from || 'home';
    const root = render(
      '<div class="lab-head' + (LAB.view.length ? ' min' : '') + '">' +
        strip(backBtn(), '<span>THE <b>LAB</b></span>') +
        '<h2 class="h" style="font-size:34px">The Lab</h2>' +
        '<p class="lede" style="margin-bottom:6px">Tell the AI what you\'re into. It builds a case file, then you can say "add more" or "make it harder". <b>No personal info</b>: what you type goes to a free AI service.</p>' +
      '</div>' +
      '<div class="chat" data-chat></div>' +
      '<form class="composer" data-form>' +
        '<button type="button" class="cb mic" data-mic aria-label="Talk" style="display:none">' + I.mic + '</button>' +
        '<textarea rows="1" maxlength="400" placeholder="Like: Bucks players" data-in enterkeyhint="send"></textarea>' +
        '<button class="cb send" data-send aria-label="Send">' + I.send + '</button>' +
      '</form>', 'lab'
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); LAB.from === 'setup' ? setup() : home(); });
    const chat = root.querySelector('[data-chat]'), input = root.querySelector('[data-in]'), form = root.querySelector('[data-form]');
    const grow = () => { input.style.height = 'auto'; input.style.height = Math.min(110, input.scrollHeight) + 'px'; };
    input.addEventListener('input', grow);
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); } });
    form.addEventListener('submit', e => { e.preventDefault(); const t = input.value.trim(); if (!t || LAB.busy) return; input.value = ''; grow(); send(t); });

    function paint() {
      let h = '';
      if (!LAB.view.length) {
        h += '<div class="msg ai"><span class="who">THE LAB</span>Yo. What should this case file be about? Teams, shows, games, foods, whatever. Mix stuff too.</div>' +
          '<div class="starters">' + ['Bucks players', 'JJK + Demon Slayer', 'Fast food menu items', 'Fortnite skins', 'Things in a Walmart', 'NFL quarterbacks', 'Candy', 'Marvel villains'].map(s => '<button type="button" data-st="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>';
      }
      LAB.view.forEach(m => { h += m.role === 'user' ? '<div class="msg me">' + esc(m.text) + '</div>' : '<div class="msg ai"><span class="who">THE LAB</span>' + esc(m.text) + '</div>'; });
      if (LAB.busy) h += '<div class="msg ai" data-typing><span class="who">THE LAB</span><span class="typing"><i></i><i></i><i></i></span></div>';
      if (LAB.draft) h += draftHtml();
      h += mineHtml();
      chat.innerHTML = h;
      bindChat();
    }
    function draftHtml() {
      const d = LAB.draft;
      return '<div class="draft" data-draft>' +
        '<input class="nm-in" data-dn value="' + esc(d.name) + '" maxlength="28" aria-label="Case file name">' +
        '<div class="words">' + d.words.map((w, k) => '<button type="button" data-dw="' + k + '"' + (d.fresh && d.fresh.includes(w) ? ' class="new"' : '') + '>' + esc(w) + I.x + '</button>').join('') + '</div>' +
        '<div class="meta"><span>' + d.words.length + ' words. Tap one to cut it.</span></div>' +
        '<div class="field"><input data-aw maxlength="40" placeholder="Add a word" enterkeyhint="done"><button type="button" class="add" data-awb aria-label="Add word">' + I.plus + '</button></div>' +
        '<button type="button" class="btn" data-save' + (d.words.length < 6 ? ' disabled' : '') + '>' + (LAB.savedId ? 'Update case file' : 'Save case file') + '</button>' +
        (d.words.length < 6 ? '<div class="small center" style="margin-top:6px">Needs at least 6 words.</div>' : '') +
        (LAB.savedNote ? '<div class="saved-note">' + esc(LAB.savedNote) + '</div>' : '') +
      '</div>';
    }
    function mineHtml() {
      if (!S.custom.length) return '';
      return '<div class="mine"><div class="sec" style="margin-top:22px"><span class="n">' + pad(S.custom.length) + '</span><span class="t">Your lab files</span></div>' +
        S.custom.map(c => '<div class="item"><span class="nm">' + esc(c.name) + '</span><span class="c">' + c.words.length + '</span><button type="button" data-ed="' + esc(c.id) + '">Edit</button><button type="button" class="del" data-del="' + esc(c.id) + '">Delete</button></div>').join('') +
        (LAB.from === 'setup' ? '<div style="margin-top:14px"><button type="button" class="btn ghost" data-toset>Back to the briefing</button></div>' : '<div style="margin-top:14px"><button type="button" class="btn ghost" data-toset>Play with these</button></div>') +
        '</div>';
    }
    function bindChat() {
      on(chat, '[data-st]', 'click', (e, el) => send(el.dataset.st));
      on(chat, '[data-dw]', 'click', (e, el) => { LAB.draft.words.splice(+el.dataset.dw, 1); LAB.savedNote = ''; SFX.tap(); keepScroll(paint); });
      on(chat, '[data-dn]', 'input', (e, el) => { LAB.draft.name = el.value; });
      const aw = chat.querySelector('[data-aw]');
      const addW = () => {
        const v = aw.value.replace(/\s+/g, ' ').trim(); if (!v) return;
        if (AI.BAD.test(v)) return toast('Keep it game night friendly');
        if (LAB.draft.words.some(w => w.toLowerCase() === v.toLowerCase())) return toast('Already in there');
        LAB.draft.words.push(v); LAB.draft.fresh = [v]; LAB.savedNote = ''; SFX.stamp(); keepScroll(paint);
        const n = chat.querySelector('[data-aw]'); if (n) n.focus();
      };
      if (aw) { aw.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addW(); } }); chat.querySelector('[data-awb]').addEventListener('click', addW); }
      on(chat, '[data-save]', 'click', () => {
        const d = LAB.draft, name = (d.name || '').trim() || 'Lab File';
        if (AI.BAD.test(name)) return toast('Pick a different name');
        if (LAB.savedId) { const c = S.custom.find(x => x.id === LAB.savedId); if (c) { c.name = name; c.words = d.words.slice(); } else LAB.savedId = null; }
        if (!LAB.savedId) {
          const id = 'lab_' + Date.now().toString(36);
          S.custom.push({ id, name, words: d.words.slice() }); LAB.savedId = id;
          if (!S.picked.includes(id)) S.picked.push(id);
        }
        save(); SFX.stamp(); SFX.win();
        LAB.savedNote = 'Saved. It\'s in your case files and picked for the next game.';
        keepScroll(paint);
      });
      on(chat, '[data-del]', 'click', (e, el) => {
        const c = S.custom.find(x => x.id === el.dataset.del); if (!c || !confirm('Delete "' + c.name + '"?')) return;
        S.custom = S.custom.filter(x => x.id !== c.id); S.picked = S.picked.filter(x => x !== c.id);
        if (LAB.savedId === c.id) { LAB.savedId = null; LAB.savedNote = ''; }
        save(); SFX.paper(); keepScroll(paint);
      });
      on(chat, '[data-ed]', 'click', (e, el) => {
        const c = S.custom.find(x => x.id === el.dataset.ed); if (!c) return;
        LAB.draft = { name: c.name, words: c.words.slice() }; LAB.savedId = c.id; LAB.savedNote = '';
        LAB.view.push({ role: 'ai', text: 'Opened "' + c.name + '". Tell me what to change, or edit it right here.' });
        SFX.paper(); paint(); scrollToDraft();
      });
      on(chat, '[data-toset]', 'click', () => { SFX.tap(); setup(); });
    }
    function keepScroll(fn) { const y = chat.scrollTop; fn(); chat.scrollTop = y; }
    function scrollDown() { chat.scrollTop = chat.scrollHeight; }
    function scrollToDraft() { const d = chat.querySelector('[data-draft]'); if (d) chat.scrollTop = d.offsetTop - 120; else scrollDown(); }

    async function send(text) {
      if (LAB.busy) return;
      SFX.paper();
      LAB.view.push({ role: 'user', text }); LAB.history.push({ role: 'user', content: text });
      LAB.busy = true; root.querySelector('.lab-head').classList.add('min'); paint();
      const typing = chat.querySelector('[data-typing]'); if (typing) chat.scrollTop = typing.offsetTop - 60;
      root.querySelector('[data-send]').disabled = true;
      let res;
      for (let tries = 0; ; tries++) {
        const cd = AI.cooldown();
        if (cd > 0) await recharge(cd);
        try { res = await AI.ask(LAB.history, LAB.draft); break; }
        catch (e) {
          if (e && e.message === 'busy' && tries < 2) { localStorage.setItem('imposter_ai_last', String(Date.now() - (46 - (e.wait || 45)) * 1000)); continue; }
          res = { reply: (e && e.message === 'busy') ? 'The Lab is still recharging. Give it a minute and send that again.' : 'Couldn\'t reach the AI. Check your internet and try again.', category: null, failed: true };
          break;
        }
      }
      LAB.busy = false;
      if (!root.isConnected) { if (!res.failed) commit(res); return; }
      root.querySelector('[data-send]').disabled = false;
      commit(res);
      // typewriter the reply, then show the draft
      paint();
      const msgs = chat.querySelectorAll('.msg.ai'), last = msgs[msgs.length - 1];
      if (last && res.reply) typeOut(last, res.reply);
      if (res.category) setTimeout(() => { if (root.isConnected) scrollToDraft(); }, Math.min(1400, res.reply.length * 16 + 200));
      else scrollDown();
    }
    // free AI = 1 reply per ~45s. Show a countdown in the typing bubble, then send on its own.
    function recharge(sec) {
      return new Promise(done => {
        const tick = () => {
          const el = document.querySelector('[data-typing]');
          if (el) el.innerHTML = '<span class="who">THE LAB</span><span class="recharge">Recharging. Sending in ' + sec + 's<span class="typing"><i></i><i></i><i></i></span></span><span class="small" style="display:block">The free AI takes a breather between replies. You can edit the draft while you wait.</span>';
          if (sec <= 0) { if (el) el.innerHTML = '<span class="who">THE LAB</span><span class="typing"><i></i><i></i><i></i></span>'; return done(); }
          sec--; setTimeout(tick, 1000);
        };
        tick();
      });
    }
    function commit(res) {
      if (!res.failed) LAB.history.push({ role: 'assistant', content: JSON.stringify({ reply: res.reply, category: res.category }) });
      else LAB.history.pop();
      LAB.view.push({ role: 'ai', text: res.reply || (res.category ? 'Here you go.' : 'Hmm, try saying that another way.') });
      if (res.category) {
        const before = new Set((LAB.draft ? LAB.draft.words : []).map(w => w.toLowerCase()));
        LAB.draft = { name: res.category.name, words: res.category.words, fresh: LAB.draft ? res.category.words.filter(w => !before.has(w.toLowerCase())) : [] };
        LAB.savedNote = '';
      }
    }
    function typeOut(el, text) {
      const who = '<span class="who">THE LAB</span>';
      let k = 0;
      el.innerHTML = who + '<span class="cursor"></span>';
      const step = () => {
        if (!el.isConnected) return;
        k = Math.min(text.length, k + 2);
        el.innerHTML = who + esc(text.slice(0, k)) + (k < text.length ? '<span class="cursor"></span>' : '');
        if (k % 6 === 0) SFX.type();
        if (k < text.length) setTimeout(step, 16);
      };
      step();
    }

    // voice input where the browser supports it
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const mic = root.querySelector('[data-mic]');
    if (SR) {
      mic.style.display = '';
      let rec = null;
      const stop = () => { if (rec) { try { rec.stop(); } catch (e) {} rec = null; } mic.classList.remove('live'); };
      window.__labStopMic = stop;
      mic.addEventListener('click', () => {
        if (rec) { stop(); return; }
        try {
          rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = false;
          const base = input.value ? input.value.trim() + ' ' : '';
          rec.onresult = ev => { let t = ''; for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript; input.value = base + t; grow(); };
          rec.onerror = ev => { stop(); if (ev.error === 'not-allowed') toast('Mic is blocked. Allow it in your browser settings.'); };
          rec.onend = () => { const had = !!rec; stop(); if (had && input.value.trim()) form.requestSubmit ? form.requestSubmit() : null; };
          rec.start(); mic.classList.add('live'); SFX.tap();
        } catch (e) { stop(); toast('Voice input not working here. Type it instead.'); }
      });
    }
    paint();
    if (LAB.draft) scrollToDraft(); else scrollDown();
  }

  // ---------- boot ----------
  document.addEventListener('pointerdown', () => SFX.unlock(), { once: true });
  // prevent double-tap zoom on iOS
  let lastTouch = 0;
  document.addEventListener('touchend', e => { const n = Date.now(); if (n - lastTouch < 300 && !e.target.closest('input,textarea')) e.preventDefault(); lastTouch = n; }, { passive: false });
  window.__imposter = { get S() { return S; }, get R() { return R; }, home, setup, lab };
  home();
})();
