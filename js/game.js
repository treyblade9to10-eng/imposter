// IMPOSTER — screens + game flow.
(function () {
  const VER = '1.2.1';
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
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M2.5 9a14 14 0 0119 0M5.5 12.5a9.5 9.5 0 0113 0M8.7 16a5 5 0 016.6 0"/><circle cx="12" cy="19.3" r="1.3" fill="currentColor"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5l1.6 2.6 3-.7.7 3 2.6 1.6-1.4 2.8 1.4 2.8-2.6 1.6-.7 3-3-.7L12 21.5l-1.6-2.6-3 .7-.7-3-2.6-1.6L5.5 12 4.1 9.2l2.6-1.6.7-3 3 .7z"/></svg>',
    sil: '<svg class="sil" viewBox="0 0 100 110" fill="currentColor"><circle cx="50" cy="34" r="22"/><path d="M8 110c0-26 19-44 42-44s42 18 42 44z"/></svg>'
  };

  // ---------- storage ----------
  const DEF = { players: [], picked: ['food', 'animals', 'sports', 'places'], rules: { imp: 1, hint: 'cat', timer: 0, vote: 'secret', len: 5, board: 'on', twists: 'some', theme: 'auto' }, custom: [], scores: {}, recent: [], cases: 0, caught: 0, escaped: 0, photos: {}, shelf: 'all', match: null };
  let S;
  try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); S.rules = Object.assign({}, DEF.rules, S.rules); } catch (e) { S = JSON.parse(JSON.stringify(DEF)); }
  if (!S.photos) S.photos = {};
  if (!S.rap) S.rap = {};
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
    stopTimer(); applyTheme();
    if (unkeys) { unkeys(); unkeys = null; }
    document.querySelectorAll('.modal').forEach(m => m.remove());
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

  // ================= THEME =================
  function themeOn() { const t = S.rules.theme; return t === 'holiday' || (t === 'auto' && new Date().getMonth() === 11); }
  function applyTheme() { document.body.classList.toggle('holiday', themeOn()); }

  // ================= SETTINGS (shared by local + online) =================
  const SETS = [
    { k: 'len', label: 'Length', opts: [[3, '3 cases'], [5, '5 cases'], [10, '10 cases'], [0, 'Endless']], info: 'Most points after this many cases wins. Endless = play until you stop, then crown a winner.' },
    { k: 'imp', label: 'Imposters', opts: [[1, '1'], [2, '2'], [3, '3']], info: '2 imposters needs 5 agents, 3 needs 7.' },
    { k: 'hint', label: 'Imposter hint', opts: [['cat', 'Category'], ['none', 'Nothing'], ['decoy', 'Decoy']], infos: { cat: 'The imposter sees the category name.', none: 'The imposter sees nothing. If caught, they pick the case file and then the word.', decoy: 'The imposter gets a similar word and doesn\'t know they\'re the imposter.' } },
    { k: 'timer', label: 'Talk timer', opts: [[0, 'Off'], [60, '1:00'], [120, '2:00'], [180, '3:00']], info: 'A countdown for the clue round.' },
    { k: 'vote', label: 'Voting', local: true, opts: [['secret', 'Secret'], ['group', 'Group']], infos: { secret: 'Pass the phone, everyone votes in private.', group: 'Argue it out, then tap who the group picked.' } },
    { k: 'board', label: 'Clue board', opts: [['on', 'On'], ['off', 'Off']], info: 'Write down every clue. They show under each mugshot when it\'s time to vote.' },
    { k: 'twists', label: 'Twists', opts: [['off', 'Off'], ['some', 'Sometimes'], ['often', 'Often']], info: 'Surprise rules on some cases: Partners in Crime, Double Points, First Letter Leak, Mystery File, Speed Round, and one secret twist.' },
    { k: 'theme', label: 'Look', opts: [['auto', 'Auto'], ['classic', 'Classic'], ['holiday', 'Holiday']], info: 'Holiday = snow and Christmas colors. Auto turns it on in December.' }
  ];
  const optLabel = (st, v) => { const o = st.opts.find(o => String(o[0]) === String(v)); return o ? o[1] : v; };
  // Start button + one-line summary of the settings (tap it or the gear to change them)
  const gearBtn = () => '<button class="iconbtn gear" data-sets aria-label="Settings">' + I.gear + '</button>';
  function settingsSummary(online) {
    const r = S.rules, sh = { cat: 'Category hint', none: 'No hint', decoy: 'Decoy word' };
    return [r.len ? r.len + ' cases' : 'Endless', r.imp + ' imposter' + (r.imp > 1 ? 's' : ''), sh[r.hint], r.timer ? (r.timer / 60) + ' min timer' : 'No timer',
      online ? null : (r.vote === 'group' ? 'Group vote' : 'Secret vote'), r.board === 'on' ? 'Clue board' : 'No clue board',
      r.twists === 'off' ? 'No twists' : r.twists === 'often' ? 'Twists often' : 'Twists sometimes'].filter(Boolean).join(' &middot; ');
  }
  function settingsBar(nPlayers, online, startLabel, extra) {
    return '<div class="startbox">' +
      '<button class="btn" data-start>' + startLabel + ' ' + I.arrow + '</button>' +
      '<div class="err" data-err></div>' +
      '<button class="set-sum" data-sets>' + I.gear + '<span>' + settingsSummary(online) + '</span></button>' +
      (extra || '') + '</div>';
  }
  function bindSettingsBar(root, nPlayers, rerender, online) {
    on(root, '[data-sets]', 'click', () => {
      SFX.tap();
      const sets = SETS.filter(st => !(online && st.local));
      const rowHtml = st => {
        const n = nPlayers(), v = S.rules[st.k];
        return '<div class="rule-row set-row" data-row="' + st.k + '"><div class="lab">' + st.label + '</div><div class="seg">' + st.opts.map(o => {
          const dis = st.k === 'imp' && o[0] > maxImp(Math.max(3, n));
          return '<button data-k="' + st.k + '" data-o="' + o[0] + '"' + (String(v) === String(o[0]) ? ' class="on"' : '') + (dis ? ' disabled' : '') + '>' + o[1].replace(' cases', '') + '</button>';
        }).join('') + '</div><div class="hint">' + esc(st.infos ? st.infos[v] : st.info) + (st.k === 'imp' && n < 5 ? ' You have ' + n + '.' : '') + '</div></div>';
      };
      const m = modal('<div class="set-head"><h3>Settings</h3><button class="iconbtn" data-x aria-label="Close">' + I.x + '</button></div>' +
        '<div data-rows>' + sets.map(rowHtml).join('') + '</div>' +
        '<button class="btn" data-done style="margin-top:16px">Done</button>');
      m.classList.add('settings-modal');
      const rows = m.querySelector('[data-rows]');
      rows.addEventListener('click', e => {
        const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
        const st = SETS.find(x => x.k === b.dataset.k);
        let v = b.dataset.o; if (['imp', 'timer', 'len'].includes(st.k)) v = +v;
        S.rules[st.k] = v; save(); SFX.stamp(); applyTheme();
        rows.querySelector('[data-row="' + st.k + '"]').outerHTML = rowHtml(st);
      });
      const close = () => { m.remove(); rerenderKeep(rerender); };
      m.querySelector('[data-done]').addEventListener('click', () => { SFX.tap(); close(); });
      m.querySelector('[data-x]').addEventListener('click', close);
      m.addEventListener('click', e => { if (e.target === m) rerenderKeep(rerender); });
    });
  }
  function rerenderKeep(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }

  // ================= CASE FILE PICKER (shared) =================
  function caseFilesHtml(num) {
    const cats = allCats();
    S.picked = S.picked.filter(id => catById(id));
    if (S.shelf === 'lab' && !S.custom.length) S.shelf = 'all';
    const inShelf = (c, sh) => sh === 'all' || (sh === 'lab' ? c.lab : !c.lab && c.group === sh);
    const shelves = [['all', 'All', cats.length]].concat(CAT_GROUPS.map(g => [g[0], g[1], cats.filter(c => inShelf(c, g[0])).length]));
    if (S.custom.length) shelves.push(['lab', 'Lab', S.custom.length]);
    shelves.forEach(sh => { const k = cats.filter(c => inShelf(c, sh[0]) && S.picked.includes(c.id)).length; if (k && sh[0] !== 'all') sh[2] = k + '/' + sh[2]; });
    const shown = cats.filter(c => inShelf(c, S.shelf));
    caseFilesHtml.shown = shown;
    return '<div class="sec"><span class="n">' + num + '</span><span class="t">Case files</span><span class="r">' + S.picked.length + ' picked &nbsp; <button data-all style="border-bottom:1.5px solid">' + (shown.every(c => S.picked.includes(c.id)) ? 'Clear' : 'Pick all') + '</button></span></div>' +
      '<div class="shelves">' + shelves.map(sh => '<button data-shelf="' + sh[0] + '"' + (S.shelf === sh[0] ? ' class="on"' : '') + '>' + sh[1] + '<i>' + sh[2] + '</i></button>').join('') + '</div>' +
      '<div class="folders">' + shown.map(c => '<button class="folder' + (S.picked.includes(c.id) ? ' on' : '') + (c.lab ? ' lab' : '') + '" data-cat="' + esc(c.id) + '"><div class="body"><span class="code">' + esc(c.tag) + '</span><span class="nm">' + esc(c.name) + '</span><span class="cnt">' + c.words.length + ' words</span></div><span class="stamp ok">IN</span></button>').join('') +
        '<button class="folder mk" data-mk><div class="body"><span class="nm">+ Make one<br>in the Lab</span></div></button>' +
      '</div>';
  }
  function bindCaseFiles(root, rerender, labFrom) {
    const shown = caseFilesHtml.shown || [];
    on(root, '[data-cat]', 'click', (e, el) => {
      const id = el.dataset.cat, i = S.picked.indexOf(id);
      if (i >= 0) S.picked.splice(i, 1); else S.picked.push(id);
      save(); i >= 0 ? SFX.paper() : SFX.stamp(); rerenderKeep(rerender);
    });
    on(root, '[data-all]', 'click', () => {
      const ids = shown.map(c => c.id), allOn = ids.every(id => S.picked.includes(id));
      S.picked = allOn ? S.picked.filter(id => !ids.includes(id)) : S.picked.concat(ids.filter(id => !S.picked.includes(id)));
      save(); SFX.paper(); rerenderKeep(rerender);
    });
    on(root, '[data-shelf]', 'click', (e, el) => { S.shelf = el.dataset.shelf; save(); SFX.tap(); rerenderKeep(rerender); });
    on(root, '[data-mk]', 'click', () => { SFX.tap(); lab(labFrom || 'setup'); });
  }

  // ================= HOME =================
  function home() {
    const hol = themeOn();
    const root = render(
      strip('<span>DEPT. OF SUS / <b>CASE FILE</b></span>', '<button class="iconbtn" data-snd aria-label="Sound">' + (SFX.on ? I.soundOn : I.soundOff) + '</button>') +
      '<div class="home-title-wrap">' +
        '<span class="stamp corner-stamp">' + (hol ? 'Holiday edition' : 'TOP SECRET') + '</span>' +
        '<div class="kicker">For 3 to 12 agents</div>' +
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
        '<button class="btn" data-go="setup">Pass the phone ' + I.arrow + '</button>' +
        '<button class="btn ghost tall" data-go="online"><span style="display:flex;gap:10px;align-items:center">' + I.wifi + 'Play online</span><span class="sub">Everyone on their own phone. Join with a code.</span></button>' +
        '<button class="btn ghost tall" data-go="lab"><span style="display:flex;gap:10px;align-items:center">' + I.flask + 'The Lab</span><span class="sub">Tell the AI what you like. It builds a category.</span></button>' +
        '<div class="row"><button class="btn ghost" data-go="rap">' + I.file + 'Rap sheets</button><button class="btn ghost" data-go="howto">' + I.book + 'How to</button></div>' +
      '</div>' +
      '<div class="stats-strip"><div><b>' + S.cases + '</b>cases</div><div><b>' + S.caught + '</b>caught</div><div><b>' + S.escaped + '</b>got away</div><div><b>' + S.custom.length + '</b>lab files</div></div>' +
      '<div class="small center" style="margin-top:14px">v' + VER + '</div>'
    );
    on(root, '[data-go]', 'click', (e, el) => { SFX.tap(); ({ setup, lab: () => lab('home'), howto, rap: rapSheets, online: () => window.ONLINE ? ONLINE.menu() : toast('Online is loading, try again') })[el.dataset.go](); });
    on(root, '[data-snd]', 'click', (e, el) => { const v = SFX.toggle(); el.innerHTML = v ? I.soundOn : I.soundOff; });
  }

  // ================= HOW TO =================
  function howto() {
    const root = render(
      strip(backBtn(), '<span>FIELD MANUAL</span>') +
      '<h2 class="h">How it<br>works</h2>' +
      '<ol class="steps">' +
        '<li><b>Get briefed</b><span>Hold the seal on the envelope to see the secret word. The imposter sees <span class="stamp" style="font-size:10px;padding:1px 5px;transform:rotate(-3deg)">imposter</span> instead.</span></li>' +
        '<li><b>Give clues</b><span>Go around in order. Each person says ONE word about the secret word. Too obvious and the imposter figures it out. Too vague and people think it\'s you.</span></li>' +
        '<li><b>Vote</b><span>Everyone picks who they think the imposter is. With the clue board on, everyone\'s clues show on the mugshots.</span></li>' +
        '<li><b>Last chance</b><span>If the imposter gets caught, they get one guess at the word. Guess it and they steal the win.</span></li>' +
      '</ol>' +
      '<div class="sec"><span class="n">+</span><span class="t">Twists</span></div>' +
      '<table class="pts-table">' + Object.keys(TWISTS).filter(k => !TWISTS[k].secret).map(k => '<tr><td><b>' + TWISTS[k].name + '</b> &mdash; ' + TWISTS[k].desc + '</td></tr>').join('') +
        '<tr><td><b>???</b> &mdash; one twist is a secret. You\'ll know it when it happens.</td></tr></table>' +
      '<div class="sec"><span class="n">+</span><span class="t">Points</span></div>' +
      '<table class="pts-table">' +
        '<tr><td>Crew catches the imposter</td><td>+1 each crew</td></tr>' +
        '<tr><td>Imposter caught but guesses the word</td><td>+2 imposter</td></tr>' +
        '<tr><td>Imposter gets away</td><td>+3 imposter</td></tr>' +
        '<tr><td>Most points when the game ends</td><td>Winner</td></tr>' +
      '</table>' +
      '<div style="margin-top:22px"><button class="btn" data-go>Got it ' + I.arrow + '</button></div>'
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); home(); });
    on(root, '[data-go]', 'click', () => { SFX.tap(); setup(); });
  }

  // ================= SETUP (pass the phone) =================
  function setup() {
    const n = S.players.length;
    if (S.rules.imp > maxImp(n)) S.rules.imp = maxImp(n);
    const resume = S.match && S.match.n > 0 && !S.match.done && !S.match.online;
    const root = render(
      strip(backBtn(), '<span class="strip-r"><span>CASE NO. <b>' + caseNo() + '</b></span>' + gearBtn() + '</span>') +
      '<h2 class="h">The<br>briefing</h2>' +
      '<div class="sec"><span class="n">01</span><span class="t">Agents</span><span class="r">' + n + ' / 12</span></div>' +
      '<form class="field" data-add><input maxlength="14" placeholder="Agent name" autocomplete="off" enterkeyhint="done" aria-label="Agent name"><button class="add" aria-label="Add">' + I.plus + '</button></form>' +
      '<div class="tags">' + S.players.map((p, i) => '<span class="agent-tag"><button class="phb" data-ph="' + i + '" aria-label="Photo for ' + esc(p) + '">' + (photo(p) ? phImg(p) : I.cam) + '</button><span class="num">' + pad(i + 1) + '</span><span class="nm">' + esc(p) + '</span><button class="x" data-rm="' + i + '" aria-label="Remove ' + esc(p) + '">' + I.x + '</button></span>').join('') + '</div>' +
      (n < 3 ? '<div class="hint">Need at least 3 agents.</div>' : '<div class="hint">Tap the camera on a tag to add a mugshot. Photos stay on this phone.</div>') +
      settingsBar(() => n, false, resume ? 'Start a new game' : 'Start the game',
        resume ? '<div class="center" style="margin-top:10px"><button class="small" data-resume style="border-bottom:1px solid">Keep going: case ' + (S.match.n + 1) + (S.match.len ? ' of ' + S.match.len : '') + ' (scores kept)</button></div>' : '') +
      caseFilesHtml('02')
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); home(); });
    const inp = root.querySelector('[data-add] input');
    on(root, '[data-add]', 'submit', e => {
      e.preventDefault();
      const v = inp.value.replace(/\s+/g, ' ').trim();
      if (!v) return;
      if (S.players.length >= 12) return toast('12 agents max');
      if (S.players.some(p => p.toLowerCase() === v.toLowerCase())) return toast('Already on the list');
      S.players.push(v); save(); SFX.stamp(); rerenderKeep(setup);
      document.querySelector('[data-add] input').focus();
    });
    on(root, '[data-rm]', 'click', (e, el) => { const gone = S.players.splice(+el.dataset.rm, 1)[0]; delete S.photos[gone]; save(); SFX.tap(); rerenderKeep(setup); });
    on(root, '[data-ph]', 'click', (e, el) => { SFX.tap(); photoMenu(S.players[+el.dataset.ph]); });
    bindCaseFiles(root, setup, 'setup');
    bindSettingsBar(root, () => S.players.length, setup, false);
    on(root, '[data-resume]', 'click', () => { if (!S.picked.length) return toast('Pick at least one case file'); SFX.stamp(); newRound(); });
    on(root, '[data-start]', 'click', () => {
      const err = root.querySelector('[data-err]');
      if (S.players.length < 3) { err.textContent = 'Add at least 3 agents.'; SFX.lose(); window.scrollTo(0, 0); return; }
      if (!S.picked.length) { err.textContent = 'Pick at least one case file.'; SFX.lose(); return; }
      SFX.stamp();
      S.match = newMatch(false);
      newRound();
    });
  }
  const newMatch = online => ({ len: S.rules.len, n: 0, scores: {}, imp: {}, crew: {}, done: false, online: !!online });

  // ================= ROUND CORE (shared) =================
  const TWISTS = {
    partners: { name: 'Partners in Crime', desc: 'Two imposters, and they know who each other is.' },
    double: { name: 'Double Points', desc: 'Every point this case counts twice.' },
    letter: { name: 'First Letter Leak', desc: 'The imposter knows the first letter of the word.' },
    mystery: { name: 'Mystery File', desc: 'Nobody is told the category. Not even the crew.' },
    speed: { name: 'Speed Round', desc: '30 seconds to give clues. Talk fast.' },
    all: { name: 'Everyone\'s the Imposter', desc: 'There was no word. Every single agent was told they were the imposter.', secret: true }
  };
  // names: array of player names. Returns everything a case needs (pure data, safe to send online).
  function makeRound(names, rules, caseIdx) {
    const cats = S.picked.map(catById).filter(Boolean), n = names.length;
    const rate = rules.twists === 'often' ? 0.4 : rules.twists === 'some' ? 0.2 : 0;
    let twist = null;
    if (caseIdx > 0 && Math.random() < rate) {
      const pool = ['double', 'mystery', 'speed', 'all'];
      if (n >= 5) pool.push('partners');
      if (rules.hint !== 'decoy') pool.push('letter');
      twist = pool[rnd(pool.length)];
    }
    const cat = cats[rnd(cats.length)];
    let pool = cat.words.filter(w => !S.recent.includes(w));
    if (!pool.length) pool = cat.words.slice();
    const word = pool[rnd(pool.length)];
    const others = cat.words.filter(w => w !== word);
    const decoy = others.length ? others[rnd(others.length)] : word;
    S.recent.push(word); if (S.recent.length > 120) S.recent = S.recent.slice(-120);
    let hint = rules.hint, impN = Math.min(rules.imp, maxImp(n));
    if (twist === 'partners') { impN = 2; if (hint === 'decoy') hint = 'cat'; }
    if (twist === 'all') { impN = n; hint = hint === 'decoy' ? 'cat' : hint; }
    const imps = shuffle(names.map((_, i) => i)).slice(0, impN);
    let start = rnd(n);
    if (imps.includes(start) && twist !== 'all' && hint !== 'decoy') start = rnd(n);
    const order = names.map((_, i) => (start + i) % n);
    return {
      cats, players: names.slice(), cat, word, decoy, imps, order, hint, twist,
      mult: twist === 'double' ? 2 : 1, timer: twist === 'speed' ? 30 : rules.timer, noCat: twist === 'mystery',
      lap: 1, clues: {}, accused: null
    };
  }
  // what player i sees inside their envelope
  function envelopeFor(r, i) {
    const imp = r.imps.includes(i);
    if (imp && r.hint !== 'decoy') {
      const mates = r.imps.filter(k => k !== i).map(k => r.players[k]);
      let lines = '';
      if (!r.noCat && r.hint === 'cat') lines += '<span class="cat">Category: <b>' + esc(r.cat.name) + '</b></span>';
      if (r.twist === 'letter') lines += '<span class="cat">Leak: it starts with <b>' + esc(r.word.charAt(0).toUpperCase()) + '</b></span>';
      if (r.twist === 'partners') lines += '<span class="what">Your partner: <b>' + esc(mates.join(', ')) + '</b></span>';
      else if (r.twist !== 'all' && r.imps.length > 1) lines += '<span class="what">There are ' + r.imps.length + ' imposters this case.</span>';
      if (!lines || r.hint === 'none') lines += '<span class="what">' + (r.hint === 'none' || r.noCat ? 'No hint. Listen close and fake it.' : 'Blend in. Listen to the clues and fake it.') + '</span>';
      return { imp: true, html: '<span class="kicker">Agent ' + esc(r.players[i]) + ', you are the</span><span class="stamp big">Imposter</span>' + lines };
    }
    const w = imp ? r.decoy : r.word;
    return { imp: false, html: '<span class="kicker">The secret word is</span><span class="word">' + esc(w) + '</span>' +
      (r.noCat ? '<span class="cat">Category: <b>[CLASSIFIED]</b></span>' : '<span class="cat">Category: <b>' + esc(r.cat.name) + '</b></span>') + '<span class="what">Don\'t say it. Don\'t make it obvious.</span>' };
  }
  // points for one case. outcome: crew | steal | escape | allimp
  function scoreCase(r, outcome) {
    return r.players.map((p, i) => {
      const imp = r.imps.includes(i); let g = 0;
      if (outcome === 'crew' && !imp) g = 1;
      if (outcome === 'steal' && imp) g = 2;
      if (outcome === 'escape' && imp) g = 3;
      if (outcome === 'allimp' && i !== r.accused) g = 1;
      return g * r.mult;
    });
  }
  function applyCase(r, outcome, gains) {
    const M = S.match;
    r.players.forEach((p, i) => {
      const imp = r.imps.includes(i), g = gains[i];
      M.scores[p] = (M.scores[p] || 0) + g;
      if (imp) M.imp[p] = (M.imp[p] || 0) + g; else M.crew[p] = (M.crew[p] || 0) + g;
      S.scores[p] = (S.scores[p] || 0) + g;
      const rs = S.rap[p] || (S.rap[p] = { cases: 0, imp: 0, impWin: 0, crew: 0, crewWin: 0, accused: 0, pts: 0, games: 0, wins: 0 });
      rs.cases++; rs.pts += g;
      if (i === r.accused) rs.accused++;
      if (imp) { rs.imp++; if (outcome === 'escape' || outcome === 'steal' || (outcome === 'allimp' && i !== r.accused)) rs.impWin++; }
      else { rs.crew++; if (outcome === 'crew') rs.crewWin++; }
    });
    M.n++; S.cases++;
    if (outcome === 'escape' || outcome === 'steal') S.escaped++; else if (outcome === 'crew') S.caught++;
    save();
  }
  function rapTitle(r) {
    if (!r || r.cases < 3) return 'Rookie';
    const ir = r.imp ? r.impWin / r.imp : 0, cr = r.crew ? r.crewWin / r.crew : 0;
    if (r.wins >= 3) return 'Kingpin';
    if (r.imp >= 3 && ir >= 0.6) return 'Master of Disguise';
    if (r.crew >= 5 && cr >= 0.7) return 'Bloodhound';
    if (r.accused / r.cases >= 0.4) return 'Always Sus';
    if (r.imp >= 3 && ir <= 0.2) return 'Bad Liar';
    return 'Field Agent';
  }

  // ================= LOCAL ROUND =================
  let R = null;
  function newRound() {
    if (!S.match || S.match.done || S.match.online) S.match = newMatch(false);
    R = makeRound(S.players, S.rules, S.match.n);
    R.idx = 0; R.votes = []; R.voter = 0; R.timeLeft = R.timer;
    save();
    if (R.twist && !TWISTS[R.twist].secret) twistIntro(R, reveal); else reveal();
  }
  const isImp = i => R.imps.includes(i);
  function twistIntro(r, next) {
    const t = TWISTS[r.twist];
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>BULLETIN</span>') +
      '<div class="verdict"><div class="was">Breaking news</div><span class="stamp big thud">Twist</span>' +
      '<div class="who" style="font-size:clamp(30px,10vw,46px)">' + t.name + '</div><p class="line">' + t.desc + '</p></div>' +
      '<div style="margin-top:26px"><button class="btn red" data-go>Got it ' + I.arrow + '</button></div>'
    );
    SFX.sting(); setTimeout(() => SFX.stamp(), 120);
    on(root, '[data-go]', 'click', () => { SFX.tap(); next(); });
  }
  function envelopeHtml(name, inner) {
    return '<div class="envelope" data-env>' +
      '<div class="env-in"></div>' +
      '<div class="env-paper">' + inner + '</div>' +
      '<div class="env-body"><div class="addr">CONFIDENTIAL<br>FOR: ' + esc(name.toUpperCase()) + '<br>CASE ' + caseNo() + '</div><div class="post">SUS</div><div class="lbl">Hold the seal to open</div><div class="lbl2">Let go and it seals back up</div></div>' +
      '<div class="env-flap"></div>' +
      '<div class="env-seal">' + I.print + '</div>' +
    '</div>';
  }
  // hold-to-open behavior. onSeen fires once after the paper was out for a moment and they let go.
  function bindEnvelope(root, isImpView, onSeen) {
    const env = root.querySelector('[data-env]');
    let seenT = null, seen = false, isOpen = false, fired = false;
    const open = e => {
      if (e) e.preventDefault();
      if (isOpen) return; isOpen = true;
      env.classList.add('open'); SFX.paper();
      if (isImpView) setTimeout(() => { if (isOpen) SFX.sting(); }, 220);
      seenT = setTimeout(() => { seen = true; }, 700);
    };
    const close = () => {
      if (!isOpen) return; isOpen = false;
      env.classList.remove('open'); clearTimeout(seenT);
      if (seen && !fired) { fired = true; onSeen(); }
    };
    env.addEventListener('pointerdown', open);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => env.addEventListener(t, close));
    env.addEventListener('contextmenu', e => e.preventDefault());
    const kd = e => { if (e.code === 'Space' && !e.repeat) open(e); }, ku = e => { if (e.code === 'Space') close(); };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    unkeys = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); };
  }
  let unkeys = null;

  function reveal() {
    const i = R.idx, name = R.players[i], last = i === R.players.length - 1;
    const dots = R.players.map((_, k) => '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>').join('');
    const ev = envelopeFor(R, i);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>BRIEFING ' + (i + 1) + ' / ' + R.players.length + '</span>') +
      '<div class="progress-dots">' + dots + '</div>' +
      '<div class="pass-to">' + (photo(name) ? polaroid(name) : '') + '<span class="kicker" style="display:block">Hand the phone to</span><span class="marker">' + esc(name) + '</span></div>' +
      envelopeHtml(name, ev.html) +
      '<div class="below-env" data-below><div class="small center" style="width:100%">Only ' + esc(name) + ' looks. Tilt the phone away from everyone.</div></div>'
    );
    const below = root.querySelector('[data-below]');
    bindEnvelope(root, ev.imp, () => {
      below.innerHTML = '<button class="btn" data-next>' + (last ? 'Everyone\'s briefed' : 'Got it. Pass it on') + I.arrow + '</button>';
      below.querySelector('[data-next]').addEventListener('click', () => { SFX.tap(); if (last) interro(); else { R.idx++; reveal(); } });
    });
  }

  // ---------- interrogation (clues) ----------
  const clueKey = (lap, i) => lap + ':' + i;
  function cluesOf(r, i) { const out = []; for (let l = 1; l <= r.lap; l++) { const c = r.clues[clueKey(l, i)]; if (c) out.push(c); } return out; }
  function interro() {
    if (unkeys) { unkeys(); unkeys = null; }
    const T = R.timer, board = S.rules.board === 'on';
    const fmt = s => Math.floor(s / 60) + ':' + pad(s % 60);
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span class="lap">Lap ' + R.lap + (R.twist === 'double' ? ' &middot; x2' : '') + '</span>') +
      '<h2 class="h">Inter&shy;rogation</h2>' +
      '<p class="lede">Go in this order. Each agent says <b>one word</b> about the secret word.' + (R.noCat ? ' Category: <span class="hl">CLASSIFIED</span>' : ' Category: <span class="hl">' + esc(R.cat.name) + '</span>') + (board ? ' Type each clue as they say it.' : '') + '</p>' +
      (T ? '<div class="timer" data-timer><span class="t" data-t>' + fmt(R.timeLeft) + '</span><div class="bar"><i data-bar style="width:' + (R.timeLeft / T * 100) + '%"></i></div><button class="tb" data-tt aria-label="Start timer">' + I.play + '</button></div>' : '') +
      '<ol class="order' + (board ? ' board-on' : '') + '">' + R.order.map((pi, k) => {
        const p = R.players[pi], prev = [];
        for (let l = 1; l < R.lap; l++) { const c = R.clues[clueKey(l, pi)]; if (c) prev.push(c); }
        return '<li>' + (board ? thumb(p) : '') + '<span class="nm">' + esc(p) + (prev.length ? '<span class="prev">' + prev.map(esc).join(' / ') + '</span>' : '') + '</span>' + (k === 0 ? '<span class="stamp blue">Starts</span>' : '') +
          (board ? '<input class="clue-in" data-clue="' + pi + '" maxlength="24" placeholder="clue" autocomplete="off" enterkeyhint="next" value="' + esc(R.clues[clueKey(R.lap, pi)] || '') + '">' : '') + '</li>';
      }).join('') + '</ol>' +
      '<div class="row" style="margin-top:22px"><button class="btn ghost" data-lap>' + I.reset + 'Another lap</button></div>' +
      '<div style="margin-top:14px"><button class="btn red" data-vote>Call the vote ' + I.arrow + '</button></div>'
    );
    const ins = [...root.querySelectorAll('[data-clue]')];
    ins.forEach((el, k) => {
      el.addEventListener('input', () => { const v = el.value.replace(/\s+/g, ' ').trim(); if (v) R.clues[clueKey(R.lap, +el.dataset.clue)] = v; else delete R.clues[clueKey(R.lap, +el.dataset.clue)]; });
      el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); SFX.type(); if (ins[k + 1]) ins[k + 1].focus(); else el.blur(); } });
    });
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
  // r = round, ids = which players to show, opts: me, sel, tally
  function lineupFor(r, ids, opts) {
    opts = opts || {};
    return '<div class="lineup">' + ids.map(i => {
      const t = opts.tally ? (opts.tally[i] || 0) : 0, nm = r.players[i], pic = photo(nm), cl = cluesOf(r, i);
      return '<button class="mug' + (pic ? ' has-ph' : '') + (i === opts.me ? ' me' : '') + (opts.sel === i ? ' on' : '') + '" data-mug="' + i + '">' +
        (pic ? phImg(nm) : '') + '<span class="ht">6\'<br>5\'<br>4\'</span>' + (pic ? '' : I.sil) +
        (opts.tally ? '<span class="tally">' + (t ? tallyMarks(t) : '') + '</span>' : '') +
        (cl.length ? '<span class="said">' + cl.map(esc).join(' / ') + '</span>' : '') +
        '<span class="plate"><span class="no">NO. ' + pad(i + 1) + '</span><span class="nm">' + esc(nm) + '</span></span></button>';
    }).join('') + '</div>';
  }
  const lineup = (ids, opts) => lineupFor(R, ids, opts);
  function tallyMarks(n) { let s = ''; while (n >= 5) { s += '<s>||||</s> '; n -= 5; } return s + '|'.repeat(n); }

  function passVote() {
    const v = R.voter, name = R.players[v];
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VOTE ' + (v + 1) + ' / ' + R.players.length + '</span>') +
      '<div class="pass-to" style="margin-top:20px">' + (photo(name) ? polaroid(name) : '') + '<span class="kicker" style="display:block">Secret vote. Hand the phone to</span><span class="marker">' + esc(name) + '</span></div>' +
      '<p class="lede center" style="margin:16px 0 40px">Nobody else looks.</p>' +
      '<button class="btn" data-me>I\'m ' + esc(name) + I.arrow + '</button>'
    );
    on(root, '[data-me]', 'click', () => { SFX.tap(); pickVote(); });
  }
  function pickVote() {
    const v = R.voter; let sel = null;
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VOTE ' + (v + 1) + ' / ' + R.players.length + '</span>') +
      '<h2 class="h">Who\'s the<br>imposter?</h2>' +
      '<p class="lede"><span class="marker" style="font-size:18px">' + esc(R.players[v]) + '</span>, tap your suspect.</p>' +
      lineup(R.players.map((_, i) => i), { me: v }) +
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
  function tallyOf(votes) { const t = {}; votes.forEach(i => { t[i] = (t[i] || 0) + 1; }); const max = Math.max.apply(null, Object.values(t)); return { t, top: Object.keys(t).filter(k => t[k] === max).map(Number) }; }
  function tallyUp() {
    const { t, top } = tallyOf(R.votes);
    R.tally = t;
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
  // Builds the verdict HTML for any round (used by online too). Returns {html, outcome|null, needsGuess}
  function verdictView(r) {
    const a = r.accused, caught = r.imps.includes(a), pa = photo(r.players[a]);
    const impNames = r.imps.map(i => r.players[i]), others = r.imps.filter(i => i !== a).map(i => r.players[i]);
    let html = '<div class="verdict"><div class="was">The accused</div>';
    if (r.twist === 'all') {
      html += (pa ? '<div class="photo-wrap" style="margin-top:10px">' + polaroid(r.players[a], 'big') + '<span class="stamp big thud">Twist</span></div>' : '') +
        '<div class="who">' + esc(r.players[a]) + '</div><div class="was">was the imposter. So was everyone else.</div>' + (pa ? '' : '<span class="stamp big thud">Twist</span>') +
        '<p class="line"><b>' + TWISTS.all.name + '.</b> There was no secret word. Everyone got the imposter envelope and bluffed at each other.</p>' +
        '<p class="line">Everyone except <b>' + esc(r.players[a]) + '</b> gets a point for surviving.</p></div>';
      return { html, outcome: 'allimp' };
    }
    html += (pa ? '<div class="photo-wrap" style="margin-top:10px">' + polaroid(r.players[a], 'big') + '<span class="stamp big thud' + (caught ? '' : ' blue') + '">' + (caught ? 'Caught' : 'Wrong guy') + '</span></div>' : '') + '<div class="who">' + esc(r.players[a]) + '</div>';
    if (caught) {
      html += '<div class="was">was the imposter</div>' + (pa ? '' : '<span class="stamp big thud">Caught</span>');
      if (others.length) html += '<p class="line">The other imposter' + (others.length > 1 ? 's were ' : ' was ') + '<b>' + others.map(esc).join(' and ') + '</b>.</p>';
      if (r.hint === 'decoy') {
        html += '<p class="line">They had a decoy word and didn\'t know it.</p>' +
          '<div class="row" style="gap:10px;margin-top:4px"><div class="wordcard"><span class="kicker">Real word</span><span class="w">' + esc(r.word) + '</span></div><div class="wordcard" style="transform:rotate(1.5deg)"><span class="kicker">Decoy</span><span class="w">' + esc(r.decoy) + '</span></div></div></div>';
        return { html, outcome: 'crew' };
      }
      html += '<p class="line"><b>' + esc(r.players[a]) + '</b> gets one last chance. Guess the word and steal the win.</p></div>';
      return { html, outcome: null, needsGuess: true };
    }
    html += '<div class="was">was innocent</div>' + (pa ? '' : '<span class="stamp big blue thud">Wrong guy</span>') +
      '<p class="line">The imposter' + (impNames.length > 1 ? 's were ' : ' was ') + '<b>' + impNames.map(esc).join(' and ') + '</b>. They got away.</p>' +
      '<div class="wordcard"><span class="kicker">The word was</span><span class="w">' + esc(r.word) + '</span></div>' +
      (r.hint === 'decoy' ? '<p class="line">Their decoy word was <b>' + esc(r.decoy) + '</b>.</p>' : '') + '</div>';
    return { html, outcome: 'escape' };
  }
  function verdict() {
    const a = R.accused;
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>VERDICT</span>') +
      '<div class="verdict"><div class="was">The accused</div>' + (photo(R.players[a]) ? '<div style="margin-top:10px">' + polaroid(R.players[a], 'big') + '</div>' : '') + '<div class="who">' + esc(R.players[a]) + '</div><div class="drum"><span class="dots">. . .</span></div></div>'
    );
    SFX.paper();
    setTimeout(() => {
      if (!root.isConnected) return;
      const v = verdictView(R);
      const good = v.outcome === 'crew' || v.needsGuess;
      root.innerHTML = root.innerHTML.replace(/<div class="verdict">[\s\S]*$/, '') + v.html +
        '<div style="margin-top:24px">' + (v.needsGuess ? '<button class="btn red" data-guess>Last chance ' + I.arrow + '</button>' : '<button class="btn" data-res="' + v.outcome + '">See the scores ' + I.arrow + '</button>') + '</div>';
      SFX.stamp(); setTimeout(() => good ? SFX.win() : SFX.lose(), 250);
      if (navigator.vibrate) navigator.vibrate(60);
      on(root, '[data-guess]', 'click', () => { SFX.tap(); guess(); });
      on(root, '[data-res]', 'click', (e, el) => { SFX.tap(); results(el.dataset.res); });
    }, 1700);
  }

  // Last-chance picker (used by online too). onPick(catId, word) -> returns ok boolean.
  function guessPicker(root, r, onPick) {
    const blind = r.hint === 'none' || r.noCat;
    let cat = blind ? (r.cats.length > 1 ? null : r.cats[0]) : r.cat;
    let done = false;
    const pick = root.querySelector('[data-pick]');
    function paint() {
      if (!cat) {
        pick.innerHTML = '<div class="guess-step"><span>Step 1 of 2: which case file?</span></div>' +
          '<div class="guess-cats">' + r.cats.map((c, k) => '<button class="folder' + (c.lab ? ' lab' : '') + '" data-gc="' + k + '"><div class="body"><span class="code">' + esc(c.tag || 'LAB') + '</span><span class="nm">' + esc(c.name) + '</span><span class="cnt">' + c.words.length + ' words</span></div></button>').join('') + '</div>';
        on(pick, '[data-gc]', 'click', (e, el) => { SFX.paper(); cat = r.cats[+el.dataset.gc]; paint(); window.scrollTo(0, 0); });
        return;
      }
      const words = blind ? cat.words.slice().sort((a, b) => a.localeCompare(b)) : shuffle([r.word].concat(shuffle(cat.words.filter(w => w !== r.word)).slice(0, 7)));
      pick.innerHTML = (blind ? '<div class="guess-step"><span>' + (r.cats.length > 1 ? 'Step 2 of 2: ' : '') + esc(cat.name) + '</span>' + (r.cats.length > 1 ? '<button data-backcat>Change file</button>' : '') + '</div>' : '') +
        '<div class="guess-grid' + (blind ? ' all' : '') + '">' + words.map(w => '<button data-w="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div>';
      on(pick, '[data-backcat]', 'click', () => { if (done) return; SFX.tap(); cat = null; paint(); });
      on(pick, '[data-w]', 'click', (e, el) => {
        if (done) return; done = true;
        const ok = el.dataset.w === r.word && cat.id === r.cat.id;
        el.classList.add(ok ? 'right' : 'wrong');
        if (!ok) pick.querySelectorAll('[data-w]').forEach(b => { if (b.dataset.w === r.word && cat.id === r.cat.id) b.classList.add('right'); });
        const bc = pick.querySelector('[data-backcat]'); if (bc) bc.remove();
        ok ? SFX.sting() : SFX.stamp();
        onPick(cat.id, el.dataset.w, ok);
      });
    }
    paint();
  }
  function guessResultHtml(r, ok) {
    const blind = r.hint === 'none' || r.noCat;
    return '<div class="verdict" style="margin-top:6px"><span class="stamp big thud' + (ok ? '' : ' ink') + '">' + (ok ? 'Stolen' : 'Case closed') + '</span>' +
      '<p class="line">' + (ok ? 'The imposter figured it out from your clues. Too obvious.' : 'Wrong. The word was <b>' + esc(r.word) + '</b>' + (blind ? ' from ' + esc(r.cat.name) : '') + '. The crew wins this one.') + '</p></div>';
  }
  function guess() {
    const blind = R.hint === 'none' || R.noCat;
    const root = render(
      strip('<span>CASE NO. <b>' + caseNo() + '</b></span>', '<span>LAST CHANCE</span>') +
      '<h2 class="h">Name the<br>word</h2>' +
      '<p class="lede"><span class="marker" style="font-size:18px">' + esc(R.players[R.accused]) + '</span>, everyone heard the clues. One guess.' + (blind ? '' : ' Category: <span class="hl">' + esc(R.cat.name) + '</span>') + '</p>' +
      '<div data-pick></div><div data-out></div>'
    );
    guessPicker(root, R, (cid, w, ok) => {
      root.querySelector('[data-out]').innerHTML = guessResultHtml(R, ok) + '<div style="margin-top:18px"><button class="btn" data-res>See the scores ' + I.arrow + '</button></div>';
      root.querySelector('[data-res]').addEventListener('click', () => { SFX.tap(); results(ok ? 'steal' : 'crew'); });
      setTimeout(() => root.querySelector('[data-res]').scrollIntoView({ behavior: 'smooth', block: 'end' }), 100);
    });
  }

  // ---------- results ----------
  // Scoreboard HTML for any round. gains = array by player index.
  function resultsView(r, outcome, gains) {
    const M = S.match, over = M.len && M.n >= M.len;
    const imps = new Set(r.imps.map(i => r.players[i]));
    const ranked = r.players.map((p, i) => i).sort((a, b) => (M.scores[r.players[b]] || 0) - (M.scores[r.players[a]] || 0));
    const head = { crew: ['Crew', 'wins'], steal: ['Imposter', 'steals it'], escape: ['Imposter', 'wins'], allimp: ['Nobody', 'had the word'] }[outcome];
    const bar = M.len ? '<div class="match-bar">' + Array.from({ length: M.len }, (_, k) => '<i class="' + (k < M.n - 1 ? 'd' : k === M.n - 1 ? 'c' : '') + '"></i>').join('') + '</div>' : '';
    return {
      over,
      html: strip('<span>CASE <b>' + M.n + (M.len ? ' / ' + M.len : '') + '</b> CLOSED</span>', '<span>' + (over ? 'FINAL CASE' : 'SCORES') + '</span>') + bar +
        '<h2 class="h">' + head[0] + '<br><span style="color:var(--red)">' + head[1] + '</span></h2>' +
        '<p class="lede">' + (outcome === 'allimp' ? 'Twist case. ' : 'The word was <span class="hl"><b>' + esc(r.word) + '</b></span> from ' + esc(r.cat.name) + '. ') + (r.mult > 1 ? '<b>Double points.</b>' : '') + '</p>' +
        '<ol class="board">' + ranked.map((i, k) => { const p = r.players[i]; return '<li><span class="rk">' + (k + 1) + '</span>' + thumb(p) + '<span class="nm">' + esc(p) + (imps.has(p) && outcome !== 'allimp' ? '<br><span class="role">IMPOSTER</span>' : '') + '</span><span class="pl">' + (gains[i] ? '+' + gains[i] : '') + '</span><span class="pts">' + (M.scores[p] || 0) + '</span></li>'; }).join('') + '</ol>'
    };
  }
  function results(outcome) {
    const gains = scoreCase(R, outcome);
    applyCase(R, outcome, gains);
    const M = S.match, v = resultsView(R, outcome, gains);
    const root = render(v.html +
      '<div class="stack" style="margin-top:22px">' +
        (v.over ? '<button class="btn red" data-win>' + I.crown + 'Reveal the winner</button>'
          : '<button class="btn" data-next>Next case' + (M.len ? ' (' + (M.n + 1) + ' of ' + M.len + ')' : '') + ' ' + I.arrow + '</button>' +
            (M.len ? '' : '<button class="btn ghost" data-win>' + I.crown + 'End game + crown a winner</button>')) +
        '<div class="row"><button class="btn ghost" data-setup>Change setup</button><button class="btn ghost" data-home>Home</button></div>' +
      '</div>'
    );
    on(root, '[data-next]', 'click', () => { SFX.stamp(); newRound(); });
    on(root, '[data-win]', 'click', () => { SFX.stamp(); winner(R.players, { again: () => { S.match = newMatch(false); save(); newRound(); }, setup, home }); });
    on(root, '[data-setup]', 'click', () => { SFX.tap(); setup(); });
    on(root, '[data-home]', 'click', () => { SFX.tap(); home(); });
  }

  // ---------- winner reveal (shared) ----------
  // nav: {again, setup, home} callbacks; any can be null to hide the button
  function winner(players, nav) {
    const M = S.match;
    const sc = p => M.scores[p] || 0;
    const ranked = players.slice().sort((a, b) => sc(b) - sc(a));
    const top = sc(ranked[0]), champs = ranked.filter(p => sc(p) === top);
    if (!M.done) {
      M.done = true;
      players.forEach(p => { const r = S.rap[p] || (S.rap[p] = { cases: 0, imp: 0, impWin: 0, crew: 0, crewWin: 0, accused: 0, pts: 0, games: 0, wins: 0 }); r.games++; if (champs.includes(p)) r.wins++; });
      save();
    }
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
          '<ol class="board" style="margin-top:16px">' + ranked.map((p, k) => '<li><span class="rk">' + (k + 1) + '</span>' + thumb(p) + '<span class="nm">' + esc(p) + '<br><span class="role">' + rapTitle(S.rap[p]) + '</span></span><span class="pts">' + sc(p) + '</span></li>').join('') + '</ol>' +
          '<div class="stack" style="margin-top:22px">' + (nav.again ? '<button class="btn" data-again>Play again ' + I.arrow + '</button>' : '') + '<div class="row">' + (nav.setup ? '<button class="btn ghost" data-setup>Change setup</button>' : '') + '<button class="btn ghost" data-home>Home</button></div></div>';
        SFX.stamp(); setTimeout(() => SFX.win(), 200); if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
        confetti();
        on(root, '[data-again]', 'click', () => { SFX.stamp(); nav.again(); });
        on(root, '[data-setup]', 'click', () => { SFX.tap(); nav.setup(); });
        on(root, '[data-home]', 'click', () => { SFX.tap(); (nav.home || home)(); });
      }, 1100);
    });
  }
  function confetti() {
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = themeOn() ? ['#d8332a', '#1f7a4a', '#ffffff', '#ffe04a', '#d8332a'] : ['#d8332a', '#2747d6', '#ffe04a', '#1a1925', '#fffbf2'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.8 + Math.random() * 1.6) + 's'; p.style.animationDelay = (Math.random() * .6) + 's';
      p.style.transform = 'rotate(' + rnd(360) + 'deg)'; p.style.width = (6 + rnd(6)) + 'px';
      c.appendChild(p);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  }

  // ================= RAP SHEETS =================
  function rapSheets() {
    const names = Object.keys(S.rap).sort((a, b) => (S.rap[b].pts || 0) - (S.rap[a].pts || 0));
    const pct = (w, n) => n ? Math.round(w / n * 100) + '%' : '-';
    const root = render(
      strip(backBtn(), '<span>RECORDS DEPT.</span>') +
      '<h2 class="h">Rap<br>sheets</h2>' +
      '<p class="lede">Every agent\'s record on this phone' + (names.length ? '' : '. Play a game and they show up here') + '.</p>' +
      names.map(n => { const r = S.rap[n]; return '<div class="rap">' +
        '<div class="rap-top">' + polaroid(n) + '<div class="rap-id"><span class="marker rap-nm">' + esc(n) + '</span><span class="stamp rap-title">' + rapTitle(r) + '</span></div></div>' +
        '<div class="rap-grid">' +
          '<div><b>' + r.cases + '</b>cases</div><div><b>' + r.pts + '</b>points</div><div><b>' + r.wins + '</b>game wins</div>' +
          '<div><b>' + r.impWin + '-' + (r.imp - r.impWin) + '</b>as imposter</div><div><b>' + r.crewWin + '-' + (r.crew - r.crewWin) + '</b>as crew</div><div><b>' + r.accused + '</b>times accused</div>' +
        '</div>' +
        '<div class="small">Imposter win rate ' + pct(r.impWin, r.imp) + ' &middot; Crew win rate ' + pct(r.crewWin, r.crew) + '</div></div>'; }).join('') +
      (names.length ? '<div class="center" style="margin-top:18px"><button class="small" data-clear style="border-bottom:1px solid">Shred all rap sheets</button></div>' : '')
    );
    on(root, '[data-back]', 'click', () => { SFX.tap(); home(); });
    on(root, '[data-clear]', 'click', () => { if (confirm('Delete every rap sheet on this phone?')) { S.rap = {}; save(); SFX.paper(); rapSheets(); } });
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
    on(root, '[data-back]', 'click', () => { SFX.tap(); LAB.from === 'setup' ? setup() : LAB.from === 'online' && window.ONLINE ? ONLINE.back() : home(); });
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
      on(chat, '[data-toset]', 'click', () => { SFX.tap(); LAB.from === 'online' && window.ONLINE ? ONLINE.back() : setup(); });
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
  // prevent double-tap zoom on iOS
  let lastTouch = 0;
  document.addEventListener('touchend', e => { const n = Date.now(); if (n - lastTouch < 300 && !e.target.closest('input,textarea')) e.preventDefault(); lastTouch = n; }, { passive: false });
  window.__imposter = { get S() { return S; }, get R() { return R; }, home, setup, lab };
  window.IMP = {
    get S() { return S; }, save, I, esc, rnd, shuffle, pad, toast, render, strip, backBtn, on, modal, photo, phImg, thumb, polaroid,
    catById, allCats, maxImp, caseNo, SETS, settingsBar, gearBtn, bindSettingsBar, caseFilesHtml, bindCaseFiles, rerenderKeep,
    makeRound, envelopeFor, envelopeHtml, bindEnvelope, TWISTS, cluesOf, clueKey, lineupFor, tallyMarks, tallyOf, verdictView,
    guessPicker, guessResultHtml, scoreCase, applyCase, resultsView, winner, newMatch, home, lab, setup, themeOn,
    get timer() { return timerInt; }, set timer(v) { timerInt = v; }, stopTimer
  };
  home();
})();
