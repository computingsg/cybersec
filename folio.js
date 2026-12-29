// The portfolio file: a plain web page that the student keeps. It opens in any browser without this site,
// and it holds the same record as data, so the site can read it back on another device.
// Nothing here sends anything anywhere. The file never asks for a name.
const folio = (() => {
  const FORMAT = 'cyber-portfolio', LONGEST = 1000, BIGGEST = 5e6;
  const safe = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const plain = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  // Ids always hold a letter and a digit or a dash. Ids that this version of the site does not know are kept,
  // so that a file made by an older or newer version loses nothing.
  const isId = k => /^[a-z][a-z0-9-]{1,40}$/.test(k) && /[\d-]/.test(k);
  const isCode = k => /^([1-9]|1[0-2])[AKS]\d$/.test(k);
  const isDay = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d));
  const nice = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  // Take only what is expected from a file, because anyone can edit one.
  function clean(raw, today) {
    raw = plain(raw);
    const flags = o => Object.fromEntries(Object.keys(plain(o)).filter(k => isId(k) && o[k] === true).map(k => [k, true]));
    const days = l => [...new Set((Array.isArray(l) ? l : []).filter(d => isDay(d) && d <= today))].sort();
    const out = { home: Number.isInteger(raw.home) && raw.home >= 1 && raw.home <= 12 ? raw.home : 0, won: flags(raw.won), day: flags(raw.day), toys: flags(raw.toys), log: {}, words: {} };
    for (const k of Object.keys(plain(raw.log))) if (isId(k) && (out.won[k] || out.day[k])) { const l = days(raw.log[k]); if (l.length) out.log[k] = l; }
    for (const k of Object.keys(plain(raw.words))) if (isCode(k) && Array.isArray(raw.words[k])) {
      const l = raw.words[k].filter(w => Array.isArray(w) && isDay(w[0]) && typeof w[1] === 'string' && w[1].trim()).map(w => [w[0], w[1].slice(0, LONGEST)]);
      if (l.length) out.words[k] = l.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    }
    return out;
  }
  // Put two records of the same student together. Nothing from either is dropped.
  function join(a, b) {
    const log = {}, words = {};
    for (const k of new Set([...Object.keys(a.log), ...Object.keys(b.log)])) log[k] = [...new Set([...(a.log[k] || []), ...(b.log[k] || [])])].sort();
    for (const k of new Set([...Object.keys(a.words), ...Object.keys(b.words)])) {
      const all = [...(a.words[k] || []), ...(b.words[k] || [])];
      words[k] = all.filter((w, i) => all.findIndex(x => x[0] === w[0] && x[1] === w[1]) === i).sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0);
    }
    return { home: Math.max(a.home, b.home), won: { ...a.won, ...b.won }, day: { ...a.day, ...b.day }, toys: { ...a.toys, ...b.toys }, log, words };
  }
  const record = S => ({ home: +S.home, won: S.won, day: S.day, toys: S.toys, log: S.log, words: S.words });
  // A short stamp of the record, to tell whether it has changed since it was last saved.
  const stamp = S => { const sort = x => Array.isArray(x) ? x : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, sort(x[k])])) : x;
    let h = 5381; for (const ch of JSON.stringify(sort(record(S)))) h = (Math.imul(h, 33) ^ ch.codePointAt(0)) >>> 0; return h.toString(36); };
  const empty = S => ![S.won, S.day, S.toys, S.words].some(o => Object.keys(o).length);

  // grades: [{ grade, name, items: [{ code, text, state, since, words }] }], next: [text]
  function page(S, today, grades, next) {
    const data = JSON.stringify({ format: FORMAT, version: 1, saved: today, ...record(S) }).replace(/</g, '\\u003c');
    const item = i => `<li><h3>${safe(i.text)}</h3><p class="s">${i.since ? `Completed on ${nice(i.since)}. Strength: ${safe(i.state)}` : safe(i.state)} (${i.code})</p>${[...i.words].reverse().map(([d, t]) => `<blockquote>${safe(t)}<footer>In my own words, ${nice(d)}</footer></blockquote>`).join('')}</li>`;
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>My cybersecurity portfolio</title>
<style>:root{color-scheme:light dark}body{font:17px/1.55 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:32px 20px;color:light-dark(#0f1b2d,#f2f5f8);background:light-dark(#fff,#0b1828)}h1{font-size:34px;line-height:1.15;margin:0}h2{margin:40px 0 0;padding-top:16px;border-top:4px solid #ffd21f}h3{font-size:18px;margin:0}ul{list-style:none;padding:0}li{margin:22px 0;break-inside:avoid}p{margin:6px 0}.s{font-size:15px;color:light-dark(#4a5769,#b6c2cf)}blockquote{margin:10px 0 0;padding:10px 16px;background:light-dark(#eef5f9,#11243a);border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere}blockquote footer{font-size:14px;margin-top:6px;color:light-dark(#4a5769,#b6c2cf)}.plain li{margin:6px 0}</style></head>
<body><h1>My cybersecurity portfolio</h1><p>Saved on ${nice(today)}</p>
<p class="s">This is a personal record that the student made and keeps. It shows practice in simulated activities and the student’s own explanations. It can be edited, so it is not a certificate.</p>
${grades.map(g => `<h2>Grade ${g.grade}: ${safe(g.name)}</h2><ul>${g.items.map(item).join('')}</ul>`).join('\n') || '<p>There is nothing in this portfolio yet.</p>'}
${next.length ? `<h2>What to practise next</h2><ul class="plain">${next.map(t => `<li>${safe(t)}</li>`).join('')}</ul>` : ''}
<h2>Keep this file</h2><p>Keep a second copy somewhere safe. To carry on learning, open https://computing.sg/cybersec/#portfolio and choose “Open my portfolio”.</p>
<script type="application/json" id="${FORMAT}">${data}</script></body></html>`;
  }
  // Returns the record in a file, or throws if the file is not a portfolio.
  function read(text, today) {
    const box = new DOMParser().parseFromString(text, 'text/html').getElementById(FORMAT), raw = JSON.parse(box.textContent);
    if (raw.format !== FORMAT) throw new Error('not a portfolio');
    return { ...clean(raw, today), saved: isDay(raw.saved) ? raw.saved : '' };
  }
  return { LONGEST, BIGGEST, nice, clean, join, record, stamp, empty, page, read };
})();
