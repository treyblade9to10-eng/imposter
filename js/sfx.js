// Tiny synth sounds. No files. Muted state lives in localStorage.
window.SFX = (function () {
  let ctx = null, on = localStorage.getItem('imposter_mute') !== '1';
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  // iPhones only let web audio start inside a real tap (touchend/click, NOT touchstart/pointerdown),
  // and it can get "interrupted" after the app was in the background. Play a silent blip on every
  // real tap until the audio is running.
  function unlockNow() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    const c = ac(); if (!c) return;
    try { const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(0); } catch (e) {}
  }
  ['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (!ctx || ctx.state !== 'running') unlockNow(); }, true));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} } });
  function noise(dur, freq, q, vol, type) {
    const c = ac(); if (!c || !on) return;
    const len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start();
  }
  function tone(freq, dur, vol, type, slide) {
    const c = ac(); if (!c || !on) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .02);
  }
  return {
    get on() { return on; },
    toggle() { on = !on; localStorage.setItem('imposter_mute', on ? '0' : '1'); if (on) this.tap(); return on; },
    unlock() { unlockNow(); },
    get state() { return ctx ? ctx.state : 'none'; },
    tap() { noise(.03, 2400, 1.2, .25); },
    type() { noise(.018, 3800, 2, .12); },
    paper() { noise(.28, 1400, .6, .35, 'highpass'); },
    stamp() { tone(120, .16, .5, 'sine', 50); noise(.12, 600, .8, .7, 'lowpass'); },
    tick() { tone(1800, .05, .12, 'square'); },
    alarm() { tone(660, .18, .26, 'square'); setTimeout(() => tone(520, .3, .26, 'square'), 200); },
    sting() { tone(196, .5, .3, 'sawtooth', 98); setTimeout(() => tone(233, .7, .26, 'sawtooth', 116), 140); },
    win() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .22, .24, 'triangle'), i * 90)); },
    lose() { [392, 330, 262].forEach((f, i) => setTimeout(() => tone(f, .3, .24, 'triangle'), i * 130)); }
  };
})();
