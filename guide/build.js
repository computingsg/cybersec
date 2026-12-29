// Builds the teachers' guide: guide/index.html (web book) and guide/teachers-guide.pdf (print book).
//   node guide/build.js           rebuild both
//   node guide/build.js --shots   take the pictures of the simulations again first
// The words come from book.md (chapters) and activities.js (teaching notes). Titles, tasks, outcomes, answers and
// guiding questions come from the site's own files, so the book cannot drift away from the site.
// The print book has its own look in print.css. It follows the H2, G3 and G0 Computing books: numbered banners, a running
// header, page numbers in the colour of the part, tabs, and QR codes. In print, links inside the book also show a page number.
// Needs Node with Playwright, and Python with pypdf and segno (pip install pypdf segno).
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const stop = m => { console.error('Stopped: ' + m); process.exit(1); };

const app = read('app.js'), coachSrc = read('coach.js');
const between = (s, from, to) => { const a = s.indexOf(from), b = s.indexOf(to, a); if (a < 0 || b < 0) stop('cannot find ' + from); return s.slice(a, b + to.length); };
const site = new Function('matchMedia', [
  ...['outcomes', 'stories', 'challenges', 'practice', 'day', 'play', 'chance'].map(f => read(f + '.js')),
  between(coachSrc, 'const COACH = {', '\n};'), between(app, 'const BANDS = {', '\n};'), between(app, 'const FLAGS = {', '\n};'),
  'return { GRADES, STORIES, CATEGORIES, CHALLENGES, PRACTICE, DAY, IDEAS, WORDS, TOYS, CHANCE, COACH, BANDS, FLAGS };'
].join('\n'))(() => ({ matches: false }));
const { GRADES, STORIES, CHALLENGES, PRACTICE, DAY, IDEAS, WORDS, TOYS, CHANCE, COACH, BANDS, FLAGS } = site;
const { STOPS, EXTRA, SCENES, LUCK } = require('./activities.js');
const SITE = 'https://computing.sg/cybersec/';
const CATS = Object.keys(IDEAS);

// ---------- Text helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u === 'SITE' ? SITE : u}">${t}</a>`)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (tag, items) => `<${tag}>${items.map(x => `<li>${inline(x)}</li>`).join('')}</${tag}>`;
const table = (head, rows, cls = '') => `<div class="wide ${cls}"${!PRINT && cls.includes('data') ? ' tabindex="0"' : ''}><table><thead><tr>${head.map(h => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-h="${esc(head[i] || '')}">${c.html || inline(c)}${PRINT && c.match ? [...c.matchAll(/\]\((https?:[^)]+)\)/g)].map(u => `<small class="u">${esc(u[1].replace(/^https?:\/\/(www\.)?|\/$/g, ''))}</small>`).join('') : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const flag = cat => `<svg class="flag" viewBox="-1 -1 62 42" aria-hidden="true">${FLAGS[cat]}<path fill="none" stroke="#10151c" stroke-width="1.5" d="M0 0h60v40H0z"/></svg>`;
let PRINT = false; // true while the print book is being made
const QR = {};
const try_ = (id, text) => {
  const u = `${SITE}#open-${id}`;
  if (!PRINT) return `<a class="try" href="${u}">${text}</a>`;
  if (!(u in QR)) QR[u] = '';
  return `<a class="qr" href="${u}">${QR[u]}<span>${text}</span></a>`;
};

// A small Markdown reader: headings, lists, tables, quotes, paragraphs, raw HTML lines and @@ directives.
function md(text, level = 0) {
  const L = text.split('\n'), out = [];
  for (let i = 0; i < L.length;) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('@@')) { out.push(directive(l.slice(2).trim())); i++; continue; }
    if (/^<\/?(div|section)/.test(l)) { out.push(l); i++; continue; }
    const h = l.match(/^(#{2,4}) (.+)/);
    if (h) {
      const id = (L[i + 1] || '').match(/^@id (\S+)/), n = Math.min(h[1].length + level, 5);
      out.push(`<h${n} id="${id ? id[1] : slug(h[2]) + '-' + out.length}">${inline(h[2])}</h${n}>`); i += id ? 2 : 1; continue;
    }
    if (l.startsWith('>')) { const b = []; while (i < L.length && L[i].startsWith('>')) b.push(L[i++].replace(/^> ?/, '')); out.push(`<blockquote>${md(b.join('\n'))}</blockquote>`); continue; }
    if (l.startsWith('|')) {
      const cells = r => r.trim().slice(1, -1).split('|').map(x => x.trim()), b = [];
      while (i < L.length && L[i].startsWith('|')) b.push(L[i++]);
      out.push(table(cells(b[0]), b.slice(2).map(cells))); continue;
    }
    const mark = /^(?:- |\d+\. )/;
    if (mark.test(l)) { const ol = /^\d/.test(l), b = []; while (i < L.length && mark.test(L[i]) && /^\d/.test(L[i]) === ol) b.push(L[i++].replace(mark, '')); out.push(list(ol ? 'ol' : 'ul', b)); continue; }
    const b = []; while (i < L.length && L[i].trim() && !/^(#|>|\||@@|<\/?(div|section)|- |\d+\. )/.test(L[i])) b.push(L[i++]);
    if (!b.length) stop('cannot read this line: ' + l);
    const t = b.join(' '); out.push(`<p${/^\*\*[^*]+\*\*$/.test(t) ? ' class="cap"' : ''}>${inline(t)}</p>`);
  }
  return out.join('\n');
}

// ---------- Outcomes, and which activities build them ----------
const OUT = {};
for (const [g, o] of Object.entries(GRADES)) for (const k of 'AKS') o[k].forEach((t, i) => { OUT[g + k + (i + 1)] = { text: t, acts: [] }; });
const link = (codes, act, only) => codes.forEach(c => { if (!OUT[c]) stop('unknown outcome ' + c); if (!only || only.includes(+c.match(/\d+/)[0])) OUT[c].acts.push(act); });
const anchor = c => 'a-' + (/^b\d-/.test(c.id) ? c.id.slice(1) : c.id);
CHALLENGES.forEach(c => link(c.codes, `[${c.title}](#${anchor(c)}) (CTF)`));
PRACTICE.forEach(c => link(c.codes, `[${c.title}](#${anchor(c)}) (practice)`));
DAY.forEach(d => Object.values(d.levels).forEach(v => link(v.codes, `[${d.title}](#s-${d.id}) (Nadia)`)));
const goals = codes => `<ul class="goals">${codes.map(c => `<li><b>${c}</b> ${esc(OUT[c].text)}</li>`).join('')}</ul>`;

// ---------- Answers, checked against the site ----------
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const fnv = s => { let h = 0x811c9dc5; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
const strip = s => s.replace(/[.!]$/, '');
function answer(c, note) {
  if (c.kind === 'sort') return c.groups.map((g, i) => `**${g}:** ${c.items.filter(x => x[1] === i).map(x => strip(x[0])).join('; ') || 'nothing'}.`);
  if (c.kind === 'pick') return ['**Choose:** ' + c.items.filter(x => x[1]).map(x => strip(x[0])).join('; ') + '.'];
  if (c.kind === 'order') return ['**In this order:** ' + c.answer.map((n, i) => `(${i + 1}) ${strip(c.items[n])}`).join('; ') + '.'];
  if (c.kind === 'budget') {
    const sets = [...Array(2 ** c.items.length).keys()].map(m => c.items.filter((_, i) => m >> i & 1)).filter(s => s.reduce((a, x) => a + x[1], 0) <= c.budget && s.reduce((a, x) => a + x[2], 0) >= c.target);
    if (sets.length !== 1) stop(c.id + ' has ' + sets.length + ' answers');
    return ['**Choose:** ' + sets[0].map(x => x[0]).join('; ') + `. Together they use all ${c.budget} points and remove ${sets[0].reduce((a, x) => a + x[2], 0)} points of risk.`];
  }
  if (!note.flag || fnv(norm(note.flag)) !== c.hash) stop(`the answer to ${c.id} in activities.js does not match the site`);
  return [`**Answer:** ${note.flag}`];
}
function evidence(c) {
  let h = '';
  if (c.cipher) h += `<pre tabindex="0">${esc(c.cipher)}</pre>`;
  if (c.log) h += `<pre tabindex="0">${esc(c.log.join('\n'))}</pre>`;
  if (c.table) h += table(c.table.head, c.table.rows, c.table.rows.length > 8 ? 'data long' : 'data');
  if (c.notices) h += `<ol type="A">${c.notices.map(n => `<li>${esc(n)}</li>`).join('')}</ol><p class="small">Published SHA-256 hash: <code class="hash">${c.published}</code></p>`;
  if (c.kind === 'budget') h += table(['Control', 'Cost', 'Risk removed'], c.items.map(x => x.map(String)), 'data');
  else if (c.items) h += `<ul class="items">${c.items.map(x => `<li>${esc(Array.isArray(x) ? x[0] : x)}</li>`).join('')}</ul>`;
  if (c.groups) h += `<p class="small">Groups: ${c.groups.map(esc).join(' / ')}</p>`;
  return h;
}

// ---------- Activity pages ----------
const fold = (title, body, cls = '') => `<details class="${cls}"><summary>${title}</summary><div>${body}</div></details>`;
const ask = id => {
  const k = COACH[id]; if (!k) return '';
  const good = k.check && k.check.a.find(x => x[1]);
  return `<h4>Questions for a stuck student</h4>${list('ul', k.ask.map(x => x.q))}${good ? `<p><b>Check that it stuck:</b> ${esc(k.check.q)} <span class="small">(Sound answer: ${esc(strip(good[0]))}.)</span></p>` : ''}`;
};
const troubles = e => `<h4>What may go wrong</h4>${table(['You see or hear', 'Try'], e)}`;
const teach = (c, n) => `<h4>Think it through</h4>${list('ol', n.think)}
  ${fold('Show the answer', answer(c, n).map(x => `<p>${inline(x)}</p>`).join('') + `<p>${esc(c.learn)}</p>`, 'answer')}
  ${ask(c.id)}
  ${PRINT ? `${troubles(n.errors)}<h4>Another way</h4><p>${inline(n.other)}</p>` : `<h4>Another way</h4><p>${inline(n.other)}</p>${troubles(n.errors)}`}`;
const talk = (c, n) => `<p class="on"><b>Talk about it:</b> ${esc(c.talk)}${n.more ? ` <b>Go further:</b> ${inline(n.more)}` : ''}</p>`;
const builds = c => `<div class="builds"><b>Builds towards</b>${goals(c.codes)}</div>`;
// Tabs across the top of a print page. They jump to the other activities of the same grade band.
const tabs = (band, on) => `<nav class="tabs">${CATS.map(cat => `<a href="#a-${band}-${cat}"${cat === on ? ' class="on"' : ''}>${IDEAS[cat].ask}</a>`).join('')}${extras(band).length ? `<a href="#${anchor(extras(band)[0])}"${on === 'more' ? ' class="on"' : ''}>More practice</a>` : ''}</nav>`;
const actNo = (band, i) => `${9 + band}.${i + 1}`;
function stopPage(band, cat) {
  const t = TOYS.find(x => x.band === band && x.cat === cat), c = CHALLENGES.find(x => x.id === `b${band}-${cat}`), n = STOPS[`${band}-${cat}`], w = WORDS[t.word], id = `a-${band}-${cat}`;
  if (!n) stop(`no notes for ${band}-${cat}`);
  const term = `<p class="term"><b>New word: ${esc(w.w)}.</b> ${esc(w.is)} Like ${esc(w.like)}.</p>`, no = actNo(band, CATS.indexOf(cat));
  const picture = `<figure><img src="img/${t.id}.webp" alt="The simulation “${esc(t.title)}” after it has been solved" loading="lazy"></figure>`;
  if (PRINT) return `<article class="act stop" id="${id}" style="page:${id}">${tabs(band, cat)}
  <header><span class="no">${no}</span><div><h3>${esc(t.title)}</h3><p>${IDEAS[cat].ask}</p></div>${flag(cat)}</header>
  <p class="why">${inline(n.why)}</p>
  <section class="step"><h4><i>1</i>Warm up: the simulation</h4><div class="sim"><div>${picture}${try_(t.id, 'Open the simulation')}</div><div><p><b>Goal:</b> ${esc(t.goal)}</p><p><b>One way through:</b> ${inline(n.sim)}</p><p><b>The idea:</b> ${esc(t.aha)}</p>${term}</div></div></section>
  <section class="step"><h4><i>2</i>Apply it: “${esc(c.title)}”</h4><div class="task"><div><p>${esc(c.brief)}</p>${evidence(c)}</div><aside>${try_(c.id, 'Open the CTF challenge')}</aside></div></section>
  <section class="step"><h4><i>3</i>Talk about it</h4><p>${esc(c.talk)}</p></section>${builds(c)}
  <div class="notes">${tabs(band, cat)}<h3>Teaching notes: ${esc(t.title)}</h3>${teach(c, n)}${n.more ? `<h4>Go further</h4><p>${inline(n.more)}</p>` : ''}</div></article>`;
  return `<article class="act" id="${id}">
  <header>${flag(cat)}<div><p class="eyebrow">${no} · ${IDEAS[cat].ask}</p><h3>${esc(t.title)}</h3></div></header>
  <p class="why"><b>Why it matters:</b> ${inline(n.why)}</p>
  <div class="sim">${picture}
  <div><h4>Warm up: the simulation</h4><p><b>Goal:</b> ${esc(t.goal)}</p><p><b>One way through:</b> ${inline(n.sim)}</p>
  <p><b>The idea:</b> ${esc(t.aha)}</p>${term}${try_(t.id, 'Open the simulation')}</div></div>
  <h4>Apply it: the CTF challenge “${esc(c.title)}”</h4><p>${esc(c.brief)}</p>${evidence(c)}<p>${try_(c.id, 'Open the challenge')}</p>
  ${teach(c, n)}${talk(c, n)}${builds(c)}</article>`;
}
function extraPage(c) {
  const n = EXTRA[c.id]; if (!n) stop('no notes for ' + c.id);
  const no = actNo(c.band, CATS.length + extras(c.band).indexOf(c)), kind = c.grade ? `Grade ${c.grade} CTF challenge` : `Practice for grade ${[...new Set(c.codes.map(x => parseInt(x)))].join(' and ')}`;
  // A practice with long notes (two: true in activities.js) is set out on two pages, like a grade 12 challenge.
  const two = c.grade || n.two;
  if (PRINT) return `<article class="act${two ? '' : ' extra'}" id="${anchor(c)}" style="page:${anchor(c)}">${tabs(c.band, 'more')}
  <header><span class="no">${no}</span><div><h3>${esc(c.title)}</h3><p>${kind}</p></div>${c.cat ? flag(c.cat) : ''}</header>
  <p class="why">${inline(n.why)}</p><div class="task"><div><p>${esc(c.brief)}</p>${evidence(c)}</div><aside>${try_(c.id, 'Open the activity')}</aside></div>
  ${two ? `<section class="step"><h4>Talk about it</h4><p>${esc(c.talk)}</p></section>${builds(c)}<div class="notes">${tabs(c.band, 'more')}<h3>Teaching notes: ${esc(c.title)}</h3>${teach(c, n)}${n.more ? `<h4>Go further</h4><p>${inline(n.more)}</p>` : ''}</div>` : `${teach(c, n)}${talk(c, n)}${builds(c)}`}</article>`;
  return `<article class="act extra" id="${anchor(c)}">
  <header>${c.cat ? flag(c.cat) : ''}<div><p class="eyebrow">${no} · ${kind}</p><h3>${esc(c.title)}</h3></div></header>
  <p class="why"><b>Why it matters:</b> ${inline(n.why)}</p><p>${esc(c.brief)}</p>${evidence(c)}<p>${try_(c.id, 'Open the activity')}</p>
  ${teach(c, n)}${talk(c, n)}${builds(c)}</article>`;
}
const extras = b => [...PRACTICE, ...CHALLENGES.filter(c => c.grade)].filter(c => c.band === b);
const bandActs = b => [...CATS.map(cat => ({ id: `a-${b}-${cat}`, title: TOYS.find(t => t.band === b && t.cat === cat).title, html: stopPage(b, cat) })),
  ...extras(b).map(c => ({ id: anchor(c), title: c.title, two: !!(c.grade || EXTRA[c.id].two), html: extraPage(c) }))];

// ---------- Directives in book.md ----------
function directive(line) {
  const [name, ...rest] = line.split(' '), arg = rest.join(' ');
  if (name === 'band') {
    const b = +arg; let i = 0;
    const row = (id, title, kind, codes) => [actNo(b, i++), `[${title}](#${id})`, kind, codes.join(', ')];
    return table(['No.', 'Activity', 'Question or type', 'Builds towards'], [
      ...CATS.map(cat => row(`a-${b}-${cat}`, TOYS.find(t => t.band === b && t.cat === cat).title, IDEAS[cat].ask, CHALLENGES.find(c => c.id === `b${b}-${cat}`).codes)),
      ...extras(b).map(c => row(anchor(c), c.title, c.grade ? `Grade ${c.grade} challenge` : 'Short practice', c.codes))
    ]) + bandActs(b).map(a => a.html).join('\n');
  }
  if (name === 'shot') return `<figure class="big"><img src="img/${rest[0]}.webp" alt="" loading="lazy"><figcaption>${inline(rest.slice(1).join(' '))}</figcaption></figure>`;
  if (name === 'spiral') return PRINT ? '<p>The table called <a href="#find">Find an activity</a> shows how each question grows from band to band.</p>' : table(['Question', ...Object.values(BANDS).map(b => b.grades)], CATS.map(cat => [IDEAS[cat].ask, ...[1, 2, 3, 4].map(b => { const t = TOYS.find(x => x.band === b && x.cat === cat); return `[${t.title}](#a-${b}-${cat}), *${WORDS[t.word].w.toLowerCase()}*`; })]));
  if (name === 'words') return table(['Word', 'What it means', 'It is like'], Object.values(WORDS).sort((a, b) => a.w.localeCompare(b.w)).map(w => [`**${w.w}**`, w.is, w.like]));
  if (name === 'outcomes') return Object.keys(GRADES).map(g => `<h3>Grade ${g}</h3>` + table(['Code', 'Outcome', 'Activities'], Object.entries(OUT).filter(([c]) => parseInt(c) === +g).map(([c, o]) => { if (!o.acts.length) stop('no activity for ' + c); return [`**${c}**`, o.text, [...new Set(o.acts)].join('; ')]; }))).join('');
  if (name === 'answers') return [1, 2, 3, 4].map(b => fold(BANDS[b].grades, table(['Activity', 'Answer'], [...CHALLENGES, ...PRACTICE].filter(c => c.band === b).map(c => [`[${c.title}](#${anchor(c)})`, { html: answer(c, STOPS[c.id.slice(1)] || EXTRA[c.id]).map(inline).join('<br>') }])), 'answer')).join('');
  if (name === 'news') return STORIES.map(s => `<article class="story"><h3>${esc(s.title)}</h3><p class="small">${esc(s.when)}. Source: <a href="${esc(s.url)}">${esc(s.source)}</a>, read ${esc(s.read)}.${s.also ? ` Compare with: <a href="${esc(s.also.url)}">${esc(s.also.source)}</a>.` : ''}</p>${list('ul', s.known)}<p><b>Not known yet:</b> ${esc(s.unknown.join('. '))}.</p>${s.bands[1] ? `<p><b>For grades 1–3:</b> ${esc(s.simple)}</p>` : ''}${table(['Grades', 'Ask', 'Students make or do', 'Outcomes'], Object.entries(s.bands).map(([b, x]) => [BANDS[b].grades.replace('Grades ', ''), x.ask, x.make, x.codes.join(', ')]))}</article>`).join('');
  if (name === 'chance') return CHANCE.map(t => {
    const n = LUCK[t.id], w = WORDS[t.word]; if (!n) stop('no notes for ' + t.id);
    return `<article class="luck" id="a-${t.id}"><h3>${esc(t.title)}</h3><p class="eyebrow">${BANDS[t.band].grades} · prepares for ${t.codes.join(', ')}</p><p class="why">${inline(n.why)}</p>
    <div class="sim"><div><figure><img src="img/${t.id}.webp" alt="The simulation “${esc(t.title)}” after it has been solved" loading="lazy"></figure>${PRINT ? try_(t.id, 'Open the simulation') : ''}</div><div><p><b>Goal:</b> ${esc(t.goal)}</p><p><b>One way through:</b> ${inline(n.sim)}</p><p><b>The idea:</b> ${esc(t.aha)}</p><p class="term"><b>New word: ${esc(w.w)}.</b> ${esc(w.is)} Like ${esc(w.like)}.</p>${PRINT ? '' : try_(t.id, 'Open the simulation')}</div></div>
    <p><b>The maths:</b> ${inline(n.maths)}</p><p><b>Without a screen, or further:</b> ${inline(n.other)}</p>${table(['You see or hear', 'Try'], n.errors)}</article>`;
  }).join('');
  if (name === 'scenes') return DAY.map(d => {
    const top = Math.max(...Object.keys(d.levels)), v = d.levels[top], good = v.options.find(o => o[1]), s = SCENES[d.id]; if (!s) stop('no notes for scene ' + d.id);
    const from = { 1: 'All grades', 2: 'Grades 4–12', 3: 'Grades 7–12' }[Math.min(...Object.keys(d.levels))];
    return `<article class="scene" id="s-${d.id}"><div class="pic"><img src="../images/${d.id}.webp" alt="" loading="lazy">${PRINT ? try_(d.id, 'Open the scene') : ''}</div><div><p class="eyebrow">${d.time} · ${from}</p><h3>${esc(d.title)}</h3><p><b>The point:</b> ${inline(s[0])}</p><p><b>Listen for:</b> ${inline(s[1])}</p>${fold('Show the sound choice', `<p><b>${esc(v.ask)}</b> ${esc(good[0])}</p><p>${esc(good[2])}</p>`, 'answer')}${PRINT ? '' : `<p>${try_(d.id, 'Open the scene')}</p>`}</div></article>`;
  }).join('');
  if (name === 'include') {
    const [f, h] = arg.split('#'), s = read('curriculum/' + f), a = s.search(new RegExp(`^#{2,3} ${h}$`, 'm')); if (a < 0) stop('cannot find ' + arg);
    const depth = s.slice(a).match(/^#+/)[0].length, body = s.slice(a).split('\n').slice(1), end = body.findIndex(l => new RegExp(`^#{1,${depth}} `).test(l));
    return md(body.slice(0, end < 0 ? undefined : end).join('\n'), 1);
  }
  stop('unknown directive ' + name);
}

// ---------- The book ----------
const PARTS = { start: 'Get ready', thinking: 'Teach well', band1: 'The activities', news: 'Plan and grow', words: 'Look it up' };
const COLOURS = ['#0f766e', '#6b3fa0', '#0b4ea2', '#b0480b', '#475569'];
const PICTURES = { start: 'flags', why: 'mum', site: 'triage', 'first-lesson': 'school', thinking: 'hunt', strategies: 'drill', reach: 'news', errors: 'review', care: 'patch', band1: 'nadia-2', band2: 'nadia-5', band3: 'nadia-8', band4: 'nadia-11', nadia: 'pager', news: 'news', plan: 'notice', learn: 'nadia-12' };
function book() {
  let part = -1, name = '', n = 0, letter = 64;
  return read('guide/book.md').split(/^# /m).slice(1).map(s => {
    const [title, ...L] = s.split('\n'), id = L[0].match(/^@id (\S+)/)[1], lead = L[1].match(/^@lead (.+)/)[1], first = PARTS[id];
    if (first) { part++; name = first; }
    const no = part === 4 ? String.fromCharCode(++letter) : String(++n);
    return { title, id, lead, no, part, name, first: !!first, body: md(L.slice(2).join('\n')), band: +(s.match(/^@@band (\d)/m) || [])[1] || 0 };
  });
}
const chapters = book(); // for the web
if (chapters.find(c => c.id === 'band1').no !== '10') stop('the activity numbers in actNo no longer match the chapter numbers');
const eyebrow = c => `${/\d/.test(c.no) ? 'Chapter' : 'Appendix'} ${c.no}`;
const contents = () => chapters.map(c => `${c.first ? `${c.part ? '</ul>' : ''}<p class="part">${c.name}</p><ul>` : ''}<li><a href="#${c.id}"><span>${esc(c.title)}</span></a>${c.band ? `<ul>${bandActs(c.band).map(a => `<li><a href="#${a.id}">${esc(a.title)}</a></li>`).join('')}</ul>` : ''}</li>`).join('') + '</ul>';
const size = f => fs.existsSync(path.join(__dirname, f)) ? (fs.statSync(path.join(__dirname, f)).size / 1048576).toFixed(1) + ' MB' : '';
const page = () => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Cyber news pathway: teachers’ guide</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A plain guide for teachers: how to teach cybersecurity to grades 1 to 12 with the Cyber news pathway, activity by activity.">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ComputingSG">
<meta property="og:title" content="Cyber news pathway: teachers’ guide">
<meta property="og:description" content="A plain guide for teachers: how to teach cybersecurity to grades 1 to 12 with the Cyber news pathway, activity by activity.">
<meta property="og:url" content="${SITE}guide/">
<meta property="og:image" content="${SITE}images/preview.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Cyber news pathway: Nadia, an AI-generated student, in grades 1, 5, 8 and 12">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="guide.css?v=6">
</head>
<body>
<!-- Made by guide/build.js. Edit book.md or activities.js, not this file. -->
<header class="cover"><div class="top"><div>
  <p class="back"><a href="../">Cyber news pathway</a></p>
  <h1>Teachers’ guide</h1>
  <p class="sub">How to teach cybersecurity with real news, small simulations and good questions. Grades 1 to 12.</p>
  <p class="edition">First edition, December 2026</p>
  <p><a class="get" href="teachers-guide.pdf">Download the PDF book</a> <span class="small">${size('teachers-guide.pdf')}, A4, ready to print</span></p></div>
  <a class="book" href="teachers-guide.pdf"><img src="img/cover.webp?v=1" width="620" height="877" alt="Cover of the PDF book. A bright keyhole over a page of coded letters shows five questions in plain words, from “Is it really you?” to “How do we know?”"></a></div>
</header>
<div class="layout">
<nav id="contents" aria-label="Contents"><details open><summary>Contents</summary>${contents()}</details></nav>
<main>
<!-- The invented addresses are evidence. Without this mark, Cloudflare replaces them with "[email protected]". -->
<!--email_off-->
${chapters.map(c => `<section class="chapter" id="${c.id}"><p class="eyebrow num">${eyebrow(c)}</p><h2>${esc(c.title)}</h2><p class="lead">${inline(c.lead)}</p>
${c.body}
</section>`).join('\n')}
<!--/email_off-->
<footer><p>Nadia is not a real person. Her portraits and the photographs of places and objects were made with AI (Google Nano Banana). All messages, logs and accounts in the activities are invented.</p><p>© 2026 ComputingSG. A community guide, not official advice. Text and pictures: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">CC BY-NC-SA 4.0</a>. Code: <a href="https://github.com/computingsg/cybersec/blob/main/LICENSE-CODE.txt">MIT</a>. Found a mistake? Write to <a href="mailto:hello@computing.sg">hello@computing.sg</a>.</p><p><a href="#contents">Back to contents</a> · <a href="../">Open the site</a></p></footer>
</main>
</div>
<script>
// Small screens start with the contents folded. Printing the web page opens every answer.
const c = document.querySelector('#contents details');
if (matchMedia('(max-width:900px)').matches) c.open = false;
c.onclick = e => { if (e.target.closest('a') && matchMedia('(max-width:900px)').matches) c.open = false; };
let shut = [];
addEventListener('beforeprint', () => { shut = [...document.querySelectorAll('details:not([open])')]; shut.forEach(d => d.open = true); });
addEventListener('afterprint', () => shut.forEach(d => d.open = false));
</script>
</body>
</html>`;

// ---------- The print book ----------
const ART = require('./cover.js')(CATS.map(c => IDEAS[c].ask), ['Look', 'Ask', 'Try', 'Check', 'Hand on']); // the questions and the thinking routine
const EDITION = 'First edition, December 2026';
const LOGO = fs.readFileSync(path.join(__dirname, 'img/computingsg.svg'), 'utf8'); // white, for the cover
const DARK_LOGO = 'data:image/svg+xml;base64,' + Buffer.from(LOGO.replace(/#ffffff/gi, '#16305c').replace(/#ffc02e/gi, '#e4002b').replace('<svg ', '<svg width="78" height="11" ')).toString('base64');
// A page style for each chapter and activity: its name in the running header, and the page number on the colour of its part.
const pageStyle = (name, left, colour) => `@page ${name}{@top-left{content:"${left.replace(/"/g, '\\"')}"}@bottom-right{background:${colour}}}`;
const banner = c => `<header class="banner${PICTURES[c.id] ? '' : ' plain'}"><span class="no">${c.no}</span><div><p>Part ${c.part + 1}: ${c.name}</p><h2>${esc(c.title)}</h2></div>${PICTURES[c.id] ? `<img src="../images/${PICTURES[c.id]}.webp" alt="">` : ''}</header>`;
// A PDF bookmark needs a place that some link points to. Short chapters have no “In this chapter” list, so they get unseen links.
const dests = c => { const h = [...c.body.matchAll(/<h2 id="([^"]+)">/g)]; return c.band || c.id === 'nadia' || inside(c) || h.length < 2 ? '' : `<span class="dests" aria-hidden="true">${h.map(x => `<a href="#${x[1]}" tabindex="-1"></a>`).join('')}</span>`; };
const inside = c => { const h = [...c.body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)]; return c.band || h.length < 4 ? '' : `<nav class="inside"><b>In this chapter</b><ul>${h.map(x => `<li><a href="#${x[1]}">${x[2]}</a></li>`).join('')}</ul></nav>`; };
function printBook(pages) {
  PRINT = true;
  const chs = book(), at = id => pages[id] || '000', acts = b => bandActs(b);
  const style = chs.map(c => pageStyle('c-' + c.id, `${c.no}  ${c.title}`, COLOURS[c.part])).join('') + [1, 2, 3, 4].flatMap(b => acts(b).map((a, i) => pageStyle(a.id, `${actNo(b, i)}  ${a.title}`, COLOURS[2]))).join('');
  const line = c => `<li><a href="#${c.id}"><span class="no">${c.no}</span><span><b>${esc(c.title)}</b><small>${inline(c.lead.length < 96 ? c.lead : c.lead.split(/(?<=[.?!”]) (?=[A-Z])/)[0])}</small></span><em>${at(c.id)}</em></a></li>`;
  const toc = chs.map(c => `${c.first ? `${c.part ? '</ul></section>' : ''}<section style="--part:${COLOURS[c.part]}"><h3>Part ${c.part + 1}: ${c.name}</h3><ul>` : ''}${line(c)}`).join('') + '</ul></section>';
  const cell = a => `<a href="#${a.id}">${esc(a.title)}</a>`, bands = [1, 2, 3, 4].map(acts);
  const finder = `<table class="finder"><thead><tr><th>The question</th>${Object.values(BANDS).map(b => `<th>${b.grades}</th>`).join('')}</tr></thead><tbody>${CATS.map((cat, i) => `<tr><th>${flag(cat)}${IDEAS[cat].ask}</th>${bands.map(b => `<td>${cell(b[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const some = f => `<ul>${bands.flat().filter(a => f.test(a.id)).map(a => `<li>${cell(a)}</li>`).join('')}</ul>`;
  const scenes = `<ul>${DAY.map(d => `<li><a href="#s-${d.id}">${esc(d.title)}</a></li>`).join('')}</ul>`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Cyber News Pathway: Teachers’ Guide</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=block">
<link rel="stylesheet" href="print.css"><style>@page{@bottom-left{content:url(${DARK_LOGO})}@bottom-center{content:"${EDITION}"}}${style}</style></head><body>
<section class="cover">${ART}<h1>Cyber News<br>Pathway</h1><p class="t">Teachers’ Guide</p><p class="g">Grades 1 to 12</p>
<div class="flags">${CATS.map(flag).join('')}</div><p class="site">computing.sg/cybersec</p><div class="logo">${LOGO}</div></section>
<section class="front"><h2>Contents</h2><div class="toc">${toc}</div></section>
<section class="front" id="find"><h2>Find an activity</h2><p>Read across for one question at every age, or down for everything in one grade band.</p>${finder}<div class="lists"><div><h3>Short practice</h3>${some(/^a-p-/)}</div><div><h3>Grade 12 challenges</h3>${some(/^a-g12-/)}</div><div><h3>Scenes in Nadia’s day</h3>${scenes}</div></div>
<h3>How each activity is set out</h3><ul class="key"><li style="--c:#0b4ea2"><b>First page: with students</b><span>The simulation, the challenge and a question to discuss. The answers are not on it, so you can show or copy it. The picture and “One way through” do show how to finish the simulation.</span></li><li style="--c:#16305c"><b>Second page: for you</b><span>The reasoning, the answer, questions for a stuck student, what may go wrong, and another way to teach it.</span></li><li style="--c:#ffd21f"><b>New word</b><span>One technical word for each simulation, with a comparison.</span></li><li style="--c:#0f766e"><b>Answer</b><span>Checked against the site when this book was made.</span></li><li style="--c:#64748b"><b>QR code</b><span>Scan it to open that activity on a phone or tablet.</span></li></ul></section>
${chs.map(c => `<section class="chapter" id="${c.id}" style="page:c-${c.id};--part:${COLOURS[c.part]}">${banner(c)}<p class="lead">${inline(c.lead)}</p>${inside(c)}${dests(c)}${c.body}${c.id === 'sources' ? '<p class="end">Nadia is not a real person. Her portraits and the photographs of places and objects were made with AI (Google Nano Banana). All messages, logs and accounts in the activities are invented.</p><p class="end">© 2026 ComputingSG. A community guide, not official advice. Text and pictures: CC BY-NC-SA 4.0. Code: MIT.</p><p class="end">The cover is a real message in code. Move each letter outside the keyhole back by three to read it.</p>' : ''}</section>`).join('\n')}
</body></html>`;
  PRINT = false;
  const marks = [[0, 'Contents', 2], [0, 'Find an activity', at('find')]];
  chs.forEach(c => {
    if (c.first) marks.push([0, `Part ${c.part + 1}: ${c.name}`, at(c.id)]);
    marks.push([1, `${c.no}  ${c.title}`, at(c.id)]);
    if (c.band) acts(c.band).forEach((a, i) => marks.push([2, `${actNo(c.band, i)}  ${a.title}`, at(a.id)]));
    else if (c.id === 'nadia') DAY.forEach(d => marks.push([2, `${d.time}  ${d.title}`, at('s-' + d.id)]));
    else { const h = [...c.body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)]; if (h.length > 1) h.forEach(x => marks.push([2, x[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'), at(x[1])])); }
  });
  // On paper a link cannot be tapped, so links inside the text also give the page.
  // The reference is set like the words around it: "(page 15)" in a sentence, "p. 15" in a table or list, where space is short.
  const refs = (h, form) => h.replace(/(<section class="chapter"|<nav class="(?:tabs|inside)">[\s\S]*?<\/nav>)|<a href="#([\w-]+)">([^<]*)<\/a>/g, (m, skip, id) => skip ? m : `${m}<span class="pg">${form(at(id))}</span>`);
  const body = html.split(/(<table[\s\S]*?<\/table>|<div class="lists">[\s\S]*?<\/ul><\/div><\/div>)/).map((h, i) => refs(h, i % 2 ? n => `, p. ${n}` : n => ` (page ${n})`)).join('')
    .replace(/<details/g, '<details open').replace(/ loading="lazy"/g, '').replace(/Show the (answer|sound choice)/g, (_, x) => x === 'answer' ? 'Answer' : 'Sound choice')
    .replace(/src="([^"]+\.webp)"/g, (_, f) => `src="data:image/webp;base64,${fs.readFileSync(path.join(__dirname, f)).toString('base64')}"`);
  return { html: body, marks };
}
const python = (args, input) => execFileSync('python3', [path.join(__dirname, 'pdf_tools.py'), ...args], { input: input && JSON.stringify(input), maxBuffer: 1e8 }).toString();

let count = 0;
(async () => {
  const { chromium } = require('playwright'), browser = await chromium.launch();
  if (process.argv.includes('--shots')) await shots(browser);
  const tmp = path.join(__dirname, 'print.tmp.html'), pdf = path.join(__dirname, 'teachers-guide.pdf');
  const p = await browser.newPage(); let pages = {}, made;
  try {
    printBook(pages); Object.assign(QR, JSON.parse(python(['qr'], Object.keys(QR))));
    // Each pass prints the page numbers that the pass before it found, until they stop changing.
    for (let pass = 1; ; pass++) {
      made = printBook(pages); fs.writeFileSync(tmp, made.html);
      await p.goto('file://' + tmp, { waitUntil: 'networkidle' });
      await p.evaluate(async () => {
        await document.fonts.ready;
        // The PDF stores JPEG pictures as they are, which keeps the file small.
        for (const i of document.images) { if (!i.src.startsWith('data:image/webp')) continue; await i.decode(); const k = document.createElement('canvas'); k.width = i.naturalWidth; k.height = i.naturalHeight; const x = k.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, k.width, k.height); x.drawImage(i, 0, 0); i.src = k.toDataURL('image/jpeg', .88); await i.decode(); }
      });
      await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true });
      const found = JSON.parse(python(['pages', pdf])), same = JSON.stringify(found.at) === JSON.stringify(pages);
      pages = found.at; count = found.count;
      if (same) break;
      if (pass > 5) stop('the page numbers do not settle');
    }
    // The web page shows a picture of the cover.
    await p.setViewportSize({ width: 794, height: 1123 }); await p.emulateMedia({ media: 'print' });
    await picture(p, p.locator('.cover'), path.join(__dirname, 'img/cover.webp'), 620);
    const lost = [...made.html.matchAll(/href="#([\w-]+)"/g)].map(m => m[1]).filter(id => !pages[id]);
    if (lost.length) stop('links to nowhere: ' + [...new Set(lost)].join(', '));
    // Every simulation has two pages, like every grade 12 challenge and every practice marked two. Any other practice has one.
    const starts = [1, 2, 3, 4].flatMap(b => [...bandActs(b), { id: b < 4 ? 'band' + (b + 1) : 'nadia' }]);
    starts.forEach((a, i) => { const want = /^a-\d-/.test(a.id) || a.two ? 2 : 1, n = a.title && pages[starts[i + 1].id] - pages[a.id]; if (a.title && n !== want) console.warn(`${a.title} takes ${n} pages, not ${want}`); });
    python(['finish', pdf], { title: 'Cyber News Pathway: Teachers’ Guide', subject: 'How to teach cybersecurity to grades 1 to 12 with real news', marks: made.marks });
  } finally { fs.rmSync(tmp, { force: true }); await browser.close(); }
  fs.writeFileSync(path.join(__dirname, 'index.html'), page());
  console.log(`Built ${chapters.length} chapters, ${count} pages. PDF ${size('teachers-guide.pdf')}.`);
})().catch(e => stop(e.stack));

// Saves part of a page as a WebP picture, at a given width if there is one.
async function picture(p, loc, file, width) {
  const png = await loc.screenshot();
  const webp = await p.evaluate(async ([b64, w]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b64; await i.decode(); const k = document.createElement('canvas'); k.width = w || i.width; k.height = Math.round(i.height * k.width / i.width); const x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, k.width, k.height); return k.toDataURL('image/webp', .86).split(',')[1]; }, [png.toString('base64'), width]);
  fs.writeFileSync(file, Buffer.from(webp, 'base64'));
}

// Pictures of each simulation after "I'm stuck" has shown a solution.
async function shots(browser) {
  const dir = path.join(__dirname, 'img'); fs.mkdirSync(dir, { recursive: true });
  const c = await browser.newContext({ viewport: { width: 560, height: 1400 }, deviceScaleFactor: 1.5, colorScheme: 'light' });
  const p = await c.newPage(), save = (loc, name) => picture(p, loc, path.join(dir, name + '.webp'));
  for (const g of [1, 5, 8, 11]) {
    await p.goto('file://' + path.join(root, 'index.html')); await p.evaluate(() => localStorage.clear()); await p.reload();
    await p.click(`[data-grade="${g}"]`);
    for (const id of await p.$$eval('#stops [data-toy], #bonus [data-toy]', x => x.map(y => y.dataset.toy))) {
      await p.click(`#play-lab [data-toy="${id}"]:not(.big)`);
      for (let i = 0; i < 3; i++) await p.click('[data-act="stuck"]');
      await p.waitForSelector('#toy-end .won-box', { timeout: 20000 }); await p.waitForTimeout(500);
      await save(p.locator('#toy'), id); await p.click('#lab [data-act="close"]');
    }
  }
  await p.setViewportSize({ width: 1200, height: 900 }); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click('[data-grade="5"]'); await p.waitForTimeout(1500);
  await save(p.locator('.sea'), 'map'); await c.close();
}
