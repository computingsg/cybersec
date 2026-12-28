// Builds the teachers' guide: guide/index.html (web book) and guide/teachers-guide.pdf (print book).
//   node guide/build.js           rebuild both
//   node guide/build.js --shots   take the pictures of the simulations again first
// The words come from book.md (chapters) and activities.js (teaching notes). Titles, tasks, outcomes, answers and
// guiding questions come from the site's own files, so the book cannot drift away from the site.
// Needs Node with Playwright, and pdftotext (poppler-utils) for the page numbers in the contents list.
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const stop = m => { console.error('Stopped: ' + m); process.exit(1); };

const app = read('app.js'), coachSrc = read('coach.js');
const between = (s, from, to) => { const a = s.indexOf(from), b = s.indexOf(to, a); if (a < 0 || b < 0) stop('cannot find ' + from); return s.slice(a, b + to.length); };
const site = new Function('matchMedia', [
  ...['outcomes', 'stories', 'challenges', 'practice', 'day', 'play'].map(f => read(f + '.js')),
  between(coachSrc, 'const COACH = {', '\n};'), between(app, 'const BANDS = {', '\n};'), between(app, 'const FLAGS = {', '\n};'),
  'return { GRADES, STORIES, CATEGORIES, CHALLENGES, PRACTICE, DAY, IDEAS, WORDS, TOYS, COACH, BANDS, FLAGS };'
].join('\n'))(() => ({ matches: false }));
const { GRADES, STORIES, CHALLENGES, PRACTICE, DAY, IDEAS, WORDS, TOYS, COACH, BANDS, FLAGS } = site;
const { STOPS, EXTRA, SCENES } = require('./activities.js');
const SITE = 'https://computing.sg/cybersec/';
const CATS = Object.keys(IDEAS);

// ---------- Text helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s) // data-u is the short address that the print book shows beside a link
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u === 'SITE' ? SITE : u}"${/^http/.test(u) ? ` data-u="${u.replace(/^https?:\/\/(www\.)?|\/$/g, '')}"` : ''}>${t}</a>`)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (tag, items) => `<${tag}>${items.map(x => `<li>${inline(x)}</li>`).join('')}</${tag}>`;
const table = (head, rows, cls = '') => `<div class="wide ${cls}"><table><thead><tr>${head.map(h => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-h="${esc(head[i] || '')}">${c.html || inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const flag = cat => `<svg class="flag" viewBox="-1 -1 62 42" aria-hidden="true">${FLAGS[cat]}<path fill="none" stroke="#10151c" stroke-width="1.5" d="M0 0h60v40H0z"/></svg>`;
const try_ = (id, text) => `<a class="try" href="${SITE}#open-${id}">${text}</a>`;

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
    out.push(`<p>${inline(b.join(' '))}</p>`);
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
  if (c.cipher) h += `<pre>${esc(c.cipher)}</pre>`;
  if (c.log) h += `<pre>${esc(c.log.join('\n'))}</pre>`;
  if (c.table) h += table(c.table.head, c.table.rows, 'data');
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
function notes(c, n) {
  return `<h4>Think it through</h4>${list('ol', n.think)}
  ${fold('Show the answer', answer(c, n).map(x => `<p>${inline(x)}</p>`).join('') + `<p>${esc(c.learn)}</p>`, 'answer')}
  ${ask(c.id)}
  <h4>Another way</h4><p>${inline(n.other)}</p>
  ${troubles(n.errors)}
  <p class="on"><b>Talk about it:</b> ${esc(c.talk)}${n.more ? ` <b>Go further:</b> ${inline(n.more)}` : ''}</p>`;
}
function stopPage(band, cat) {
  const t = TOYS.find(x => x.band === band && x.cat === cat), c = CHALLENGES.find(x => x.id === `b${band}-${cat}`), n = STOPS[`${band}-${cat}`], w = WORDS[t.word];
  if (!n) stop(`no notes for ${band}-${cat}`);
  return `<article class="act" id="a-${band}-${cat}">
  <header>${flag(cat)}<div><p class="eyebrow">${IDEAS[cat].ask}</p><h3>${esc(t.title)}</h3></div></header>
  <p class="why"><b>Why it matters:</b> ${inline(n.why)}</p>
  <div class="sim"><figure><img src="img/${t.id}.webp" alt="The simulation “${esc(t.title)}” after it has been solved" loading="lazy"></figure>
  <div><h4>Warm up: the simulation</h4><p><b>Goal:</b> ${esc(t.goal)}</p><p><b>One way through:</b> ${inline(n.sim)}</p>
  <p><b>The idea:</b> ${esc(t.aha)}</p><p class="term"><b>New word: ${esc(w.w)}.</b> ${esc(w.is)} Like ${esc(w.like)}.</p>${try_(t.id, 'Open the simulation')}</div></div>
  <h4>Apply it: the CTF challenge “${esc(c.title)}”</h4><p>${esc(c.brief)}</p>${evidence(c)}<p>${try_(c.id, 'Open the challenge')}</p>
  ${notes(c, n)}
  <div class="builds"><b>Builds towards</b>${goals(c.codes)}</div></article>`;
}
function extraPage(c) {
  const n = EXTRA[c.id]; if (!n) stop('no notes for ' + c.id);
  return `<article class="act extra" id="${anchor(c)}">
  <header>${c.cat ? flag(c.cat) : ''}<div><p class="eyebrow">${c.grade ? `Grade ${c.grade} CTF challenge` : `Practice for grade ${[...new Set(c.codes.map(x => parseInt(x)))].join(' and ')}`}</p><h3>${esc(c.title)}</h3></div></header>
  <p class="why"><b>Why it matters:</b> ${inline(n.why)}</p><p>${esc(c.brief)}</p>${evidence(c)}<p>${try_(c.id, 'Open the activity')}</p>
  ${notes(c, n)}
  <div class="builds"><b>Builds towards</b>${goals(c.codes)}</div></article>`;
}
const extras = b => [...PRACTICE, ...CHALLENGES.filter(c => c.grade)].filter(c => c.band === b);
const bandActs = b => [...CATS.map(cat => ({ id: `a-${b}-${cat}`, title: TOYS.find(t => t.band === b && t.cat === cat).title, html: stopPage(b, cat) })),
  ...extras(b).map(c => ({ id: anchor(c), title: c.title, html: extraPage(c) }))];

// ---------- Directives in book.md ----------
function directive(line) {
  const [name, ...rest] = line.split(' '), arg = rest.join(' ');
  if (name === 'band') {
    const b = +arg, row = (id, title, kind, codes) => [`[${title}](#${id})`, kind, codes.join(', ')];
    return table(['Activity', 'Question or type', 'Builds towards'], [
      ...CATS.map(cat => row(`a-${b}-${cat}`, TOYS.find(t => t.band === b && t.cat === cat).title, IDEAS[cat].ask, CHALLENGES.find(c => c.id === `b${b}-${cat}`).codes)),
      ...extras(b).map(c => row(anchor(c), c.title, c.grade ? `Grade ${c.grade} challenge` : 'Short practice', c.codes))
    ]) + bandActs(b).map(a => a.html).join('\n');
  }
  if (name === 'shot') return `<figure class="big"><img src="img/${rest[0]}.webp" alt="" loading="lazy"><figcaption>${inline(rest.slice(1).join(' '))}</figcaption></figure>`;
  if (name === 'spiral') return table(['Question', ...Object.values(BANDS).map(b => b.grades)], CATS.map(cat => [IDEAS[cat].ask, ...[1, 2, 3, 4].map(b => { const t = TOYS.find(x => x.band === b && x.cat === cat); return `[${t.title}](#a-${b}-${cat}), *${WORDS[t.word].w.toLowerCase()}*`; })]));
  if (name === 'words') return table(['Word', 'What it means', 'It is like'], Object.values(WORDS).sort((a, b) => a.w.localeCompare(b.w)).map(w => [`**${w.w}**`, w.is, w.like]));
  if (name === 'outcomes') return Object.keys(GRADES).map(g => `<h3>Grade ${g}</h3>` + table(['Code', 'Outcome', 'Activities'], Object.entries(OUT).filter(([c]) => parseInt(c) === +g).map(([c, o]) => { if (!o.acts.length) stop('no activity for ' + c); return [`**${c}**`, o.text, [...new Set(o.acts)].join('; ')]; }))).join('');
  if (name === 'answers') return [1, 2, 3, 4].map(b => fold(BANDS[b].grades, table(['Activity', 'Answer'], [...CHALLENGES, ...PRACTICE].filter(c => c.band === b).map(c => [`[${c.title}](#${anchor(c)})`, { html: answer(c, STOPS[c.id.slice(1)] || EXTRA[c.id]).map(inline).join('<br>') }])), 'answer')).join('');
  if (name === 'news') return STORIES.map(s => `<article class="story"><h3>${esc(s.title)}</h3><p class="small">${esc(s.when)}. Source: <a href="${esc(s.url)}">${esc(s.source)}</a>, read ${esc(s.read)}.</p><p>${esc(s.simple)}</p>${table(['Grades', 'Ask', 'Students make or do', 'Outcomes'], Object.entries(s.bands).map(([b, x]) => [BANDS[b].grades.replace('Grades ', ''), x.ask, x.make, x.codes.join(', ')]))}</article>`).join('');
  if (name === 'scenes') return DAY.map(d => {
    const top = Math.max(...Object.keys(d.levels)), v = d.levels[top], good = v.options.find(o => o[1]), s = SCENES[d.id]; if (!s) stop('no notes for scene ' + d.id);
    const from = { 1: 'All grades', 2: 'Grades 4–12', 3: 'Grades 7–12' }[Math.min(...Object.keys(d.levels))];
    return `<article class="scene" id="s-${d.id}"><img src="../images/${d.id}.webp" alt="" loading="lazy"><div><p class="eyebrow">${d.time} · ${from}</p><h3>${esc(d.title)}</h3><p><b>The point:</b> ${inline(s[0])}</p><p><b>Listen for:</b> ${inline(s[1])}</p>${fold('Show the sound choice', `<p><b>${esc(v.ask)}</b> ${esc(good[0])}</p><p>${esc(good[2])}</p>`, 'answer')}<p>${try_(d.id, 'Open the scene')}</p></div></article>`;
  }).join('');
  if (name === 'include') {
    const [f, h] = arg.split('#'), s = read('curriculum/' + f), a = s.search(new RegExp(`^#{2,3} ${h}$`, 'm')); if (a < 0) stop('cannot find ' + arg);
    const depth = s.slice(a).match(/^#+/)[0].length, body = s.slice(a).split('\n').slice(1), end = body.findIndex(l => new RegExp(`^#{1,${depth}} `).test(l));
    return md(body.slice(0, end < 0 ? undefined : end).join('\n'), 1);
  }
  stop('unknown directive ' + name);
}

// ---------- The book ----------
const chapters = read('guide/book.md').split(/^# /m).slice(1).map((s, i) => {
  const [title, ...L] = s.split('\n'), id = L[0].match(/^@id (\S+)/)[1], lead = L[1].match(/^@lead (.+)/)[1];
  return { n: i + 1, title, id, lead, body: md(L.slice(2).join('\n')), band: (s.match(/^@@band (\d)/m) || [])[1] };
});
const FIRST_BACK = chapters.findIndex(c => c.id === 'words');
const PARTS = { start: 'Get ready', thinking: 'Teach well', band1: 'The activities', news: 'Plan and grow', words: 'Look it up' };
const contents = pages => chapters.map(c => `${PARTS[c.id] ? `${c.n > 1 ? '</ul>' : ''}<p class="part">${PARTS[c.id]}</p><ul>` : ''}<li><a href="#${c.id}"><span>${esc(c.title)}</span>${pages ? `<i></i><em>${pages[c.id] || ''}</em>` : ''}</a>${c.band && !pages ? `<ul>${bandActs(+c.band).map(a => `<li><a href="#${a.id}">${esc(a.title)}</a></li>`).join('')}</ul>` : ''}</li>`).join('') + '</ul>';
const eyebrow = c => `Chapter ${c.n}`;
const size = f => fs.existsSync(path.join(__dirname, f)) ? (fs.statSync(path.join(__dirname, f)).size / 1048576).toFixed(1) + ' MB' : '';
const page = (print, pages) => `<!DOCTYPE html>
<html lang="en"${print ? ' class="print" data-theme="light"' : ''}>
<head>
<meta charset="utf-8">
<title>Cyber news pathway: teachers’ guide</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A plain guide for teachers: how to teach cybersecurity to grades 1 to 12 with the Cyber news pathway, activity by activity.">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,500;0,600;1,400&family=Barlow+Condensed:wght@600;700&display=swap">
<link rel="stylesheet" href="guide.css?v=1">
</head>
<body>
<!-- Made by guide/build.js. Edit book.md or activities.js, not this file. -->
<header class="cover">
  <p class="back"><a href="../">Cyber news pathway</a></p>
  <h1>Teachers’ guide</h1>
  <p class="sub">How to teach cybersecurity with real news, small simulations and good questions. Grades 1 to 12.</p>
  <div class="faces">${[1, 5, 8, 12].map(g => `<img src="../images/nadia-${g}.webp" alt="">`).join('')}</div>
  <p class="edition">First edition, December 2026</p>
  ${print ? '<p class="edition">computing.sg/cybersec/guide</p>' : `<p><a class="get" href="teachers-guide.pdf">Download the PDF book</a> <span class="small">${size('teachers-guide.pdf')}, A4, ready to print</span></p>`}
</header>
<div class="layout">
<nav id="contents" aria-label="Contents">${print ? `<h2>Contents</h2>${contents(pages || {})}` : `<details open><summary>Contents</summary>${contents()}</details>`}</nav>
<main>
<!-- The invented addresses are evidence. Without this mark, Cloudflare replaces them with "[email protected]". -->
<!--email_off-->
${chapters.map(c => `<section class="chapter" id="${c.id}"><p class="eyebrow num">${eyebrow(c)}</p><h2>${esc(c.title)}</h2><p class="lead">${inline(c.lead)}</p>
${c.body}
</section>`).join('\n')}
<!--/email_off-->
<footer><p>Nadia is not a real person. Her portraits and the photographs of places and objects were made with AI (Google Nano Banana). All messages, logs and accounts in the activities are invented.</p>${print ? '' : '<p><a href="#contents">Back to contents</a> · <a href="../">Open the site</a></p>'}</footer>
</main>
</div>
${print ? '' : `<script>
// Small screens start with the contents folded. Printing the web page opens every answer.
const c = document.querySelector('#contents details');
if (matchMedia('(max-width:900px)').matches) c.open = false;
c.onclick = e => { if (e.target.closest('a') && matchMedia('(max-width:900px)').matches) c.open = false; };
let shut = [];
addEventListener('beforeprint', () => { shut = [...document.querySelectorAll('details:not([open])')]; shut.forEach(d => d.open = true); });
addEventListener('afterprint', () => shut.forEach(d => d.open = false));
</script>`}
</body>
</html>`;

(async () => {
  const { chromium } = require('playwright'), browser = await chromium.launch();
  if (process.argv.includes('--shots')) await shots(browser);
  const tmp = path.join(__dirname, 'print.tmp.html'), pdf = path.join(__dirname, 'teachers-guide.pdf');
  const p = await browser.newPage(); let pages = null;
  try {
    // First pass finds the page of each chapter, second pass prints those numbers in the contents list.
    for (let pass = 0; pass < 2; pass++) {
      fs.writeFileSync(tmp, page(true, pages).replace(/<details/g, '<details open').replace(/ loading="lazy"/g, '').replace(/Show the (answer|sound choice)/g, (_, x) => x === 'answer' ? 'Answer' : 'Sound choice')
        .replace(/src="([^"]+\.webp)"/g, (_, f) => `src="data:image/webp;base64,${fs.readFileSync(path.join(__dirname, f)).toString('base64')}"`));
      await p.goto('file://' + tmp, { waitUntil: 'networkidle' }); await p.evaluate(async () => {
        await document.fonts.ready;
        // The PDF stores JPEG pictures as they are, which keeps the file small.
        for (const i of document.images) { if (!i.src.startsWith('data:image/webp')) continue; await i.decode(); const k = document.createElement('canvas'); k.width = i.naturalWidth; k.height = i.naturalHeight; const x = k.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, k.width, k.height); x.drawImage(i, 0, 0); i.src = k.toDataURL('image/jpeg', .85); await i.decode(); }
      });
      await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
      const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { maxBuffer: 1e8 }).toString().split('\f'), found = {};
      chapters.forEach(c => { const n = text.findIndex(t => new RegExp(`^\\s*${eyebrow(c)}\\s*$`, 'mi').test(t)); if (n < 0) stop('no page found for ' + c.title); found[c.id] = n + 1; });
      if (pass && JSON.stringify(found) !== JSON.stringify(pages)) stop('page numbers moved between passes');
      pages = found;
    }
  } finally { fs.rmSync(tmp, { force: true }); await browser.close(); }
  fs.writeFileSync(path.join(__dirname, 'index.html'), page(false));
  console.log(`Built ${chapters.length} chapters. PDF ${size('teachers-guide.pdf')}.`);
})().catch(e => stop(e.stack));

// Pictures of each simulation after "I'm stuck" has shown a solution.
async function shots(browser) {
  const dir = path.join(__dirname, 'img'); fs.mkdirSync(dir, { recursive: true });
  const c = await browser.newContext({ viewport: { width: 560, height: 1400 }, deviceScaleFactor: 1.5, colorScheme: 'light' });
  const p = await c.newPage(), save = async (loc, name) => {
    const png = await loc.screenshot();
    const webp = await p.evaluate(async b64 => { const i = new Image(); i.src = 'data:image/png;base64,' + b64; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; k.getContext('2d').drawImage(i, 0, 0); return k.toDataURL('image/webp', .82).split(',')[1]; }, png.toString('base64'));
    fs.writeFileSync(path.join(dir, name + '.webp'), Buffer.from(webp, 'base64'));
  };
  for (const g of [1, 5, 8, 11]) {
    await p.goto('file://' + path.join(root, 'index.html')); await p.evaluate(() => localStorage.clear()); await p.reload();
    await p.click(`[data-grade="${g}"]`);
    for (const id of await p.$$eval('#stops [data-toy]', x => x.map(y => y.dataset.toy))) {
      await p.click(`#stops [data-toy="${id}"]`);
      for (let i = 0; i < 3; i++) await p.click('[data-act="stuck"]');
      await p.waitForSelector('#toy-end .won-box', { timeout: 20000 }); await p.waitForTimeout(500);
      await save(p.locator('#toy'), id); await p.click('#lab [data-act="close"]');
    }
  }
  await p.setViewportSize({ width: 1200, height: 900 }); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click('[data-grade="5"]'); await p.waitForTimeout(1500);
  await save(p.locator('.sea'), 'map'); await c.close();
}
