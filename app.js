{
const BANDS = {
  1: { name: 'Notice and tell', grades: 'Grades 1–3', line: 'Speak up, be kind, and know what to keep private.', pts: 100 },
  2: { name: 'Check and protect', grades: 'Grades 4–6', line: 'Question what you see, spot scams, and secure your accounts.', pts: 200 },
  3: { name: 'Explain and investigate', grades: 'Grades 7–9', line: 'Judge on evidence, understand attacks, and model threats.', pts: 300 },
  4: { name: 'Defend and influence', grades: 'Grades 10–12', line: 'Act with permission, manage risk, and advise others.', pts: 400 }
};
const KEY = 'cyber-news-pathway-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const bandOf = g => Math.ceil(g / 3);
const returning = () => { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } };

// S.home is the learner's own grade. S.grade is the grade on screen, which differs while they explore.
let S = { home: 0, grade: 6, story: 'maybank', won: {}, hints: {}, day: {}, log: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* start fresh */ }
if (!GRADES[S.grade]) S.grade = 6;
if (!GRADES[S.home]) S.home = returning() ? +S.grade : 0; // Learners from before S.home existed keep their grade.
S.grade = S.home || 6;
delete S.done; // Ticks made by hand in an earlier version. Outcomes are now ticked by activities alone.
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };

// International signal flags: K, D, U ("you are running into danger"), S and C ("yes").
const FLAGS = {
  identity: '<path fill="#ffd21f" d="M0 0h30v40H0z"/><path fill="#0b4ea2" d="M30 0h30v40H30z"/>',
  data: '<path fill="#ffd21f" d="M0 0h60v40H0z"/><path fill="#0b4ea2" d="M0 10h60v20H0z"/>',
  scams: '<path fill="#fff" d="M0 0h60v40H0z"/><path fill="#d3202f" d="M0 0h30v20H0zM30 20h30v20H30z"/>',
  systems: '<path fill="#fff" d="M0 0h60v40H0z"/><path fill="#0b4ea2" d="M18 12h24v16H18z"/>',
  judgement: '<path fill="#0b4ea2" d="M0 0h60v40H0z"/><path fill="#fff" d="M0 8h60v24H0z"/><path fill="#d3202f" d="M0 16h60v8H0z"/>'
};
const flag = cat => `<svg viewBox="-1 -1 62 42" aria-hidden="true">${FLAGS[cat]}<path fill="none" stroke="#10151c" stroke-width="1.5" d="M0 0h60v40H0z"/></svg>`;

const outcome = code => { const m = /^(\d+)([AKS])(\d)$/.exec(code); return GRADES[m[1]][m[2]][m[3] - 1]; };
const codeLine = codes => codes.map(c => `<li><b>${c}</b> ${esc(outcome(c))}</li>`).join('');
const PLAY = [...CHALLENGES, ...PRACTICE];
const gradesOf = c => c.grade ? `Grade ${c.grade}` : BANDS[c.band].grades;
const points = c => BANDS[c.band].pts * (S.hints[c.id] ? 0.75 : 1);
const levelOf = g => Math.min(bandOf(g), 3);

// S.log keeps the days on which each activity was finished, such as { 'b1-data': ['2026-12-28'] }.
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const record = key => { const l = S.log[key] || (S.log[key] = []); if (!l.includes(today())) l.push(today()); save(); };
// Work finished before the log existed has no date, so count it from today.
for (const key of [...Object.keys(S.won), ...Object.keys(S.day)]) if (!S.log[key]) record(key);

// Every activity linked to an outcome. The outcome is achieved once all of them are done.
// It then grows stronger each time one of them is finished again on a later day, twice at most.
const activities = code => [
  ...PRACTICE.filter(c => c.codes.includes(code)).map(c => ({ key: c.id, kind: 'Practice', title: c.title, play: c.id, done: !!S.won[c.id] })),
  ...CHALLENGES.filter(c => c.codes.includes(code)).map(c => ({ key: c.id, kind: 'CTF', title: c.title, play: c.id, done: !!S.won[c.id] })),
  ...DAY.flatMap(d => Object.keys(d.levels).filter(l => d.levels[l].codes.includes(code)).map(l => ({ key: d.id + l, kind: 'Nadia’s day', title: d.title, scene: d.id, done: !!S.day[d.id + l] })))
];
const LEVELS = ['', 'Achieved', 'Stronger', 'Strongest'];
function status(code) {
  const a = activities(code), n = a.filter(x => x.done).length, all = a.length > 0 && n === a.length;
  if (!all) return { a, n, all, level: 0 };
  const logs = a.map(x => [...S.log[x.key]].sort()), first = logs.map(l => l[0]).sort().at(-1);
  const later = [...new Set(logs.flat())].filter(d => d > first).sort(), last = later.at(-1) || first, level = 1 + Math.min(2, later.length);
  const ready = level < 3 && today() > last;
  // Suggest the activity that was left alone the longest.
  const next = ready ? a[logs.map((l, i) => [l.at(-1), i]).sort()[0][1]].key : null;
  return { a, n, all, level, ready, next };
}
const mark = on => `<svg class="mark ${on ? 'full' : ''}" viewBox="0 0 24 24" role="img" aria-label="${on ? 'Achieved' : 'Not achieved yet'}"><rect x="1.5" y="1.5" width="21" height="21" rx="4"/>${on ? '<path d="M6 12.5l4 4 8-9"/>' : ''}</svg>`;
// Square steps are activities. Round steps are later practice.
const meter = s => `<span class="steps-bar" aria-hidden="true">${s.a.map((_, i) => `<i class="${i < s.n ? 'fill' : ''}"></i>`).join('')}<i class="dot ${s.level > 1 ? 'fill' : ''}"></i><i class="dot ${s.level > 2 ? 'fill' : ''}"></i></span>`;
const stateOf = s => !s.all ? `${s.n} of ${s.a.length} ${s.a.length === 1 ? 'activity' : 'activities'} done` :
  s.level === 3 ? 'Strongest. You came back to this twice.' : `${LEVELS[s.level]}. ${s.ready ? `Practise again now to make it ${LEVELS[s.level + 1].toLowerCase()}.` : 'Practise again another day to make it stronger.'}`;
// What finishing this activity now would do for one outcome.
const effect = (s, key) => {
  if (!s.all) return s.a.find(x => x.key === key).done ? `${stateOf(s)}. Finish the others to achieve it.` : s.n === s.a.length - 1 ? 'Finish this to achieve it.' : `This takes you from ${s.n} to ${s.n + 1} of ${s.a.length} activities.`;
  return s.ready ? `${LEVELS[s.level]}. Finish this again to make it ${LEVELS[s.level + 1].toLowerCase()}.` : stateOf(s);
};
const isMine = code => parseInt(code) === +S.grade;
// Show outcomes of the grade on screen, and fold away those of other grades. If there are none to show, show them all.
const split = (codes, list) => {
  const mine = codes.filter(isMine), rest = codes.filter(c => !isMine(c));
  if (!mine.length || !rest.length) return list(codes);
  return `${list(mine)}<details class="more"><summary>Also builds ${rest.length} ${rest.length === 1 ? 'outcome' : 'outcomes'} from other grades</summary>${list(rest)}</details>`;
};
const goals = (codes, key, finished) => split(codes, some => `<ul class="goals">${some.map(c => { const s = status(c); return `<li>${mark(s.all)}<div><button type="button" data-goal="${c}" aria-label="Show outcome ${c} in the learning pathway">${c}</button> ${esc(outcome(c))}<small>${meter(s)}${finished ? stateOf(s) : effect(s, key)}</small></div></li>`; }).join('')}</ul>`);

const LOOKS = {
  1: 'Nadia in Grade 1, with pigtails and yellow ribbons, waving hello', 2: 'Nadia in Grade 2, with pigtails, hugging a book', 3: 'Nadia in Grade 3, holding up a toy robot',
  4: 'Nadia in Grade 4, with a ponytail, holding a tablet', 5: 'Nadia in Grade 5, with a braid, holding a magnifying glass', 6: 'Nadia in Grade 6, holding a padlock',
  7: 'Nadia in Grade 7, holding a notebook', 8: 'Nadia in Grade 8, holding a small circuit board', 9: 'Nadia in Grade 9, holding a laptop',
  10: 'Nadia in Grade 10, holding a laptop covered in stickers', 11: 'Nadia in Grade 11, in a navy blazer, holding a folder', 12: 'Nadia in Grade 12, in a navy blazer, smiling and holding a laptop'
};
const statuses = g => ['A', 'K', 'S'].flatMap(k => GRADES[g][k].map((_, i) => status(g + k + (i + 1))));
// The one step to suggest for the grade on screen. An activity of the preferred kind comes first,
// then the one that builds the most unfinished outcomes, then one that is ready to strengthen.
function nextUp(prefer) {
  const all = statuses(S.grade), found = new Map();
  for (const s of all) if (!s.all) for (const x of s.a) if (!x.done) found.set(x.key, { ...x, score: (found.get(x.key)?.score || (x.kind === prefer ? 100 : 0)) + 1 });
  if (found.size) return [...found.values()].sort((a, b) => b.score - a.score)[0];
  const again = all.filter(s => s.ready).map(s => s.a.find(x => x.key === s.next));
  return again.find(x => x.kind === prefer) || again[0] || null;
}
const finished = () => statuses(S.grade).every(s => s.all);
const canMoveUp = () => +S.grade === +S.home && S.home < 12 && finished();
const nextLabel = x => `${x.done ? 'Strengthen' : 'Next'} for Grade ${S.grade}: ${esc(x.title)}`;

let shown = ''; // the view on screen
const VIEW_KIND = { ctf: 'CTF', day: 'Nadia’s day' }; // the suggested step stays in this view when it can
let picking = false; // the grade picker is open
function drawTrail() {
  $('views').hidden = $('trail').hidden = !S.home;
  $('picker').hidden = !!S.home && !picking;
  $('picker-title').textContent = S.home ? 'Explore another grade' : 'Which grade are you in?';
  $('picker-note').textContent = S.home ? `Have a look around. Grade ${S.home} stays your grade, and your progress is kept.` : 'You will see one grade at a time. You can explore the others whenever you like.';
  if (!S.home) return;
  const all = statuses(S.grade), n = all.filter(s => s.all).length, ready = all.filter(s => s.ready).length, most = all.filter(s => s.level === 3).length, x = nextUp(VIEW_KIND[shown]);
  const away = +S.grade !== +S.home;
  const say = `${n === all.length ? `All ${n}` : `${n} of ${all.length}`} outcomes achieved${most ? `, ${most} at strongest` : ''}.${ready ? ` ${ready} ready to strengthen today.` : ''}`;
  $('trail').className = away ? 'away' : '';
  $('trail').innerHTML = `<img src="images/nadia-${S.grade}-face.webp?v=2" alt="" width="192" height="192">
    <div class="where"><b id="trail-title" tabindex="-1">${away ? `You are exploring Grade ${S.grade}` : `Your grade: Grade ${S.grade}`}</b><span id="tally" role="status">${say}</span></div>
    <div class="ways">${away ? `<button type="button" class="go" data-to="back">Back to Grade ${S.home}</button><button type="button" class="quiet" data-to="settle">Make Grade ${S.grade} my grade</button>` :
    `${x ? `<button type="button" class="go" data-to="next"><small>${x.done ? 'Practise again to strengthen' : 'Your next step'}</small>${esc(x.title)}</button>` : ''}${canMoveUp() ? `<button type="button" class="${x ? 'quiet' : 'go'}" data-to="up">Move up to Grade ${+S.home + 1}</button>` : ''}`}
    <button type="button" class="quiet" data-to="pick" aria-expanded="${picking}" aria-controls="picker">Other grades</button></div>`;
}
function drawGrades() {
  $('grades').innerHTML = Object.keys(GRADES).map(g => `<button type="button" data-grade="${g}" aria-label="Grade ${g}${+g === +S.home ? ', your grade' : ''}" aria-pressed="${!!S.home && +g === +S.grade}"><img src="images/nadia-${g}-face.webp?v=2" alt="" width="192" height="192"><span>${g}${+g === +S.home ? ' <em>You</em>' : ''}</span></button>`).join('');
}
function drawLearn() {
  const b = BANDS[bandOf(S.grade)], g = GRADES[S.grade];
  $('band-name').textContent = `Grade ${S.grade}: ${b.name}`;
  $('band-line').textContent = b.line;
  $('says').textContent = `“${SAYS[S.grade]}”`;
  for (const id of ['who', 'who-day']) { $(id).src = `images/nadia-${S.grade}.webp?v=2`; $(id).alt = `${LOOKS[S.grade]}`; }
  $('outcomes').innerHTML = [['A', 'Attitudes'], ['K', 'Knowledge'], ['S', 'Skills']].map(([k, name]) => `<div><h3>${name}</h3>${g[k].map((t, i) => {
    const code = S.grade + k + (i + 1), s = status(code);
    return `<div class="out" data-code="${code}" tabindex="-1">${mark(s.all)}<div>${esc(t)}<small>${meter(s)}${code}. ${stateOf(s)}</small>
      <div class="todo">${s.a.map(x => `<button type="button" class="${x.key === s.next ? 'again' : x.done ? 'did' : ''}" ${x.play ? `data-play="${x.play}"` : `data-open="${x.scene}"`}><span>${x.key === s.next ? 'Practise again' : x.done ? 'Done' : x.kind}</span>${esc(x.title)}</button>`).join('')}</div></div></div>`;
  }).join('')}</div>`).join('');
  drawTrail();
  drawLesson();
}
function drawLesson() {
  const band = bandOf(S.grade), list = STORIES.filter(s => s.bands[band]);
  const s = list.find(x => x.id === S.story) || list[0], t = s.bands[band];
  $('story').innerHTML = list.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.title)} (${esc(x.when)})</option>`).join('');
  const linked = CHALLENGES.filter(c => c.band === band && c.story === s.id && (!c.grade || c.grade === +S.grade));
  const facts = band === 1 ? `<p class="ask">${esc(s.simple)}</p>` : `<ul>${s.known.map(k => `<li>${esc(k)}</li>`).join('')}</ul><p><b>Not known yet:</b> ${esc(s.unknown.join('. '))}.</p>`;
  $('lesson').innerHTML = `<ol class="steps">
    <li><h3>Name the facts</h3>${facts}<p class="note"><a href="${esc(s.url)}" rel="noopener">${esc(s.source)}</a>, read ${esc(s.read)}. Check for updates before class.</p></li>
    <li><h3>Examine it</h3><p class="ask">${esc(t.ask)}</p></li>
    <li><h3>Work out what we can do</h3>${split(t.codes, some => `<ul>${codeLine(some)}</ul>`)}</li>
    <li><h3>Show it</h3><p>${esc(t.make)}</p><p><b>Grade ${S.grade} news task:</b> ${esc(GRADES[S.grade].apply)}</p>
    ${linked.length ? `<div class="acts">${linked.map(c => `<button type="button" class="go" data-play="${c.id}">${S.won[c.id] ? 'Replay' : 'Play'}: ${esc(c.title)}</button>`).join('')}</div>` : ''}</li></ol>`;
}
function drawBoard() {
  const band = bandOf(S.grade), own = CHALLENGES.filter(c => c.band === band && (!c.grade || c.grade === +S.grade)), won = own.filter(c => S.won[c.id]);
  const total = CHALLENGES.filter(c => S.won[c.id]).reduce((n, c) => n + points(c), 0), fit = own.filter(c => c.codes.some(isMine)).length;
  $('score').textContent = `${won.length} of ${own.length} flags for ${own.some(c => c.grade) ? `grade ${S.grade}` : BANDS[band].grades.toLowerCase()}, ${total} points in all`;
  $('meter').value = won.length; $('meter').max = own.length;
  $('board-note').textContent = fit ? `${fit === 1 ? 'The flag' : `The ${fit} flags`} marked “For Grade ${S.grade}” ${fit === 1 ? 'builds' : 'build'} your outcomes. The others are good extra practice at your level.` :
    `These flags are good extra practice at your level. Your Grade ${S.grade} outcomes are built in practice activities and Nadia’s day.`;
  const heads = `<div class="row heads"><div></div>${CATEGORIES.map(c => `<div class="cat">${flag(c.id)}${c.name}</div>`).join('')}</div>`;
  // One row for each band, and one for each grade that has flags of its own.
  const rows = [...new Set(CHALLENGES.map(c => c.grade).filter(Boolean))].map(g => ({ b: bandOf(g), g })).concat([1, 2, 3, 4].map(b => ({ b })));
  const isOwn = r => r.b === band && (!r.g || r.g === +S.grade);
  const row = r => `<div class="row ${isOwn(r) ? 'now' : ''}"><div><b>${BANDS[r.b].name}</b><span>${r.g ? `Grade ${r.g}` : BANDS[r.b].grades}</span></div>${CATEGORIES.map(cat => {
    const c = CHALLENGES.find(x => x.band === r.b && x.grade === r.g && x.cat === cat.id), w = S.won[c.id], mine = c.codes.some(isMine);
    const tag = mine ? `For Grade ${S.grade}` : isOwn(r) ? 'Extra practice' : '';
    return `<button type="button" class="tile ${w ? 'won' : ''} ${mine ? 'mine' : ''}" data-play="${c.id}" aria-label="${cat.name}, ${gradesOf(c)}: ${esc(c.title)}, ${points(c)} points${tag ? `, ${tag}` : ''}${w ? ', captured' : ''}">${w ? flag(cat.id) : ''}<i>${points(c)}</i>${esc(c.title)}${tag ? `<small>${tag}</small>` : ''}</button>`;
  }).join('')}</div>`;
  $('board').innerHTML = heads + rows.filter(isOwn).map(row).join('');
  $('board-more').innerHTML = heads + rows.filter(r => !isOwn(r)).sort((a, b) => a.b - b.b || (a.g || 0) - (b.g || 0)).map(row).join('');
}

// One open challenge at a time.
let C = null, A = null, solved = false; // solved: finished during this visit
const norm = s => s.toLowerCase().replace(/^\s*flag\s*\{/, '').replace(/[^a-z0-9]/g, '');
const fnv = s => { let h = 2166136261; for (const ch of norm(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
const shift = (t, k) => t.replace(/[A-Z]/g, ch => String.fromCharCode((ch.charCodeAt(0) - 65 - k + 26) % 26 + 65));
const btn = (n, label, on, name) => `<button type="button" class="${on ? 'on' : ''}" data-set="${n}" aria-pressed="${on}" ${name ? `aria-label="${esc(name)}"` : ''}>${esc(label)}</button>`;

const evidence = c => (c.log ? `<pre tabindex="0">${esc(c.log.join('\n'))}</pre>` : '') +
  (c.table ? `<div class="scroll" tabindex="0"><table><thead><tr>${c.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.table.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '');
function bodyOf(c) {
  if (c.kind === 'sort') return c.items.map(([t], i) => `<div class="item"><span>${esc(t)}</span><div class="opts" role="group" aria-label="${esc(t)}">${c.groups.map((g, j) => btn(`${i}:${j}`, g, A[i] === j)).join('')}</div></div>`).join('');
  if (c.kind === 'pick') return c.items.map(([t], i) => `<button type="button" class="pick ${A[i] ? 'on' : ''}" data-set="${i}" aria-pressed="${!!A[i]}">${esc(t)}</button>`).join('');
  if (c.kind === 'order') return `<ol>${A.map((n, i) => `<li><div class="item"><span>${esc(c.items[n])}</span><div class="opts"><button type="button" data-set="${i}:-1" aria-label="Move up: ${esc(c.items[n])}" ${i ? '' : 'disabled'}>Up</button><button type="button" data-set="${i}:1" aria-label="Move down: ${esc(c.items[n])}" ${i < A.length - 1 ? '' : 'disabled'}>Down</button></div></div></li>`).join('')}</ol>`;
  if (c.kind === 'budget') {
    const cost = c.items.reduce((n, x, i) => n + (A[i] ? x[1] : 0), 0), cut = c.items.reduce((n, x, i) => n + (A[i] ? x[2] : 0), 0);
    return c.items.map(([t, k, v], i) => `<button type="button" class="pick ${A[i] ? 'on' : ''}" data-set="${i}" aria-pressed="${!!A[i]}">${esc(t)}: costs ${k}, removes ${v} risk</button>`).join('') + `<p><b>Spent ${cost} of ${c.budget}. Risk removed: ${cut}.</b></p>`;
  }
  let h = evidence(c);
  if (c.tool === 'cipher') h += `<p class="plain" id="plain">${esc(shift(c.cipher, 0))}</p><label for="shift">Shift back by <b id="by">0</b></label><input id="shift" type="range" min="0" max="25" value="0">`;
  if (c.tool === 'hash') h += `<p>Published hash: <code>${c.published}</code></p>` + c.notices.map((n, i) => `<div class="item"><span><b>Notice ${'ABC'[i]}.</b> ${esc(n)}<br><code id="h${i}"></code></span><button type="button" class="quiet" data-hash="${i}">Compute hash</button></div>`).join('');
  return h;
}
function draw() {
  const c = C, s = STORIES.find(x => x.id === c.story), won = S.won[c.id];
  $('play-body').innerHTML = `<div class="bar">${s ? flag(c.cat) : ''}<div><h2 id="play-title">${esc(c.title)}</h2><p>${s ? `${gradesOf(c)}, ${points(c)} points. Inspired by: ${esc(s.title)}` : `Grade ${parseInt(c.codes[0])} practice`}</p></div><button type="button" class="quiet" data-act="close" style="margin:0">Close</button></div>
    <p class="lead">${esc(c.brief)}</p>${solved ? '' : `<div class="aim"><h3>Finishing this builds</h3>${goals(c.codes, c.id)}</div>`}<div id="task">${bodyOf(c)}</div>
    ${c.kind === 'flag' ? `<form id="answer"><label for="flag">Your flag (${esc(c.format)})<input id="flag" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="FLAG{...}"></label><button class="go">Submit flag</button></form>` : '<div class="acts"><button type="button" class="go" data-act="check">Check my answer</button></div>'}
    <p class="msg" id="msg" role="status"></p>
    <div id="hint">${S.hints[c.id] && !won ? `<p><b>Hint:</b> ${esc(c.hint)}</p>` : solved ? '' : `<button type="button" class="quiet" data-act="hint" style="margin:0">Show a hint${s && !won ? ` (costs ${BANDS[c.band].pts / 4} points)` : ''}</button>`}</div>
    <div id="after">${solved ? debrief(c) : ''}</div>`;
}
// The way on after an activity. It stays in the grade on screen, and prefers the same kind of activity.
const onward = kind => {
  const x = nextUp(kind);
  return x && !x.done ? `<button type="button" class="go" data-act="next">${nextLabel(x)}</button>` : canMoveUp() ? `<button type="button" class="go" data-act="up">Move up to Grade ${+S.home + 1}</button>` : x ? `<button type="button" class="go" data-act="next">${nextLabel(x)}</button>` : '';
};
const debrief = c => `<div class="won-box">${c.story ? flag(c.cat) : ''}<h3>${c.story ? 'Flag captured' : 'Practice complete'}</h3><p>${esc(c.learn)}</p><p><b>Talk about it:</b> ${esc(c.talk)}</p><p><b>Your outcomes now</b></p>${goals(c.codes, c.id, true)}
  <div class="acts">${c.story ? '<button type="button" class="quiet" data-act="lesson">See the news lesson</button>' : '<button type="button" class="quiet" data-act="close">Back to my outcomes</button>'}${onward(c.story ? 'CTF' : 'Practice')}</div></div>`;
function open(id) {
  C = PLAY.find(c => c.id === id);
  A = C.kind === 'order' ? C.items.map((_, i) => i) : C.items ? C.items.map(() => C.kind === 'sort' ? null : false) : null;
  solved = false; draw();
  if (!$('play').open) $('play').showModal();
  $('play').scrollTop = 0;
}
function judge(ok, why) {
  $('msg').className = 'msg' + (ok ? '' : ' wrong');
  $('msg').textContent = ok ? 'Correct.' : why;
  if (!ok) return;
  S.won[C.id] = true; record(C.id); solved = true; drawBoard(); drawLearn(); drawDay();
  draw(); $('msg').textContent = 'Correct.';
  $('after').scrollIntoView({ block: 'nearest' });
}
function check() {
  const c = C;
  if (c.kind === 'sort') {
    if (A.includes(null)) return judge(false, 'Place every item first.');
    const n = c.items.filter((x, i) => x[1] === A[i]).length;
    return judge(n === c.items.length, `${n} of ${c.items.length} are in the right group. Look again.`);
  }
  if (c.kind === 'pick') {
    const need = c.items.filter(x => x[1]).length, right = c.items.filter((x, i) => x[1] && A[i]).length, extra = c.items.filter((x, i) => !x[1] && A[i]).length;
    return judge(right === need && !extra, `You found ${right} of ${need}${extra ? `, and ${extra} of your choices should not be there` : ''}.`);
  }
  if (c.kind === 'order') return judge(c.answer.every((n, i) => n === A[i]), 'Not in the right order yet. What must happen before anything else?');
  const cost = c.items.reduce((n, x, i) => n + (A[i] ? x[1] : 0), 0), cut = c.items.reduce((n, x, i) => n + (A[i] ? x[2] : 0), 0);
  judge(cost <= c.budget && cut === c.target, cost > c.budget ? 'That is over budget.' : 'A better set of controls fits this budget.');
}

// Nadia's day: one open scene at a time. T holds the options tried in this visit.
let D = null, T = [], redo = false; // redo: practising a finished scene again
const scenes = () => DAY.filter(d => d.levels[levelOf(S.grade)]);
const seen = d => S.day[d.id + levelOf(S.grade)];
const forMe = d => d.levels[levelOf(S.grade)].codes.some(isMine);
const hour = t => { const [h, m] = t.split(':').map(Number); return h + m / 60; };
const at = t => ((hour(t) - 2) / 21 * 100).toFixed(2) + '%';
const para = list => list.map(t => `<p>${esc(t)}</p>`).join('');

function drawDay() {
  const list = scenes(), n = k => list.filter(d => d.kind === k).length;
  if (!list.includes(D)) { D = list.find(d => forMe(d) && !seen(d)) || list.find(d => !seen(d)) || list[0]; T = []; redo = false; }
  $('hello').innerHTML = para(NADIA[levelOf(S.grade)].map(t => t.replace('{g}', S.grade)));
  const mine = list.filter(forMe);
  $('mine').innerHTML = mine.length ? `<h3>Start with these for Grade ${S.grade}</h3><div class="todo">${mine.map(d => `<button type="button" class="${seen(d) ? 'did' : ''}" data-scene="${d.id}" ${d === D ? 'aria-current="step"' : ''}><span>${seen(d) ? 'Done' : d.time}</span>${esc(d.title)}</button>`).join('')}</div><h3>The whole day, if you want more</h3>` : '';
  $('clock').innerHTML = `<p class="rest" style="left:${at(REST.from)};width:${(hour(REST.to) - hour(REST.from)) / 21 * 100}%">${esc(REST.text)}</p>` + list.map(d =>
    `<button type="button" class="${d.kind} ${seen(d) ? 'seen' : ''}" style="left:${at(d.time)}" data-scene="${d.id}" ${d === D ? 'aria-current="step"' : ''} aria-label="${d.time}, ${esc(d.title)}${seen(d) ? ', done' : ''}">${d.time}<span>${esc(d.title)}</span></button>`).join('');
  $('share').textContent = `${list.filter(seen).length} of ${list.length} moments done. ${n('build') + n('watch')} happen before an incident or while I’m watching for one, and ${n('respond')} happen during one.`;
  drawScene(); drawAdvice();
}
function drawScene() {
  const L = levelOf(S.grade), v = D.levels[L], done = seen(D) && !redo, key = D.id + L, list = scenes(), next = list[list.indexOf(D) + 1];
  $('scene').innerHTML = `<div class="open"><div><p class="when"><b>${D.time}</b> ${KINDS[D.kind]}</p><h2 id="scene-title">${esc(D.title)}</h2></div><img src="images/${D.id}.webp" alt="" width="608" height="440"></div>
    ${done ? '' : `<div class="aim"><h3>Finishing this builds</h3>${goals(v.codes, key)}</div>`}
    <div class="mind"><div class="think"><h3>Thinking aloud</h3>${para(v.think)}</div>
    ${L > 1 && (D.log || D.table) ? `<div class="desk"><h3>On my screen</h3>${evidence(D)}</div>` : ''}</div>
    <h3>${esc(v.ask)}</h3>
    <div class="tries">${v.options.map(([t, ok, why], i) => { const tried = T.includes(i) || (done && ok); return `<button type="button" class="pick ${tried ? (ok ? 'on' : 'off') : ''}" data-try="${i}" aria-pressed="${tried}">${esc(t)}</button>${tried ? `<p class="reply">${ok ? '<b>That’s what I do.</b> ' : '<b>I think it through.</b> '}${esc(why)}</p>` : ''}`; }).join('')}</div>
    <div id="told" role="status">${done ? `<div class="after"><p class="lead">${esc(v.after)}</p>
      <p class="tip"><b>You can do this too.</b> ${esc(v.tip)}</p>
      ${bandOf(S.grade) === 4 && v.pro ? `<p><b>Try the professional’s version.</b> ${esc(v.pro)}</p>` : ''}
      <h3>Your outcomes now</h3>${goals(v.codes, key, true)}
      <p class="note"><b>Real life behind this scene.</b> ${esc(D.real[0])} <a href="${esc(D.real[2])}" rel="noopener">${esc(D.real[1])}</a></p></div>` : ''}</div>
    ${done ? `<div class="acts">${onward('Nadia’s day')}<button type="button" class="quiet" data-next="${next ? next.id : ''}">${next ? `Later that day: ${next.time}, ${esc(next.title)}` : 'Hear my advice on getting started'}</button><button type="button" class="quiet" data-redo="1">Practise this again</button></div>` : ''}`;
}
function drawAdvice() {
  const b = bandOf(S.grade), a = ADVICE.start[b];
  // Steps hold links written in day.js, so they are not escaped.
  $('advice').innerHTML = `<h2>How you can get started</h2><p class="lead">${esc(a.say)}</p>
    <div class="two"><div><h3>First steps for ${BANDS[b].grades.toLowerCase()}</h3><ol>${a.steps.map(t => `<li>${t}</li>`).join('')}</ol>${b > 1 ? `<p class="note">${esc(ADVICE.care)}</p>` : ''}</div>
    ${b > 1 ? `<div><h3>There are many ways in</h3><ul class="doors">${ADVICE.doors.map(([n, w]) => `<li><b>${esc(n)}</b> ${esc(w)}</li>`).join('')}</ul></div>` : `<div><h3>Things I tell myself</h3><ul><li>I can ask for help.</li><li>I can be wrong and try again.</li><li>I can be kind when someone makes a mistake.</li></ul></div>`}</div>
    ${b > 1 ? `<h3>How I keep learning</h3><ul class="habits">${ADVICE.habits.map(([n, w]) => `<li><b>${esc(n)}</b> ${esc(w)}</li>`).join('')}</ul>` : ''}
    ${b > 2 ? `<h3>The honest part</h3><p>Some nights are short and some weeks are heavy. In a <a href="https://www.isc2.org/insights/2026/12/2026-isc2-cybersecurity-workforce-study">2026 survey</a> by the professional body ISC2, 77% of respondents reported moderate to high stress at work. So ask any employer how they share on-call duty and protect rest.</p>
    <p>Women are still a minority in this work. ISC2 put them at <a href="https://www.isc2.org/insights/2025/03/women-comprise-22-percent-of-the-cybersecurity-workforce">22% of the workforce</a> in 2025. If you have ever wondered whether you would belong, you would. Teams miss things when everyone thinks alike.</p>
    <h3>Meet some real professionals</h3><p>I’m a made-up character, but these women are real: <a href="https://www.deloitte.com/cy/en/about/people/blogs/women-in-cyber-sasha-cheah.html">Sasha Cheah</a>, an ethical hacker, <a href="https://www.deloitte.com/in/en/about/people/blogs/women-in-cyber-edna-yap.html">Edna Yap</a>, who leads cyber strategy work, and <a href="https://www.schoolbag.edu.sg/story/securing-more-women-for-the-cyber-force">Mapel Yap</a>, who worked in network and systems administration before she became a lecturer.</p>` : '<p class="note">Nadia is a made-up character. The day she imagines is based on what real cyber defenders do.</p>'}`;
}

const VIEWS = ['learn', 'ctf', 'day'];
function show(view) {
  if (view !== shown) { shown = view; drawTrail(); }
  for (const v of VIEWS) { $(v).hidden = !S.home || v !== view; $('to-' + v).setAttribute('aria-pressed', v === view); }
}
const route = () => { const v = location.hash.slice(1); show(VIEWS.includes(v) ? v : 'learn'); };
const go = view => { if (location.hash !== '#' + view) location.hash = view; show(view); };

for (const v of VIEWS) $('to-' + v).onclick = () => go(v);
const openScene = (id, again) => { D = DAY.find(d => d.id === id); T = []; redo = !!again && !!seen(D); drawDay(); $('scene').scrollIntoView(); $('scene').focus({ preventScroll: true }); };
$('clock').onclick = $('mine').onclick = e => { const b = e.target.closest('[data-scene]'); if (b) openScene(b.dataset.scene); };
$('scene').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.goal) return showGoal(b.dataset.goal);
  if (b.dataset.act === 'next') return start(nextUp('Nadia’s day'));
  if (b.dataset.act === 'up') return moveUp();
  if (b.dataset.redo) return openScene(D.id, true);
  if (b.dataset.try) {
    const i = +b.dataset.try;
    if (!T.includes(i)) T.push(i);
    if (D.levels[levelOf(S.grade)].options[i][1]) { S.day[D.id + levelOf(S.grade)] = true; record(D.id + levelOf(S.grade)); redo = false; drawLearn(); }
    drawDay(); document.querySelector(`[data-try="${i}"]`).focus({ preventScroll: true });
  } else if (b.dataset.next) openScene(b.dataset.next);
  else $('advice').scrollIntoView();
};
addEventListener('hashchange', route);
// Show another grade. The learner's own grade changes only when settle is true.
function setGrade(g, settle) {
  S.grade = +g; if (settle) S.home = +g;
  D = null; T = []; redo = false; picking = false; save();
  drawGrades(); drawLearn(); drawBoard(); drawDay(); route();
}
const land = () => $('trail-title').focus({ preventScroll: true });
function start(x) {
  if (!x) return;
  if (x.play) return open(x.play);
  $('play').close(); go('day'); openScene(x.scene, true);
}
function moveUp() { $('play').close(); C = null; setGrade(+S.home + 1, true); go('learn'); scrollTo(0, 0); land(); }
$('grades').onclick = e => { const b = e.target.closest('[data-grade]'); if (b) { setGrade(b.dataset.grade, !S.home); land(); } };
$('trail').onclick = e => {
  const b = e.target.closest('[data-to]'); if (!b) return;
  const to = b.dataset.to;
  if (to === 'next') return start(nextUp(VIEW_KIND[shown]));
  if (to === 'up') return moveUp();
  if (to === 'pick') { picking = !picking; drawTrail(); return document.querySelector('[data-to="pick"]').focus(); }
  setGrade(to === 'back' ? S.home : S.grade, to === 'settle'); land();
};
$('outcomes').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.play) open(b.dataset.play); else { go('day'); openScene(b.dataset.open, true); } };
function showGoal(code) {
  $('play').close(); C = null;
  setGrade(parseInt(code)); go('learn');
  const o = document.querySelector(`.out[data-code="${code}"]`);
  o.classList.add('here'); o.scrollIntoView({ block: 'center' }); o.focus({ preventScroll: true });
}
// Solving an activity redraws the outcomes, so put the focus back on the button that opened it.
$('play').addEventListener('close', () => { const b = C && [...document.querySelectorAll(`[data-play="${C.id}"]`)].find(x => x.offsetParent); (b || document.querySelector('[data-to]')).focus({ preventScroll: true }); });
$('story').onchange = e => { S.story = e.target.value; save(); drawLesson(); };
for (const id of ['lesson', 'board', 'board-more']) $(id).onclick = e => { const b = e.target.closest('[data-play]'); if (b) open(b.dataset.play); };
let sure = false;
$('reset').onclick = e => {
  if (!sure) { sure = true; e.target.textContent = 'Tap again to clear all progress'; return; }
  sure = false; e.target.textContent = 'Clear my progress';
  S.won = {}; S.hints = {}; S.day = {}; S.log = {}; T = []; redo = false; save(); drawLearn(); drawBoard(); drawDay();
};
$('play').onclick = async e => {
  if (e.target === $('play')) return $('play').close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.goal) return showGoal(d.goal);
  if (d.set) {
    const [i, j] = d.set.split(':').map(Number);
    if (C.kind === 'sort') A[i] = j;
    else if (C.kind === 'order') [A[i], A[i + j]] = [A[i + j], A[i]];
    else A[i] = !A[i];
    $('task').innerHTML = bodyOf(C); $('msg').textContent = '';
    const again = $('task').querySelector(`[data-set="${C.kind === 'order' ? `${i + j}:${j}` : d.set}"]`);
    if (again) (again.disabled ? again.parentElement.querySelector('button:not(:disabled)') : again).focus();
  } else if (d.hash) {
    const out = $('h' + d.hash);
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(C.notices[d.hash]));
      out.textContent = [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
    } catch (err) { out.textContent = 'This browser cannot compute hashes here. Open the site over https.'; }
  } else if (d.act === 'close') $('play').close();
  else if (d.act === 'check') check();
  else if (d.act === 'hint') { if (!S.won[C.id]) { S.hints[C.id] = true; save(); drawBoard(); } $('hint').innerHTML = `<p><b>Hint:</b> ${esc(C.hint)}</p>`; }
  else if (d.act === 'lesson') {
    const story = C.story, band = C.band;
    if (STORIES.find(s => s.id === story).bands[band]) S.story = story;
    $('play').close(); setGrade(bandOf(S.grade) === band ? S.grade : band * 3); go('learn');
    document.querySelector('.lesson').scrollIntoView();
  } else if (d.act === 'next') {
    start(nextUp(C.story ? 'CTF' : 'Practice'));
  } else if (d.act === 'up') moveUp();
};
$('play').oninput = e => { if (e.target.id === 'shift') { $('by').textContent = e.target.value; $('plain').textContent = shift(C.cipher, +e.target.value); } };
$('play').onsubmit = e => {
  e.preventDefault();
  const v = $('flag').value;
  if (!norm(v)) return judge(false, 'Type an answer first.');
  judge(fnv(v) === C.hash, 'That is not the flag. Check the evidence again.');
};
drawGrades(); drawLearn(); drawBoard(); drawDay(); route();
}
