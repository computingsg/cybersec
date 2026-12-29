// Draws the cover of the teachers' guide: a page of news in code, and a keyhole of light that turns part of it into plain words.
// The code is real. Every letter outside the keyhole is moved forward by three, as in the activity "Crack the cipher".
// Sizes are in millimetres on an A4 page.
const W = 210, CELL = 5, ROW = 7.6, X = 105, Y = 159, R = 56; // the keyhole's round part has its middle at X, Y
const STEM = { top: Y + 48, end: Y + 98, a: 16, b: 31 };
const NEWS = `A bank closes its website over the holidays. How the thieves got in is not known yet. A platform for schools goes dark a week before exams.
A toy remembers what children tell it, and strangers could have read every word. A game helper steals passwords while it promises to help.
The headline says one thing and the police account says another. Read both. Look for the words that support each claim. A number can be wrong. A voice can be copied. A perfect message can still be a trick.
Say what you know, say what you do not know, and say how you will find out. Stop, leave it and tell someone. Mend the weak spot before the storm comes. Keep a spare copy somewhere else and try to restore it.
Ask before you share a picture of a friend. Thank the person who speaks up. Nobody is foolish for being tricked. Good defenders are curious, careful and kind. The news will change tomorrow, and the questions will still work.`
  .toUpperCase().replace(/\s+/g, ' ').trim().split(' ');
const code = s => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 62) % 26 + 65));

// How far a point lies outside the keyhole. Zero or less is inside.
const outside = (x, y) => {
  const half = STEM.a + (STEM.b - STEM.a) * (y - STEM.top) / (STEM.end - STEM.top);
  const round = Math.hypot(x - X, y - Y) - R, stem = Math.max(Math.abs(x - X) - half, STEM.top - y, y - STEM.end);
  return Math.min(round, stem);
};
const mix = (a, b, t) => '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');

module.exports = (questions, routine) => {
  let at = 0;
  const next = () => NEWS[at++ % NEWS.length];
  // Words that fill n places from the left, and words that fill n places and end at the right. The page edge may cut a word.
  const from = n => { let s = ''; while (s.length < n) s += next() + ' '; return s.slice(0, n); };
  const upTo = n => { let s = ''; while (s.length < n) s += (s && ' ') + next(); return s.slice(-n); };
  const plain = new Map([...questions.map((q, i) => [(i - 2) * 2, q]), ...routine.map((w, i) => [i + 8, w])]);
  let hidden = '', shown = '';
  const put = (s, x, y) => [...code(s)].map((c, i) => {
    const cx = x + i * CELL, near = Math.max(0, 1 - outside(cx, y) / 42) ** 1.8;
    const fade = Math.min(1, Math.max(0, (y - 84) / 34)) * Math.min(1, Math.max(0, (266 - y) / 24));
    return c === ' ' || fade < .05 ? '' : `<text x="${cx.toFixed(1)}" y="${(y + 2.4).toFixed(1)}" fill="${mix([111, 163, 224], [255, 226, 122], near)}" fill-opacity="${((.3 + .6 * near) * fade).toFixed(2)}">${c}</text>`;
  }).join('');
  for (let k = -9; k <= 14; k++) {
    const y = Y + k * ROW, all = Array.from({ length: W / CELL }, (_, i) => CELL / 2 + i * CELL), free = x => [-3, 0, 3].every(e => outside(x, y + e) > 4);
    const left = all.filter(x => x < X && free(x)), right = all.filter(x => x > X && free(x));
    if (left.length + right.length === all.length) hidden += put(from(all.length), all[0], y);
    else hidden += put(upTo(left.length), left[0], y) + put(from(right.length), right[0], y);
    if (plain.has(k)) shown += `<text x="${X}" y="${(y + 2.5).toFixed(1)}">${plain.get(k).toUpperCase()}</text>`;
  }
  const s = Math.sqrt(R * R - STEM.a * STEM.a);
  const hole = `M${X - STEM.a} ${Y + s}A${R} ${R} 0 1 1 ${X + STEM.a} ${Y + s}L${X + STEM.b} ${STEM.end - 3}Q${X + STEM.b + .6} ${STEM.end} ${X + STEM.b - 3} ${STEM.end}H${X - STEM.b + 3}Q${X - STEM.b - .6} ${STEM.end} ${X - STEM.b} ${STEM.end - 3}Z`;
  return `<svg class="art" viewBox="0 0 210 297" aria-hidden="true"><defs>
<radialGradient id="cv-glow" gradientUnits="userSpaceOnUse" cx="${X}" cy="${Y + 12}" r="135"><stop offset="0" stop-color="#2a6cb4"/><stop offset=".5" stop-color="#123c78"/><stop offset="1" stop-color="#0a2148"/></radialGradient>
<radialGradient id="cv-light" gradientUnits="userSpaceOnUse" cx="${X}" cy="${Y - 8}" r="110"><stop offset="0" stop-color="#ffe873"/><stop offset=".6" stop-color="#ffd21f"/><stop offset="1" stop-color="#fbb800"/></radialGradient></defs>
<path fill="url(#cv-glow)" d="M0 0h210v297H0z"/><g class="code">${hidden}</g><path fill="url(#cv-light)" d="${hole}"/><g class="words">${shown}</g></svg>`;
};
