// The Lab's brain. Uses the free Pollinations text API (no key, works from a static page).
// Everything the player types here goes to that service, so the UI tells them not to type personal info.
window.AI = (function () {
  const URL = 'https://text.pollinations.ai/openai';

  const SYSTEM = [
    'You are "the Lab", the category builder inside a party word game called Imposter. Players are kids and teens (around 10-15).',
    'In Imposter everyone gets a secret word from a category except the imposter. Players give one-word clues, so words must be well known and easy to give clues about.',
    'The player tells you things they like or a theme. You build a category from it.',
    'Rules for categories:',
    '- 24 to 32 words. Each word or name is 1 to 4 words long. No duplicates. Use proper capitalization.',
    '- Concrete, well known things: names, places, objects, characters, teams, foods. Not vague ideas.',
    '- Pick the MOST famous, recognizable ones a 13-year-old would know first. Skip obscure picks unless they ask for harder or deeper cuts.',
    '- If they mix several things (like "basketball and pizza"), you can make one mixed category or pick the best fit, and say what you did.',
    '- Real people are fine only if they are famous public figures (athletes, musicians, actors). Never use private people, classmates, or anyone named only by a first name.',
    '- Family friendly only: nothing sexual, no drugs, alcohol, vaping or gambling, no gore or real tragedies, no swearing, no slurs, nothing mean about real people.',
    '- If a request breaks these rules, set "category" to null and kindly suggest a different idea in one sentence.',
    '- If a current draft is given and they ask for changes (add more, harder, easier, remove things, rename), return the FULL updated category.',
    'Your "reply" is 1 or 2 short casual sentences, like a friendly teammate. No emojis. Do not list the words in the reply.',
    'Answer with ONLY a JSON object and nothing else, exactly this shape:',
    '{"reply": "text", "category": {"name": "Short Name", "words": ["...", "..."]}}',
    'or {"reply": "text", "category": null} when you are just chatting or refusing.'
  ].join('\n');

  // Last line of defense in case the model slips. Whole-word, case-insensitive.
  const BAD = /\b(sex\w*|porn\w*|nude\w*|naked|boob\w*|weed|cocaine|heroin|meth|vape\w*|beer|vodka|whiskey|tequila|drunk|casino|gambl\w*|f+u+c+k\w*|shit\w*|bitch\w*|damn|nazi\w*|hitler|kill\w*|murder\w*|suicide|gore|blood\w*)\b/i;
  // "Murder Mystery 2" is a real kid game; let a few known safe names through.
  const OK = /^(murder mystery 2|blood moon|kill bill)$/i;

  function clean(cat) {
    if (!cat || !Array.isArray(cat.words)) return null;
    const seen = new Set(), words = [];
    for (let w of cat.words) {
      if (typeof w !== 'string') continue;
      w = w.replace(/\s+/g, ' ').replace(/^[\s"'\-*\d.]+|[\s"'.,]+$/g, '').trim();
      if (!w || w.length > 40) continue;
      if (BAD.test(w) && !OK.test(w)) continue;
      const k = w.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k); words.push(w);
    }
    let name = String(cat.name || 'Lab File').replace(/\s+/g, ' ').trim().slice(0, 28);
    if (BAD.test(name)) name = 'Lab File';
    return words.length >= 6 ? { name, words: words.slice(0, 40) } : null;
  }

  function parse(text) {
    if (!text) throw new Error('empty');
    text = String(text).replace(/```(json)?/g, '');
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    if (a < 0 || b < a) return { reply: text.trim().slice(0, 300), category: null };
    const obj = JSON.parse(text.slice(a, b + 1));
    let reply = String(obj.reply || '').trim().slice(0, 400);
    if (BAD.test(reply)) reply = "Let's keep it game night friendly. Try a different theme?";
    return { reply, category: clean(obj.category) };
  }

  async function call(messages, ms) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(URL, {
        method: 'POST', signal: ctl.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ model: 'openai', messages, temperature: 0.8, private: true, referrer: 'imposter-game' })
      });
      if (r.status === 429 || r.status === 402) {
        let wait = 45;
        try { const j = await r.json(); const m = /retry after (\d+)/i.exec(JSON.stringify(j)); if (m) wait = +m[1]; } catch (e) {}
        const err = new Error('busy'); err.wait = wait; throw err;
      }
      if (!r.ok) throw new Error('http ' + r.status);
      localStorage.setItem('imposter_ai_last', String(Date.now()));
      const j = await r.json();
      return j && j.choices && j.choices[0] && j.choices[0].message ? j.choices[0].message.content : '';
    } finally { clearTimeout(t); }
  }

  // history: [{role:'user'|'assistant', content}], draft: {name, words} | null
  async function ask(history, draft) {
    const msgs = [{ role: 'system', content: SYSTEM }];
    if (draft) msgs.push({ role: 'system', content: 'Current draft: ' + JSON.stringify({ name: draft.name, words: draft.words }) });
    history.slice(-10).forEach(m => msgs.push({ role: m.role, content: m.content.slice(0, 600) }));
    let last;
    for (let i = 0; i < 2; i++) {
      try { return parse(await call(msgs, 40000)); }
      catch (e) { last = e; if (e.message === 'busy') throw e; }
    }
    throw last;
  }
  // The free tier allows 1 reply every ~45s per device. Seconds left before the next one is allowed.
  function cooldown() {
    const t = +localStorage.getItem('imposter_ai_last') || 0;
    return Math.max(0, Math.ceil(46 - (Date.now() - t) / 1000));
  }

  return { ask, clean, cooldown, BAD };
})();
