// IMPOSTER — online mode. Everyone on their own phone, joined by a 4-letter code.
// Room lives at bobble/imp/CODE in the shared Firebase (bobble/* rules are open).
// Only first names + game data go online. Photos NEVER leave the phone they were taken on.
// The host phone runs the game; every phone (host included) draws itself from the room data.
window.ONLINE = (function () {
  const CFG = { apiKey: 'AIzaSyDkw-xjR0eAkCPR3BRQyKk0Rnusu3pbEmw', authDomain: 'cardio-game-3713.firebaseapp.com', databaseURL: 'https://cardio-game-3713-default-rtdb.firebaseio.com', projectId: 'cardio-game-3713' };
  const ROOT = 'bobble/imp/', VER = 1;
  const X = () => window.IMP;
  const myId = localStorage.getItem('imp_pid') || (() => { const v = 'p' + Math.random().toString(36).slice(2, 10); localStorage.setItem('imp_pid', v); return v; })();

  let dbp = null;
  function getDb() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const add = (src, cb) => { const sc = document.createElement('script'); sc.src = src; sc.onload = cb; sc.onerror = () => rej(new Error('Could not load online mode. Check your internet.')); document.head.appendChild(sc); };
      const init = () => { try { const app = firebase.apps.find(a => a.name === 'imp') || firebase.initializeApp(CFG, 'imp'); res(app.database()); } catch (e) { rej(e); } };
      if (window.firebase && firebase.database) init(); else add('js/lib/firebase-app-compat.js', () => add('js/lib/firebase-database-compat.js', init));
    });
    dbp.catch(() => { dbp = null; });
    return dbp;
  }
  const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
  const cleanName = v => String(v || '').replace(/\s+/g, ' ').trim().slice(0, 14);

  // session
  let room = null, code = null, isHost = false, D = null, G = {}, lastKey = '', R = null;
  const applied = {}, seenTwist = {}, skip = new Set();
  let closing = false;

  // ================= MENU =================
  function menu(err) {
    const P = X(), S = P.S;
    const root = P.render(
      P.strip(P.backBtn(), '<span>ONLINE</span>') +
      '<h2 class="h">Play<br>online</h2>' +
      '<p class="lede">Everyone uses their own phone. One person hosts, everyone else joins with the code.</p>' +
      '<div class="sec"><span class="n">01</span><span class="t">Your name</span></div>' +
      '<div class="field"><input data-name maxlength="14" placeholder="First name only" autocomplete="off" value="' + P.esc(S.onlineName || '') + '"></div>' +
      '<div class="sec"><span class="n">02</span><span class="t">Join a game</span></div>' +
      '<input class="code-in" data-code maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" spellcheck="false">' +
      '<div style="margin-top:14px"><button class="btn" data-join>Join ' + P.I.arrow + '</button></div>' +
      '<hr class="rule">' +
      '<button class="btn ghost tall" data-host><span>Host a game</span><span class="sub">You pick the case files and settings. Your phone runs the game.</span></button>' +
      '<div class="err" data-err>' + P.esc(err || '') + '</div>' +
      '<p class="small">Only first names go online. Photos stay on the phone they were taken on.</p>'
    );
    const nameEl = root.querySelector('[data-name]'), codeEl = root.querySelector('[data-code]'), errEl = root.querySelector('[data-err]');
    codeEl.addEventListener('input', () => { codeEl.value = codeEl.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); });
    const getName = () => { const n = cleanName(nameEl.value); if (!n) { errEl.textContent = 'Type your name first.'; SFX.lose(); nameEl.focus(); return null; } S.onlineName = n; P.save(); return n; };
    P.on(root, '[data-back]', 'click', () => { SFX.tap(); P.home(); });
    P.on(root, '[data-host]', 'click', async () => {
      const n = getName(); if (!n) return; SFX.stamp(); errEl.textContent = 'Opening a room...';
      try { await host(n); } catch (e) { errEl.textContent = e.message || String(e); }
    });
    P.on(root, '[data-join]', 'click', async () => {
      const n = getName(); if (!n) return;
      const c = codeEl.value; if (c.length !== 4) { errEl.textContent = 'The code is 4 letters.'; SFX.lose(); return; }
      SFX.stamp(); errEl.textContent = 'Joining...';
      try { await join(c, n); } catch (e) { errEl.textContent = e.message || String(e); }
    });
  }

  // ================= CONNECT =================
  async function host(name) {
    const db = await getDb();
    let ref = null, c = null;
    for (let i = 0; i < 8; i++) { c = code4(); ref = db.ref(ROOT + c); const h = (await ref.child('h').once('value')).val(); if (!h || Date.now() - (h.t || 0) > 6 * 3600e3) break; }
    await ref.remove();
    ref.onDisconnect().remove();
    await ref.set({ h: { t: Date.now(), v: VER, id: myId, name }, p: { [myId]: { n: name, t: Date.now() } }, g: JSON.stringify({ ph: 'lobby', n: 0, len: X().S.rules.len, scores: {}, imp: {}, crew: {} }) });
    room = ref; code = c; isHost = true; R = null; skip.clear(); lastKey = '';
    X().S.match = X().newMatch(true); X().save();
    listen();
  }
  async function join(c, name) {
    const db = await getDb();
    const ref = db.ref(ROOT + c);
    const h = (await ref.child('h').once('value')).val();
    if (!h) throw new Error('No game with code ' + c + '. Check the code.');
    if (h.v !== VER) throw new Error('Your friend has a different version. Both of you refresh the page.');
    const p = (await ref.child('p').once('value')).val() || {};
    const ids = Object.keys(p);
    if (!p[myId] && ids.length >= 12) throw new Error('That game is full (12 agents).');
    if (ids.some(id => id !== myId && p[id].n.toLowerCase() === name.toLowerCase())) throw new Error('Someone in that game already has that name. Add a last initial.');
    ref.child('p/' + myId).onDisconnect().remove();
    await ref.child('p/' + myId).set({ n: name, t: p[myId] ? p[myId].t : Date.now() });
    room = ref; code = c; isHost = false; lastKey = '';
    listen();
  }
  function listen() {
    closing = false;
    room.on('value', sn => {
      const v = sn.val();
      if (!v || !v.h) { if (!closing) gone(isHost ? 'Room closed.' : 'The host left the game.'); return; }
      D = v;
      try { G = JSON.parse(v.g || '{}'); } catch (e) { G = {}; }
      if (!isHost && (!v.p || !v.p[myId]) && !closing) { gone('You were removed from the game.'); return; }
      try { if (isHost) hostLogic(); view(); } catch (e) { console.error('online view', e && e.stack || e); }
    });
  }
  function leave(toHome) {
    closing = true;
    try {
      if (room) {
        room.off();
        if (isHost) { room.remove(); room.onDisconnect().cancel(); }
        else { room.child('p/' + myId).remove(); room.child('p/' + myId).onDisconnect().cancel(); }
      }
    } catch (e) { }
    room = null; D = null; G = {}; R = null;
    if (toHome !== false) X().home();
  }
  function gone(msg) {
    closing = true; try { room && room.off(); } catch (e) { }
    room = null;
    const P = X();
    const root = P.render(P.strip('<span>ONLINE</span>', '') + '<div class="verdict"><span class="stamp big thud ink">Disconnected</span><p class="line">' + P.esc(msg) + '</p></div><div style="margin-top:24px"><button class="btn" data-go>OK ' + P.I.arrow + '</button></div>');
    P.on(root, '[data-go]', 'click', () => { SFX.tap(); P.home(); });
  }

  // ================= HELPERS =================
  const playersNow = () => Object.keys(D.p || {}).map(id => ({ id, name: D.p[id].n, t: D.p[id].t || 0 })).sort((a, b) => a.t - b.t);
  const myIdx = () => (G.players || []).findIndex(p => p.id === myId);
  const names = () => (G.players || []).map(p => p.name);
  const sub = (k) => (D[k] && G.cn && D[k][G.cn]) || {};
  function setG(patch) {
    const next = Object.assign({}, G, patch), str = JSON.stringify(next);
    if (str === D.g) return;
    G = next; D.g = str;
    room.child('g').set(str);
  }
  // a round-shaped object for the shared screens (lineup, verdict, results)
  function rObj() {
    const rv = G.rv || {}, ps = names();
    const clues = {}, cs = sub('c');
    Object.keys(cs).forEach(lap => Object.keys(cs[lap] || {}).forEach(pid => { const i = (G.players || []).findIndex(p => p.id === pid); if (i >= 0) clues[lap + ':' + i] = cs[lap][pid]; }));
    return {
      players: ps, imps: rv.imps || [], word: rv.word, decoy: rv.decoy, hint: rv.hint, twist: rv.twist, mult: G.mult || 1, noCat: G.noCat,
      cat: { id: rv.catId, name: rv.catName, words: rv.catWords || [] }, cats: rv.cats || [], accused: G.accused, lap: G.lap || 1, clues
    };
  }
  function waitList(ids) {
    const P = X();
    if (!ids.length) return '';
    return '<div class="waiting" data-wait>Waiting for ' + ids.map(id => { const p = (G.players || []).find(x => x.id === id); return '<b>' + P.esc(p ? p.name : '?') + '</b>' + (isHost && id !== myId ? ' <button class="kick" data-skip="' + id + '">skip</button>' : ''); }).join(', ') + '</div>';
  }
  function bindSkip(root) { X().on(root, '[data-skip]', 'click', (e, el) => { SFX.tap(); skip.add(el.dataset.skip); hostLogic(); view(true); }); }
  const head = right => X().strip('<span><span class="live-dot"></span>ROOM <b>' + code + '</b></span>', '<span>' + (right || '') + '</span>');

  // ================= HOST LOGIC =================
  function hostLogic() {
    if (!G.ph) return;
    const ps = G.players || [], cn = G.cn;
    const active = p => D.p && D.p[p.id] && !skip.has(p.id);
    if (G.ph === 'reveal') {
      const seen = sub('r');
      if (ps.every(p => seen[p.id] || !active(p))) setG({ ph: 'clue', spk: 0 });
    } else if (G.ph === 'clue' && G.board && G.spk < ps.length) {
      const p = ps[G.order[G.spk]], cl = (sub('c')[G.lap] || {})[p.id];
      if (cl || !active(p)) setG({ spk: G.spk + 1 });
    } else if (G.ph === 'vote') {
      const vs = sub('v');
      if (ps.every(p => vs[p.id] != null || !active(p))) {
        const votes = ps.map(p => vs[p.id]).filter(v => v != null);
        if (!votes.length) return;
        const { t, top } = X().tallyOf(votes);
        if (top.length > 1) setG({ ph: 'tie', tally: t, tied: top });
        else accuse(top[0], t);
      }
    } else if (G.ph === 'verdict' && G.needsGuess && cn) {
      const q = D.q && D.q[cn];
      if (q && R) { const ok = q.w === R.word && q.c === R.cat.id; finish(ok ? 'steal' : 'crew', { ok, w: q.w }); }
    }
  }
  function newCase() {
    const P = X(), S = P.S;
    const ps = playersNow().map(p => ({ id: p.id, name: p.name }));
    if (ps.length < 3) return P.toast('Need at least 3 agents in the room');
    if (!S.picked.length) return P.toast('Pick at least one case file');
    skip.clear();
    const n = G.ph === 'lobby' || G.ph === 'final' ? 0 : (G.n || 0);
    R = P.makeRound(ps.map(p => p.name), S.rules, n);
    const cn = 'k' + Date.now().toString(36);
    const up = { r: null, c: null, v: null, q: null, s: {} };
    ps.forEach((p, i) => { up.s[p.id] = JSON.stringify(P.envelopeFor(R, i)); });
    const fresh = G.ph === 'lobby' || G.ph === 'final';
    const g = {
      ph: 'reveal', cn, n, len: fresh ? S.rules.len : G.len, players: ps, order: R.order, lap: 1, spk: 0,
      board: S.rules.board === 'on', timer: R.timer, tEnd: 0, noCat: R.noCat, catName: R.noCat ? null : R.cat.name,
      twist: R.twist && !P.TWISTS[R.twist].secret ? R.twist : null, mult: R.mult,
      scores: fresh ? {} : (G.scores || {}), imp: fresh ? {} : (G.imp || {}), crew: fresh ? {} : (G.crew || {})
    };
    up.g = JSON.stringify(g);
    G = g; D.g = up.g;
    room.update(up);
  }
  function accuse(idx, tally) {
    R.accused = idx;
    const v = X().verdictView(R);
    const blind = R.hint === 'none' || R.noCat;
    const rv = { imps: R.imps, word: R.word, decoy: R.decoy, hint: R.hint, twist: R.twist, catName: R.cat.name, catId: R.cat.id, catWords: R.cat.words,
      cats: v.needsGuess && blind ? R.cats.map(c => ({ id: c.id, name: c.name, tag: c.tag, words: c.words, lab: !!c.lab })) : [] };
    setG({ ph: 'verdict', accused: idx, tally: tally || G.tally || null, rv, needsGuess: !!v.needsGuess, outcome: v.outcome || null });
  }
  function finish(outcome, guess) {
    const P = X();
    R.accused = G.accused;
    const gains = P.scoreCase(R, outcome);
    const scores = Object.assign({}, G.scores), imp = Object.assign({}, G.imp), crew = Object.assign({}, G.crew);
    R.players.forEach((p, i) => { scores[p] = (scores[p] || 0) + gains[i]; if (R.imps.includes(i)) imp[p] = (imp[p] || 0) + gains[i]; else crew[p] = (crew[p] || 0) + gains[i]; });
    setG({ ph: 'results', outcome, gains, guess: guess || null, n: (G.n || 0) + 1, scores, imp, crew });
  }

  // ================= VIEW =================
  function view(force) {
    if (!D) return;
    const mi = myIdx();
    const voted = sub('v')[myId] != null, seen = !!sub('r')[myId], guessed = !!(D.q && G.cn && D.q[G.cn]);
    const key = [G.ph, G.cn, G.lap, G.ph === 'clue' ? G.spk : '', G.tEnd, voted, seen, G.accused, (G.tied || []).join(), seenTwist[G.cn] ? 1 : 0, guessed, G.ph === 'lobby' ? JSON.stringify(D.p) : ''].join('|');
    if (key === lastKey && !force) {
      // only refresh the "waiting for" line
      const w = document.querySelector('[data-wait]'), ps = G.players || [];
      if (w) {
        let ids = [];
        if (G.ph === 'reveal') { const s = sub('r'); ids = ps.filter(p => !s[p.id] && !skip.has(p.id)).map(p => p.id); }
        if (G.ph === 'vote') { const s = sub('v'); ids = ps.filter(p => s[p.id] == null && !skip.has(p.id)).map(p => p.id); }
        const tmp = document.createElement('div'); tmp.innerHTML = waitList(ids);
        w.replaceWith(tmp.firstChild || document.createElement('span'));
        bindSkip(document);
      }
      return;
    }
    lastKey = key;
    if (G.ph === 'lobby') return lobby();
    if (G.ph !== 'final' && mi < 0) return spectate();
    if (G.ph === 'reveal') return reveal(mi, seen);
    if (G.ph === 'clue') return clue(mi);
    if (G.ph === 'vote') return vote(mi, voted);
    if (G.ph === 'tie') return tie();
    if (G.ph === 'verdict') return verdict(mi, guessed);
    if (G.ph === 'results') return results();
    if (G.ph === 'final') return final();
  }
  function back() { lastKey = ''; view(true); }

  function lobby() {
    const P = X(), S = P.S, ps = playersNow();
    if (S.rules.imp > P.maxImp(ps.length)) S.rules.imp = P.maxImp(ps.length);
    const list = '<ul class="lobby">' + ps.map((p, k) => '<li>' + P.thumb(p.name) + '<span class="nm">' + P.esc(p.name) + '</span>' + (D.h.id === p.id ? '<span class="tag">HOST</span>' : '') + (p.id === myId && D.h.id !== p.id ? '<span class="tag">YOU</span>' : '') + (isHost && p.id !== myId ? '<button class="kick" data-kick="' + p.id + '">remove</button>' : '') + '</li>').join('') + '</ul>';
    if (!isHost) {
      const root = P.render(head('LOBBY') +
        '<div class="kicker center" style="margin-top:10px">Room code</div><div class="code-big">' + code + '</div>' +
        '<div class="sec"><span class="n">' + P.pad(ps.length) + '</span><span class="t">Agents in the room</span></div>' + list +
        '<div class="waiting" style="margin-top:20px">Waiting for <b>' + P.esc(D.h.name) + '</b> to start the game.</div>' +
        '<div style="margin-top:24px"><button class="btn ghost" data-leave>Leave</button></div>');
      P.on(root, '[data-leave]', 'click', () => { SFX.tap(); leave(); });
      return;
    }
    const rer = () => { lastKey = ''; lobby(); };
    const root = P.render(head('<span class="strip-r"><span>HOSTING</span>' + P.gearBtn() + '</span>') +
      '<div class="kicker center" style="margin-top:6px">Tell everyone to join with</div><div class="code-big">' + code + '</div>' +
      '<div class="small center">Play online on the home screen, then type the code.</div>' +
      '<div class="sec"><span class="n">01</span><span class="t">Agents in the room</span><span class="r">' + ps.length + ' / 12</span></div>' + list +
      (ps.length < 3 ? '<div class="hint">Need at least 3 agents to start.</div>' : '') +
      P.settingsBar(() => ps.length, true, 'Start the game', '<div class="center" style="margin-top:10px"><button class="small" data-leave style="border-bottom:1px solid">Close the room</button></div>') +
      P.caseFilesHtml('02'));
    P.bindCaseFiles(root, rer, 'online');
    P.bindSettingsBar(root, () => playersNow().length, rer, true);
    P.on(root, '[data-kick]', 'click', (e, el) => { SFX.tap(); room.child('p/' + el.dataset.kick).remove(); });
    P.on(root, '[data-leave]', 'click', () => { if (confirm('Close the room for everyone?')) { SFX.tap(); leave(); } });
    P.on(root, '[data-start]', 'click', () => {
      const err = root.querySelector('[data-err]');
      if (playersNow().length < 3) { err.textContent = 'Need at least 3 agents in the room.'; SFX.lose(); return; }
      if (!S.picked.length) { err.textContent = 'Pick at least one case file.'; SFX.lose(); return; }
      SFX.stamp(); S.match = P.newMatch(true); P.save(); newCase();
    });
  }
  function spectate() {
    const P = X();
    const root = P.render(head('') + '<div class="verdict"><span class="stamp big thud blue">In the lobby</span><p class="line">A case is already going. You\'re in for the next one.</p></div><div style="margin-top:24px"><button class="btn ghost" data-leave>Leave</button></div>');
    P.on(root, '[data-leave]', 'click', () => { SFX.tap(); leave(); });
  }
  function reveal(mi, seen) {
    const P = X(), ps = G.players, me = ps[mi];
    if (G.twist && !seenTwist[G.cn]) {
      const t = P.TWISTS[G.twist];
      const root = P.render(head('BULLETIN') +
        '<div class="verdict"><div class="was">Breaking news</div><span class="stamp big thud">Twist</span><div class="who" style="font-size:clamp(30px,10vw,46px)">' + t.name + '</div><p class="line">' + t.desc + '</p></div>' +
        '<div style="margin-top:26px"><button class="btn red" data-go>Got it ' + P.I.arrow + '</button></div>');
      SFX.sting();
      P.on(root, '[data-go]', 'click', () => { SFX.tap(); seenTwist[G.cn] = 1; view(true); });
      return;
    }
    const waitIds = () => { const s = sub('r'); return ps.filter(p => !s[p.id] && !skip.has(p.id)).map(p => p.id); };
    if (seen) {
      const root = P.render(head('BRIEFING') + '<div class="verdict"><span class="stamp big thud ink">Briefed</span><p class="line">Keep your word to yourself. The clue round starts when everyone has looked.</p></div>' + waitList(waitIds()));
      bindSkip(root); return;
    }
    let ev = {}; try { ev = JSON.parse((D.s || {})[myId] || '{}'); } catch (e) { }
    const root = P.render(head('CASE ' + ((G.n || 0) + 1) + (G.len ? ' / ' + G.len : '')) +
      '<div class="pass-to"><span class="kicker" style="display:block">Your envelope,</span><span class="marker">' + P.esc(me.name) + '</span></div>' +
      P.envelopeHtml(me.name, ev.html || '<span class="what">Loading...</span>') +
      '<div class="below-env" data-below><div class="small center" style="width:100%">Hold the seal. Don\'t let anyone see your screen.</div></div>');
    P.bindEnvelope(root, !!ev.imp, () => {
      const below = root.querySelector('[data-below]');
      below.innerHTML = '<button class="btn" data-next>Got it ' + P.I.arrow + '</button>';
      below.querySelector('[data-next]').addEventListener('click', () => { SFX.tap(); room.child('r/' + G.cn + '/' + myId).set(true); });
    });
  }
  function clue(mi) {
    const P = X(), ps = G.players, cs = sub('c')[G.lap] || {};
    const fmt = s => Math.floor(s / 60) + ':' + P.pad(s % 60);
    const spkIdx = G.board && G.spk < ps.length ? G.order[G.spk] : -1, myTurn = spkIdx === mi;
    const done = !G.board || G.spk >= ps.length;
    const r = rObj();
    const rows = G.order.map((pi, k) => {
      const p = ps[pi], c = cs[p.id], prev = [];
      for (let l = 1; l < G.lap; l++) { const pc = (sub('c')[l] || {})[p.id]; if (pc) prev.push(pc); }
      return '<div class="clue-row' + (pi === spkIdx ? ' now' : '') + '">' + P.thumb(p.name) + '<span class="nm">' + P.esc(p.name) + (prev.length ? '<span class="prev" style="display:block;font-family:Plex,monospace;font-size:10.5px;color:var(--ink2)">' + prev.map(P.esc).join(' / ') + '</span>' : '') + '</span>' +
        (G.board ? (c ? '<span class="cl">' + P.esc(c) + '</span>' : '<span class="cl wait">' + (pi === spkIdx ? 'thinking...' : k === 0 && G.spk === 0 ? 'starts' : '') + '</span>') : (k === 0 ? '<span class="stamp blue" style="font-size:10px;padding:2px 6px 1px;border-width:2px">Starts</span>' : '')) + '</div>';
    }).join('');
    const root = P.render(head('LAP ' + G.lap + (G.mult > 1 ? ' &middot; x2' : '')) +
      '<h2 class="h">Inter&shy;rogation</h2>' +
      '<p class="lede">' + (G.board ? 'Each agent types <b>one word</b> about the secret word on their phone, in this order.' : 'Go in this order. Say <b>one word</b> about the secret word out loud.') + ' Category: <span class="hl">' + (G.noCat || !G.catName ? 'CLASSIFIED' : P.esc(G.catName)) + '</span></p>' +
      (G.timer ? '<div class="timer" data-timer><span class="t" data-t>' + fmt(G.timer) + '</span><div class="bar"><i data-bar style="width:100%"></i></div>' + (isHost ? '<button class="tb" data-tt aria-label="Start timer">' + P.I.play + '</button>' : '') + '</div>' : '') +
      (myTurn ? '<div class="sec"><span class="n">!</span><span class="t">Your turn</span></div><form class="field" data-cf><input data-ci maxlength="24" placeholder="Your one-word clue" autocomplete="off" enterkeyhint="send"><button class="add" aria-label="Send">' + P.I.send + '</button></form>' : '') +
      '<div class="clue-board">' + rows + '</div>' +
      (isHost ? '<div class="row" style="margin-top:20px"><button class="btn ghost" data-lap>' + P.I.reset + 'Another lap</button></div>' +
        (spkIdx >= 0 && spkIdx !== mi ? '<div class="center" style="margin-top:10px"><button class="small" data-skipspk style="border-bottom:1px solid">Skip ' + P.esc(ps[spkIdx].name) + '</button></div>' : '') +
        '<div style="margin-top:14px"><button class="btn red" data-vote>Call the vote ' + P.I.arrow + '</button></div>'
        : (done ? '<div class="waiting">Waiting for <b>' + P.esc(D.h.name) + '</b> to call the vote or start another lap.</div>' : ''))
    );
    if (myTurn) {
      const f = root.querySelector('[data-cf]'), inp = root.querySelector('[data-ci]');
      setTimeout(() => inp.focus(), 50);
      f.addEventListener('submit', e => {
        e.preventDefault(); const v = inp.value.replace(/\s+/g, ' ').trim(); if (!v) return;
        if (window.AI && AI.BAD.test(v)) return P.toast('Keep it game night friendly');
        SFX.stamp(); room.child('c/' + G.cn + '/' + G.lap + '/' + myId).set(v.slice(0, 24));
      });
    }
    if (isHost) {
      P.on(root, '[data-lap]', 'click', () => { SFX.paper(); const order = G.order.slice(); order.push(order.shift()); setG({ lap: G.lap + 1, order, spk: 0, tEnd: 0 }); });
      P.on(root, '[data-vote]', 'click', () => { SFX.stamp(); setG({ ph: 'vote', tEnd: 0 }); });
      P.on(root, '[data-skipspk]', 'click', () => { SFX.tap(); setG({ spk: G.spk + 1 }); });
      P.on(root, '[data-tt]', 'click', () => { SFX.tap(); setG({ tEnd: Date.now() + G.timer * 1000 }); });
    }
    if (G.timer && G.tEnd) {
      const tEl = root.querySelector('[data-t]'), bar = root.querySelector('[data-bar]'), box = root.querySelector('[data-timer]');
      let lastS = -1;
      const tick = () => {
        const left = Math.max(0, Math.ceil((G.tEnd - Date.now()) / 1000));
        tEl.textContent = left ? fmt(left) : 'TIME'; bar.style.width = (left / G.timer * 100) + '%'; box.classList.toggle('low', left <= 10);
        if (left !== lastS) { if (left <= 5 && left > 0) SFX.tick(); if (left === 0 && lastS > 0) { SFX.alarm(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } lastS = left; }
        if (!left) P.stopTimer();
      };
      tick(); P.timer = setInterval(tick, 250);
    }
  }
  function vote(mi, voted) {
    const P = X(), ps = G.players, r = rObj();
    const waitIds = () => { const s = sub('v'); return ps.filter(p => s[p.id] == null && !skip.has(p.id)).map(p => p.id); };
    if (voted) {
      const root = P.render(head('VOTING') + '<div class="verdict"><span class="stamp big thud ink">Vote locked</span><p class="line">The truth comes out when everyone has voted.</p></div>' + waitList(waitIds()));
      bindSkip(root); return;
    }
    let sel = null;
    const root = P.render(head('VOTING') +
      '<h2 class="h">Who\'s the<br>imposter?</h2><p class="lede">Tap your suspect. Nobody sees your vote.</p>' +
      P.lineupFor(r, ps.map((_, i) => i), { me: mi }) +
      '<div style="margin-top:20px"><button class="btn red" data-lock disabled>Lock it in</button></div>');
    const lock = root.querySelector('[data-lock]');
    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mug]'); if (!m) return;
      sel = +m.dataset.mug; root.querySelectorAll('.mug').forEach(x => x.classList.toggle('on', +x.dataset.mug === sel));
      lock.disabled = false; SFX.tap();
    });
    lock.addEventListener('click', () => { SFX.stamp(); room.child('v/' + G.cn + '/' + myId).set(sel); });
  }
  function tie() {
    const P = X(), r = rObj();
    if (!isHost) {
      P.render(head('TIEBREAK') + '<h2 class="h">Hung<br>jury</h2><p class="lede">It\'s a tie. Talk it out. <b>' + P.esc(D.h.name) + '</b> taps who the group picks.</p>' + P.lineupFor(r, G.tied, { tally: G.tally }));
      return;
    }
    let sel = null;
    const root = P.render(head('TIEBREAK') + '<h2 class="h">Hung<br>jury</h2><p class="lede">It\'s a tie. Talk it out, then tap who the group picks.</p>' +
      P.lineupFor(r, G.tied, { tally: G.tally }) + '<div style="margin-top:20px"><button class="btn red" data-lock disabled>Accuse</button></div>');
    const lock = root.querySelector('[data-lock]');
    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mug]'); if (!m) return;
      sel = +m.dataset.mug; root.querySelectorAll('.mug').forEach(x => x.classList.toggle('on', +x.dataset.mug === sel));
      lock.disabled = false; SFX.tap();
    });
    lock.addEventListener('click', () => { SFX.stamp(); accuse(sel, G.tally); });
  }
  function verdict(mi, guessed) {
    const P = X(), r = rObj(), a = G.accused, cn = G.cn;
    const root = P.render(head('VERDICT') +
      '<div class="verdict"><div class="was">The accused</div>' + (P.photo(r.players[a]) ? '<div style="margin-top:10px">' + P.polaroid(r.players[a], 'big') + '</div>' : '') + '<div class="who">' + P.esc(r.players[a]) + '</div><div class="drum"><span class="dots">. . .</span></div></div>');
    SFX.paper();
    setTimeout(() => {
      if (!root.isConnected || G.cn !== cn) return;
      const v = P.verdictView(r);
      let tail = '';
      if (v.needsGuess) {
        if (mi === a) tail = guessed ? '<div class="waiting">Checking your guess...</div>' : '<button class="btn red" data-guess>Last chance ' + P.I.arrow + '</button>';
        else tail = '<div class="waiting"><b>' + P.esc(r.players[a]) + '</b> is guessing the word on their phone...</div>';
      } else tail = isHost ? '<button class="btn" data-res>See the scores ' + P.I.arrow + '</button>' : '<div class="waiting">Waiting for <b>' + P.esc(D.h.name) + '</b>...</div>';
      root.innerHTML = root.innerHTML.replace(/<div class="verdict">[\s\S]*$/, '') + v.html + '<div style="margin-top:24px">' + tail + '</div>';
      SFX.stamp(); setTimeout(() => (v.outcome === 'crew' || v.needsGuess) ? SFX.win() : SFX.lose(), 250);
      if (navigator.vibrate) navigator.vibrate(60);
      P.on(root, '[data-res]', 'click', () => { SFX.tap(); finish(G.outcome); });
      P.on(root, '[data-guess]', 'click', () => { SFX.tap(); guessScreen(r); });
    }, lastKeyHadVerdict() ? 0 : 1700);
  }
  let verdictShown = '';
  function lastKeyHadVerdict() { const k = G.cn + ':' + G.accused; const had = verdictShown === k; verdictShown = k; return had; }
  function guessScreen(r) {
    const P = X(), blind = r.hint === 'none' || r.noCat;
    const root = P.render(head('LAST CHANCE') +
      '<h2 class="h">Name the<br>word</h2><p class="lede">Everyone heard the clues. One guess.' + (blind ? '' : ' Category: <span class="hl">' + P.esc(r.cat.name) + '</span>') + '</p>' +
      '<div data-pick></div><div data-out></div>');
    if (blind && !r.cats.length) r.cats = [r.cat];
    P.guessPicker(root, r, (cid, w) => { room.child('q/' + G.cn).set({ c: cid, w }); });
  }
  function results() {
    const P = X(), S = P.S, r = rObj();
    if (!applied[G.cn]) {
      applied[G.cn] = 1;
      if (!S.match || !S.match.online || G.n === 1) S.match = P.newMatch(true);
      P.applyCase(r, G.outcome, G.gains);
    }
    Object.assign(S.match, { len: G.len, n: G.n, scores: G.scores, imp: G.imp, crew: G.crew, done: false, online: true }); P.save();
    const v = P.resultsView(r, G.outcome, G.gains);
    const over = G.len && G.n >= G.len;
    const root = P.render(v.html + (G.guess ? P.guessResultHtml(r, G.guess.ok) : '') +
      '<div class="stack" style="margin-top:22px">' +
      (isHost ? (over ? '<button class="btn red" data-win>' + P.I.crown + 'Reveal the winner</button>'
        : '<button class="btn" data-next>Next case' + (G.len ? ' (' + (G.n + 1) + ' of ' + G.len + ')' : '') + ' ' + P.I.arrow + '</button>' + (G.len ? '' : '<button class="btn ghost" data-win>' + P.I.crown + 'End game + crown a winner</button>'))
        : '<div class="waiting">Waiting for <b>' + P.esc(D.h.name) + '</b> to start the next case.</div>') +
      '<button class="btn ghost" data-leave>' + (isHost ? 'End game + close room' : 'Leave') + '</button></div>');
    P.on(root, '[data-next]', 'click', () => { SFX.stamp(); newCase(); });
    P.on(root, '[data-win]', 'click', () => { SFX.stamp(); setG({ ph: 'final' }); });
    P.on(root, '[data-leave]', 'click', () => { if (!isHost || confirm('Close the room for everyone?')) { SFX.tap(); leave(); } });
  }
  function final() {
    const P = X(), S = P.S;
    if (!S.match || !S.match.online) S.match = P.newMatch(true);
    Object.assign(S.match, { len: G.len, n: G.n, scores: G.scores || {}, imp: G.imp || {}, crew: G.crew || {}, online: true });
    P.winner(names(), {
      again: isHost ? () => { setG({ ph: 'lobby', n: 0, scores: {}, imp: {}, crew: {} }); } : null,
      setup: null, home: () => leave()
    });
  }

  return { menu, back, leave, get state() { return { code, isHost, G, D }; } };
})();
