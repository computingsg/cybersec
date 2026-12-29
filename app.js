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
let S = { home: 0, grade: 6, story: '', storyFor: 0, won: {}, hints: {}, day: {}, log: {}, toys: {}, words: {}, saved: null };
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

// Underline the first use of each technical word, so a tap explains it. Never use this inside a button.
const FIND = Object.entries(WORDS).filter(([, v]) => v.find).map(([k, v]) => [k, new RegExp(`(^|[^A-Za-z0-9-])(${v.find})(?![A-Za-z0-9-])`, 'i')]);
const gloss = text => {
  const hits = [];
  for (const [k, re] of FIND) { const m = re.exec(text); if (m) { const from = m.index + m[1].length; hits.push([from, from + m[2].length, k]); } }
  // Longer words win, so “password manager” is not split into “password”.
  const keep = [];
  for (const h of hits.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))) if (!keep.some(k => h[0] < k[1] && k[0] < h[1])) keep.push(h);
  keep.sort((a, b) => a[0] - b[0]);
  let out = '', at = 0;
  for (const [a, b, k] of keep) { out += `${esc(text.slice(at, a))}<button type="button" class="word" data-word="${k}">${esc(text.slice(a, b))}</button>`; at = b; }
  return out + esc(text.slice(at));
};
// The simulations on the map, and those that belong to a news story (chance.js).
const ALL_TOYS = [...TOYS, ...CHANCE];
const TOY = Object.fromEntries(ALL_TOYS.map(t => [t.id, t]));
const toysOf = g => TOYS.filter(t => t.band === bandOf(g));
const flagOf = t => { const all = CHALLENGES.filter(c => c.band === t.band && c.cat === t.cat); return all.find(c => c.grade === +S.grade) || all.find(c => !c.grade); };
const unraised = () => toysOf(S.grade).find(t => !S.won[flagOf(t).id]);
const nextToy = () => toysOf(S.grade).find(t => !S.toys[t.id]);
const outcome = code => { const m = /^(\d+)([AKS])(\d)$/.exec(code); return GRADES[m[1]][m[2]][m[3] - 1]; };
const codeLine = codes => codes.map(c => `<li><b>${c}</b> ${esc(outcome(c))}</li>`).join('');
const PLAY = [...CHALLENGES, ...PRACTICE];
const gradesOf = c => c.grade ? `Grade ${c.grade}` : BANDS[c.band].grades;
const points = c => BANDS[c.band].pts;
const levelOf = g => Math.min(bandOf(g), 3);

// S.log keeps the days on which each activity was finished, such as { 'b1-data': ['2026-12-28'] }.
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const record = key => { const l = S.log[key] || (S.log[key] = []); if (!l.includes(today())) l.push(today()); save(); };
// Work finished before the log existed has no date, so count it from today.
for (const key of [...Object.keys(S.won), ...Object.keys(S.day)]) if (!S.log[key]) record(key);

// Every activity linked to an outcome. The outcome is ticked once all of them are done.
// It then grows stronger each time one of them is finished again on a later day, twice at most.
const activities = code => [
  ...PRACTICE.filter(c => c.codes.includes(code)).map(c => ({ key: c.id, kind: 'Practice', title: c.title, play: c.id, done: !!S.won[c.id] })),
  ...CHALLENGES.filter(c => c.codes.includes(code)).map(c => ({ key: c.id, kind: 'CTF', title: c.title, play: c.id, done: !!S.won[c.id] })),
  ...DAY.flatMap(d => Object.keys(d.levels).filter(l => d.levels[l].codes.includes(code)).map(l => ({ key: d.id + l, kind: 'Nadia’s day', title: d.title, scene: d.id, done: !!S.day[d.id + l] })))
];
const LEVELS = ['', 'Practised', 'Stronger', 'Strongest'];
function status(code) {
  const a = activities(code), n = a.filter(x => x.done).length, all = a.length > 0 && n === a.length;
  if (!all) return { a, n, all, level: 0 };
  const logs = a.map(x => [...S.log[x.key]].sort()), first = logs.map(l => l[0]).sort().at(-1);
  const later = [...new Set(logs.flat())].filter(d => d > first).sort(), last = later.at(-1) || first, level = 1 + Math.min(2, later.length);
  const ready = level < 3 && today() > last;
  // Suggest the activity that was left alone the longest.
  const next = ready ? a[logs.map((l, i) => [l.at(-1), i]).sort()[0][1]].key : null;
  return { a, n, all, level, ready, next, since: first };
}
const mark = on => `<svg class="mark ${on ? 'full' : ''}" viewBox="0 0 24 24" role="img" aria-label="${on ? 'Practised' : 'Not finished yet'}"><rect x="1.5" y="1.5" width="21" height="21" rx="4"/>${on ? '<path d="M6 12.5l4 4 8-9"/>' : ''}</svg>`;
// Square steps are activities. Round steps are later practice.
const meter = s => `<span class="steps-bar" aria-hidden="true">${s.a.map((_, i) => `<i class="${i < s.n ? 'fill' : ''}"></i>`).join('')}<i class="dot ${s.level > 1 ? 'fill' : ''}"></i><i class="dot ${s.level > 2 ? 'fill' : ''}"></i></span>`;
const stateOf = s => !s.all ? `${s.n} of ${s.a.length} ${s.a.length === 1 ? 'activity' : 'activities'} done` :
  s.level === 3 ? 'Strongest. You came back to this twice.' : `${LEVELS[s.level]}. ${s.ready ? `Practise again now to make it ${LEVELS[s.level + 1].toLowerCase()}.` : 'Practise again another day to make it stronger.'}`;
// What finishing this activity now would do for one outcome.
const effect = (s, key) => {
  if (!s.all) return s.a.find(x => x.key === key).done ? `${stateOf(s)}. Finish the others to complete it.` : s.n === s.a.length - 1 ? 'Finish this to complete it.' : `This takes you from ${s.n} to ${s.n + 1} of ${s.a.length} activities.`;
  return s.ready ? `${LEVELS[s.level]}. Finish this again to make it ${LEVELS[s.level + 1].toLowerCase()}.` : stateOf(s);
};
const isMine = code => parseInt(code) === +S.grade;
// Show outcomes of the grade on screen, and fold away those of other grades. If there are none to show, show them all.
const split = (codes, list) => {
  const mine = codes.filter(isMine), rest = codes.filter(c => !isMine(c));
  if (!mine.length || !rest.length) return list(codes);
  return `${list(mine)}<details class="more"><summary>Also builds ${rest.length} ${rest.length === 1 ? 'outcome' : 'outcomes'} from other grades</summary>${list(rest)}</details>`;
};
// What is still to do for one outcome of the grade on screen, shown right after an activity is finished.
const left = (code, s) => isMine(code) && !s.all ? `<div class="todo"><p>To complete ${code}, finish ${s.a.length - s.n === 1 ? 'this one too' : 'these too'}:</p>${s.a.filter(x => !x.done).map(x => `<button type="button" data-left="${code}:${x.key}"><span>${x.kind}</span>${esc(x.title)}</button>`).join('')}</div>` : '';
const goals = (codes, key, finished) => split(codes, some => `<ul class="goals">${some.map(c => { const s = status(c); return `<li>${mark(s.all)}<div><button type="button" data-goal="${c}" aria-label="Show outcome ${c} in the learning pathway">${c}</button> ${gloss(outcome(c))}<small>${meter(s)}${finished ? stateOf(s) : effect(s, key)}</small>${finished ? left(c, s) : ''}</div></li>`; }).join('')}</ul>`);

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
  $('picker').hidden = $('start').hidden = !!S.home && !picking;
  if (S.home) $('start').removeAttribute('role'); else $('start').setAttribute('role', 'main');
  $('start-file').hidden = !!S.home;
  $('picker-title').textContent = S.home ? 'Explore another grade' : 'Which grade are you in?';
  $('picker-note').textContent = S.home ? `Have a look around. Grade ${S.home} stays your grade, and your progress is kept.` : 'You will see one grade at a time. You can explore the others whenever you like.';
  if (!S.home) return;
  const all = statuses(S.grade), n = all.filter(s => s.all).length, ready = all.filter(s => s.ready).length, most = all.filter(s => s.level === 3).length, x = nextUp(VIEW_KIND[shown]);
  const away = +S.grade !== +S.home;
  const say = `${n === all.length ? `All ${n}` : `${n} of ${all.length}`} outcomes practised${most ? `, ${most} at strongest` : ''}.${ready ? ` ${ready} ready to strengthen today.` : ''}`;
  $('trail').className = away ? 'away' : '';
  $('trail').innerHTML = `<img src="images/nadia-${S.grade}-face.webp?v=2" alt="" width="192" height="192">
    <div class="where"><b id="trail-title" tabindex="-1">${away ? `You are exploring Grade ${S.grade}` : `Your grade: Grade ${S.grade}`}</b><span id="tally" role="status">${say}</span></div>
    <div class="ways">${away ? `<button type="button" class="go" data-to="back">Back to Grade ${S.home}</button><button type="button" class="quiet" data-to="settle">Make Grade ${S.grade} my grade</button>` :
    `${x && !(shown === 'play-lab' && (nextToy() || unraised())) ? `<button type="button" class="go" data-to="next"><small>${x.done ? 'Practise again to strengthen' : 'Your next step'}</small>${esc(x.title)}</button>` : ''}${canMoveUp() ? `<button type="button" class="${x ? 'quiet' : 'go'}" data-to="up">Move up to Grade ${+S.home + 1}</button>` : ''}`}
    <button type="button" class="quiet" data-to="pick" aria-expanded="${picking}" aria-controls="picker">Other grades</button>${shown !== 'portfolio' && saveDue() ? '<button type="button" class="quiet" data-to="folio">Save my portfolio</button>' : ''}</div>`;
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
    return `<div class="out" data-code="${code}" tabindex="-1">${mark(s.all)}<div>${gloss(t)}<small>${meter(s)}${code}. ${stateOf(s)}</small>
      <div class="todo">${s.all ? '' : toysOf(S.grade).filter(x => x.codes.includes(code) && !S.toys[x.id]).slice(0, 1).map(x => `<button type="button" class="warm" data-toy="${x.id}"><span>Warm up first</span>${esc(x.title)}</button>`).join('')}${s.a.map(x => `<button type="button" class="${x.key === s.next ? 'again' : x.done ? 'did' : ''}" ${x.play ? `data-play="${x.play}"` : `data-open="${x.scene}"`}><span>${x.key === s.next ? 'Practise again' : x.done ? 'Done' : x.kind}</span>${esc(x.title)}</button>`).join('')}</div></div></div>`;
  }).join('')}</div>`).join('');
  drawTrail();
  drawLesson();
}
const versus = v => `<h4>${esc(v.title)}</h4><div class="scroll" tabindex="0" role="region" aria-label="${esc(v.title)}"><table class="versus"><thead><tr>${v.head.map(x => x ? `<th scope="col">${esc(x)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${v.rows.map(([x, ...r]) => `<tr><th scope="row">${esc(x)}</th>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function drawLesson() {
  const band = bandOf(S.grade), list = STORIES.filter(s => s.bands[band]);
  // Offer the story that fits this grade best: one that builds one of its skills, then one that builds any of its outcomes.
  // A story that the learner chose stays until the grade changes.
  const fit = x => { const c = x.bands[band].codes.filter(isMine); return c.some(k => /S/.test(k)) ? 2 : c.length ? 1 : 0; };
  const best = [...list].sort((a, b) => fit(b) - fit(a));
  const s = +S.storyFor === +S.grade && list.find(x => x.id === S.story) || best[0], t = s.bands[band];
  const options = some => some.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.title)} (${esc(x.when)})</option>`).join(''), more = best.filter(x => !fit(x));
  $('story').innerHTML = `<optgroup label="Builds Grade ${S.grade} outcomes">${options(best.filter(fit))}</optgroup>${more.length ? `<optgroup label="More stories for ${BANDS[band].grades.toLowerCase()}">${options(more)}</optgroup>` : ''}`;
  const linked = CHALLENGES.filter(c => c.band === band && c.story === s.id && (!c.grade || c.grade === +S.grade));
  linked.push(...PRACTICE.filter(c => c.band === band && s.practice?.includes(c.id)));
  const facts = band === 1 ? `<p class="ask">${esc(s.simple)}</p>` : `<ul>${s.known.map(k => `<li>${esc(k)}</li>`).join('')}</ul><p><b>Not known yet:</b> ${esc(s.unknown.join('. '))}.</p>`;
  $('lesson').innerHTML = `<ol class="steps">
    <li><h3>Name the facts</h3>${facts}<p class="note"><a href="${esc(s.url)}" rel="noopener">${esc(s.source)}</a>, read ${esc(s.read)}. ${s.also ? `Compare with: <a href="${esc(s.also.url)}" rel="noopener">${esc(s.also.source)}</a>. ` : ''}Check for updates before class.</p></li>
    <li><h3>Examine it</h3><p class="ask">${esc(t.ask)}</p>${band > 1 && s.versus ? versus(s.versus) : ''}</li>
    <li><h3>Work out what we can do</h3>${split(t.codes, some => `<ul>${codeLine(some)}</ul>`)}</li>
    <li><h3>Show it</h3><p>Choose one of these.</p><ul><li>${esc(t.make)}</li><li><b>For Grade ${S.grade}, with any story:</b> ${esc(GRADES[S.grade].apply)}</li></ul>
    ${CHANCE.filter(x => x.story === s.id && x.band === band).map(x => `<div class="acts"><button type="button" class="go" data-toy="${x.id}">${S.toys[x.id] ? 'Replay' : 'Play'} the simulation: ${esc(x.title)}</button></div>`).join('')}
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
    // The words for screen readers sit inside the button, so that its spoken name holds the words on screen.
    return `<button type="button" class="tile ${w ? 'won' : ''} ${mine ? 'mine' : ''}" data-play="${c.id}">${w ? flag(cat.id) : ''}<i>${points(c)}<span class="sr"> points. </span></i>${esc(c.title)}<span class="sr">. ${cat.name}, ${gradesOf(c)}${w ? ', captured' : ''}. </span>${tag ? `<small>${tag}</small>` : ''}</button>`;
  }).join('')}</div>`;
  $('board').innerHTML = heads + rows.filter(isOwn).map(row).join('');
  $('board-more').innerHTML = heads + rows.filter(r => !isOwn(r)).sort((a, b) => a.b - b.b || (a.g || 0) - (b.g || 0)).map(row).join('');
}

// One open challenge at a time.
const small = () => matchMedia('(max-width:560px)').matches; // On a phone the task comes before the list of outcomes.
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
  const c = C, s = STORIES.find(x => x.id === c.story), aim = solved ? '' : `<div class="aim"><h3>Finishing this builds</h3>${goals(c.codes, c.id)}</div>`;
  $('play-body').innerHTML = `<div class="bar">${s ? flag(c.cat) : ''}<div><h2 id="play-title">${esc(c.title)}</h2><p>${s ? `${gradesOf(c)}, ${points(c)} points. Inspired by: ${esc(s.title)}` : `Grade ${parseInt(c.codes[0])} practice`}</p></div><button type="button" class="quiet" data-act="close" style="margin:0">Close</button></div>
    <p class="lead">${gloss(c.brief)}</p>${tools(c)}${small() ? '' : aim}${solved ? '' : `<div class="coach" id="recall">${coach.checkHtml(gloss, true)}</div>`}<div id="task">${bodyOf(c)}</div>
    ${c.kind === 'flag' ? `<form id="answer"><label for="flag">Your flag (${esc(c.format)})<input id="flag" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="FLAG{...}"></label><button class="go">Submit flag</button></form>` : '<div class="acts"><button type="button" class="go" data-act="check">Check my answer</button></div>'}
    <p class="msg" id="msg" role="status"></p>
    <div class="coach" id="hint" role="group" aria-label="Help with this activity" tabindex="-1">${solved ? '' : coach.helpHtml(gloss)}</div>${small() ? aim : ''}
    <div id="after">${solved ? debrief(c) : ''}</div>`;
}
// The way on after an activity. It stays in the grade on screen, and prefers the same kind of activity.
const onward = kind => {
  const t = shown === 'play-lab' && nextToy();
  if (t) return `<button type="button" class="go" data-toy="${t.id}">Sail on: ${esc(t.title)}</button>`;
  const x = nextUp(kind);
  return x && !x.done ? `<button type="button" class="go" data-act="next">${nextLabel(x)}</button>` : canMoveUp() ? `<button type="button" class="go" data-act="up">Move up to Grade ${+S.home + 1}</button>` : x ? `<button type="button" class="go" data-act="next">${nextLabel(x)}</button>` : '';
};
const debrief = c => `<div class="won-box">${c.story ? flag(c.cat) : ''}<h3>${c.story ? 'Flag captured' : 'Practice complete'}</h3><p>${gloss(c.learn)}</p><div class="coach" id="transfer">${coach.checkHtml(gloss, false)}</div><p><b>Talk about it:</b> ${esc(c.talk)}</p><p><button type="button" class="quiet" data-write="${c.codes.find(isMine) || c.codes[0]}">Write my explanation in my portfolio</button></p><p><b>Your outcomes now</b></p>${goals(c.codes, c.id, true)}
  <div class="acts">${c.story ? '<button type="button" class="quiet" data-act="lesson">See the news lesson</button>' : '<button type="button" class="quiet" data-act="close">Back to my outcomes</button>'}${onward(c.story ? 'CTF' : 'Practice')}</div></div>`;
// The simulation that prepares for an activity: the same question at the same level, or else one that shares an outcome.
const warmUp = c => TOYS.find(t => t.band === c.band && t.cat === c.cat) || TOYS.find(t => t.band === c.band && t.codes.some(x => c.codes.includes(x)));
const canSpeak = 'speechSynthesis' in window;
const reader = canSpeak ? '<button type="button" class="quiet" data-read="1">Read it to me</button>' : '';
const tools = c => { const t = warmUp(c); return `<div class="help">${t && !solved ? `<button type="button" class="quiet" data-toy="${t.id}">${S.toys[t.id] ? 'Play the warm-up again' : 'New to this? Warm up first'}: ${esc(t.title)}</button>` : ''}${reader}</div>`; };
function open(id) {
  C = PLAY.find(c => c.id === id);
  A = C.kind === 'order' ? C.items.map((_, i) => i) : C.items ? C.items.map(() => C.kind === 'sort' ? null : false) : null;
  solved = false; coach.start(C, S.won[id]); draw();
  modal($('play'));
  $('play').scrollTop = 0;
}
function judge(ok, why, tried = true) {
  $('msg').className = 'msg' + (ok ? '' : ' wrong');
  $('msg').textContent = ok ? 'Correct.' : why;
  if (!ok) {
    // An unfinished answer is not a wrong one, so it needs no help yet.
    if (tried) { coach.missed(A, C.kind === 'flag' ? norm($('flag').value) : ''); $('hint').innerHTML = coach.helpHtml(gloss); $('hint').scrollIntoView({ block: 'nearest' }); }
    return;
  }
  S.won[C.id] = true; record(C.id); solved = true; drawBoard(); drawLearn(); drawDay(); drawMap();
  draw(); $('msg').textContent = 'Correct.';
  $('after').scrollIntoView({ block: 'nearest' });
}
function check() {
  const c = C;
  if (c.kind === 'sort') {
    if (A.includes(null)) return judge(false, 'Place every item first.', false);
    const n = c.items.filter((x, i) => x[1] === A[i]).length;
    return judge(n === c.items.length, `${n} of ${c.items.length} are in the right group.`);
  }
  if (c.kind === 'pick') {
    const need = c.items.filter(x => x[1]).length, right = c.items.filter((x, i) => x[1] && A[i]).length, extra = c.items.filter((x, i) => !x[1] && A[i]).length;
    return judge(right === need && !extra, `You found ${right} of ${need}${extra ? `, and ${extra} of your choices should not be there` : ''}.`);
  }
  if (c.kind === 'order') return judge(c.answer.every((n, i) => n === A[i]), 'Not in the right order yet.');
  const cost = c.items.reduce((n, x, i) => n + (A[i] ? x[1] : 0), 0), cut = c.items.reduce((n, x, i) => n + (A[i] ? x[2] : 0), 0);
  judge(cost <= c.budget && cut === c.target, cost > c.budget ? 'That is over budget.' : 'A better set of controls fits this budget.');
}

// Nadia's day: one open scene at a time. T holds the options tried in this visit, in order.
let D = null, T = [], redo = false; // redo: practising a finished scene again
const scenes = () => DAY.filter(d => d.levels[levelOf(S.grade)]);
const seen = d => S.day[d.id + levelOf(S.grade)];
const forMe = d => d.levels[levelOf(S.grade)].codes.some(isMine);
const hour = t => { const [h, m] = t.split(':').map(Number); return h + m / 60; };
const at = t => ((hour(t) - 2) / 21 * 100).toFixed(2) + '%';
const para = list => list.map(t => `<p>${gloss(t)}</p>`).join('');

function drawDay() {
  const list = scenes(), n = k => list.filter(d => d.kind === k).length;
  if (!list.includes(D)) { D = list.find(d => forMe(d) && !seen(d)) || list.find(d => !seen(d)) || list[0]; T = []; redo = false; }
  $('hello').innerHTML = para(NADIA[levelOf(S.grade)].map(t => t.replace('{g}', S.grade)));
  const mine = list.filter(forMe);
  $('mine').innerHTML = mine.length ? `<h3>Start with these for Grade ${S.grade}</h3><div class="todo">${mine.map(d => `<button type="button" class="${seen(d) ? 'did' : ''}" data-scene="${d.id}" ${d === D ? 'aria-current="step"' : ''}><span>${seen(d) ? 'Done' : d.time}</span>${esc(d.title)}</button>`).join('')}</div><h3>The whole day, if you want more</h3>` : '';
  $('clock').innerHTML = `<p class="rest" style="left:${at(REST.from)};width:${(hour(REST.to) - hour(REST.from)) / 21 * 100}%">${esc(REST.text)}</p>` + list.map(d =>
    `<button type="button" class="${d.kind} ${seen(d) ? 'seen' : ''}" style="left:${at(d.time)}" data-scene="${d.id}" ${d === D ? 'aria-current="step"' : ''} aria-label="${d.time}, ${esc(d.title)}${seen(d) ? ', done' : ''}">${d.time} <span>${esc(d.title)}</span></button>`).join('');
  $('share').textContent = `${list.filter(seen).length} of ${list.length} moments done. ${n('build') + n('watch')} happen before an incident or while I’m watching for one, and ${n('respond')} happen during one.`;
  drawScene(); drawAdvice();
}
function drawScene() {
  const L = levelOf(S.grade), v = D.levels[L], done = seen(D) && !redo, key = D.id + L, list = scenes(), next = list[list.indexOf(D) + 1];
  const aim = done ? '' : `<div class="aim"><h3>Finishing this builds</h3>${goals(v.codes, key)}</div>`, late = !done && T.some(i => v.options[i][1]);
  $('scene').innerHTML = `<div class="open"><div><p class="when"><b>${D.time}</b> ${KINDS[D.kind]}</p><h2 id="scene-title">${esc(D.title)}</h2>${reader ? `<div class="help">${reader}</div>` : ''}</div><img src="images/${D.id}.webp" alt="" width="608" height="440"></div>
    ${small() ? '' : aim}
    <div class="mind"><div class="think"><h3>Thinking aloud</h3>${para(v.think)}</div>
    ${L > 1 && (D.log || D.table) ? `<div class="desk"><h3>On my screen</h3>${evidence(D)}</div>` : ''}</div>
    <h3>${esc(v.ask)}</h3>${done ? '' : '<p class="note">Think before you tap. This moment is finished when your first choice is the one I make.</p>'}
    <div class="tries">${v.options.map(([t, ok, why], i) => { const tried = T.includes(i) || (done && ok); return `<button type="button" class="pick ${tried ? (ok ? 'on' : 'off') : ''}" data-try="${i}" aria-pressed="${tried}">${esc(t)}</button>${tried ? `<p class="reply">${ok ? '<b>That’s what I do.</b> ' : '<b>I think it through.</b> '}${esc(why)}</p>` : ''}`; }).join('')}</div>
    <div id="told" role="status">${done ? `<div class="after"><p class="lead">${gloss(v.after)}</p>
      <p class="tip"><b>You can do this too.</b> ${esc(v.tip)}</p>
      ${bandOf(S.grade) === 4 && v.pro ? `<p><b>Try the professional’s version.</b> ${esc(v.pro)}</p>` : ''}
      <p><button type="button" class="quiet" data-write="${v.codes.find(isMine) || v.codes[0]}">Write what I learned in my portfolio</button></p>
      <h3>Your outcomes now</h3>${goals(v.codes, key, true)}
      <p class="note"><b>Real life behind this scene.</b> ${esc(D.real[0])} <a href="${esc(D.real[2])}" rel="noopener">${esc(D.real[1])}</a></p></div>` :
      late ? '<div class="after"><p class="lead"><b>You found it.</b> Now you know why. To finish this moment, try it once more and make that your first choice.</p><div class="acts"><button type="button" class="go" data-redo="1">Try it again</button></div></div>' : ''}</div>
    ${small() ? aim : ''}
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

const VIEWS = ['play-lab', 'learn', 'ctf', 'day', 'portfolio'];
function show(view) {
  if (view !== shown) { shown = view; drawTrail(); if (view === 'portfolio') drawFolio(); }
  for (const v of VIEWS) { $(v).hidden = !S.home || v !== view; $('to-' + v).setAttribute('aria-pressed', v === view); }
}
const route = () => {
  const v = location.hash.slice(1);
  if (v.startsWith('open-') && openLink(v.slice(5))) return;
  show(VIEWS.includes(v) ? v : 'play-lab');
};
// #open-<id> opens one activity directly. The teachers' guide links this way. The grade on screen changes to one that suits
// the activity. A visitor who has not picked a grade yet gets that grade as their own.
function openLink(id) {
  const toy = TOY[id], task = PLAY.find(c => c.id === id), scene = DAY.find(d => d.id === id), x = toy || task;
  if (!x && !scene) return false;
  const fits = g => scene ? scene.levels[levelOf(g)] : x.grade ? +g === x.grade : bandOf(g) === x.band;
  const view = scene ? 'day' : toy ? 'play-lab' : task.story ? 'ctf' : 'learn';
  history.replaceState(null, '', '#' + view);
  // Before a grade is picked, S.grade is only a placeholder, so the activity's own grade decides.
  const grade = (S.home ? [S.grade, S.home] : scene ? [6] : []).find(g => g && fits(g)) || (x ? x.grade || parseInt(x.codes.find(c => bandOf(parseInt(c)) === x.band)) || x.band * 3 - 1 : 8);
  if (!S.home || +S.grade !== +grade) setGrade(grade, !S.home);
  show(view);
  if (scene) openScene(id, true); else if (toy) openToy(id); else open(id);
  return true;
}
// An open activity adds one step to the browser's history, so that Back closes it and the learner stays on the page.
// Leaving an activity for another view takes that step's place.
const modal = d => { if (!d.open) d.showModal(); if (!history.state?.modal) history.pushState({ modal: true }, ''); };
const go = view => { if (history.state?.modal) history.replaceState(null, '', '#' + view); else if (location.hash !== '#' + view) location.hash = view; show(view); };
addEventListener('popstate', () => { if (!history.state?.modal) for (const d of [$('word'), $('lab'), $('play')]) if (d.open) d.close(); });
for (const d of [$('play'), $('lab')]) d.addEventListener('close', () => { if (history.state?.modal && !$('play').open && !$('lab').open) history.back(); });

for (const v of VIEWS) $('to-' + v).onclick = () => go(v);
const openScene = (id, again) => { D = DAY.find(d => d.id === id); T = []; redo = !!again && !!seen(D); drawDay(); $('scene').scrollIntoView(); $('scene').focus({ preventScroll: true }); };
$('clock').onclick = $('mine').onclick = e => { const b = e.target.closest('[data-scene]'); if (b) openScene(b.dataset.scene); };
$('scene').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.dataset.word || b.dataset.read) return;
  if (b.dataset.goal) return showGoal(b.dataset.goal);
  if (b.dataset.left) return startLeft(b.dataset.left);
  if (b.dataset.write) return openWords(b.dataset.write);
  if (b.dataset.toy) return openToy(b.dataset.toy);
  if (b.dataset.act === 'next') return start(nextUp('Nadia’s day'));
  if (b.dataset.act === 'up') return moveUp();
  if (b.dataset.redo) return openScene(D.id, true);
  if (b.dataset.try) {
    const i = +b.dataset.try, key = D.id + levelOf(S.grade), review = seen(D) && !redo;
    if (!T.includes(i)) T.push(i);
    // A scene counts when the first choice of a visit is the sound one. After any other choice the learner reads why, then tries again.
    // Looking back at a finished scene shows the answer, so a tap there is not practice.
    if (!review && D.levels[levelOf(S.grade)].options[i][1] && T[0] === i) { S.day[key] = true; record(key); redo = false; drawLearn(); }
    drawDay(); document.querySelector(`[data-try="${i}"]`).focus({ preventScroll: true });
  } else if (b.dataset.next) openScene(b.dataset.next);
  else $('advice').scrollIntoView();
};
addEventListener('hashchange', route);
// Show another grade. The learner's own grade changes only when settle is true.
function setGrade(g, settle) {
  S.grade = +g; if (settle) S.home = +g;
  D = null; T = []; redo = false; picking = false; save();
  drawGrades(); drawLearn(); drawBoard(); drawDay(); drawMap(); if (shown === 'portfolio') drawFolio(); route();
}
const land = () => $('trail-title').focus({ preventScroll: true });
function start(x) {
  if (!x) return;
  if (x.play) return open(x.play);
  $('play').close(); go('day'); openScene(x.scene, true);
}
function moveUp() { $('play').close(); C = null; setGrade(+S.home + 1, true); go('play-lab'); scrollTo(0, 0); land(); }
$('grades').onclick = e => { const b = e.target.closest('[data-grade]'); if (b) { setGrade(b.dataset.grade, !S.home); land(); } };
$('trail').onclick = e => {
  const b = e.target.closest('[data-to]'); if (!b) return;
  const to = b.dataset.to;
  if (to === 'next') return start(nextUp(VIEW_KIND[shown]));
  if (to === 'up') return moveUp();
  if (to === 'folio') return go('portfolio');
  if (to === 'pick') { picking = !picking; drawTrail(); return document.querySelector('[data-to="pick"]').focus(); }
  setGrade(to === 'back' ? S.home : S.grade, to === 'settle'); land();
};
$('outcomes').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.word) return; if (b.dataset.toy) openToy(b.dataset.toy); else if (b.dataset.play) open(b.dataset.play); else { go('day'); openScene(b.dataset.open, true); } };
function startLeft(ref) {
  const [code, key] = ref.split(':');
  start(status(code).a.find(x => x.key === key));
}
function showGoal(code) {
  $('play').close(); C = null;
  setGrade(parseInt(code)); go('learn');
  const o = document.querySelector(`.out[data-code="${code}"]`);
  o.classList.add('here'); o.scrollIntoView({ block: 'center' }); o.focus({ preventScroll: true });
}
// Solving an activity redraws the outcomes, so put the focus back on the button that opened it.
// C is null when the learner went somewhere else, and that place has the focus.
$('play').addEventListener('close', () => { if (!C) return; const b = [...document.querySelectorAll(`[data-play="${C.id}"]`)].find(x => x.offsetParent); (b || document.querySelector('[data-to]')).focus({ preventScroll: true }); });
$('story').onchange = e => { S.story = e.target.value; S.storyFor = +S.grade; save(); drawLesson(); };
for (const id of ['lesson', 'board', 'board-more']) $(id).onclick = e => { const b = e.target.closest('[data-play]'); if (b) return open(b.dataset.play); const t = e.target.closest('[data-toy]'); if (t) openToy(t.dataset.toy); };
let sure = false;
$('reset').onclick = e => {
  if (!sure) { sure = true; e.target.textContent = 'Tap again to clear all progress and writing'; return; }
  sure = false; e.target.textContent = 'Clear my progress';
  S.won = {}; S.hints = {}; S.day = {}; S.log = {}; S.toys = {}; S.words = {}; S.saved = null; T = []; redo = false; save(); drawLearn(); drawBoard(); drawDay(); drawMap();
};
$('play').onclick = async e => {
  if (e.target === $('play')) return $('play').close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.word || d.read) return;
  if (d.goal) return showGoal(d.goal);
  if (d.left) return startLeft(d.left);
  if (d.write) return openWords(d.write);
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
  else if (d.coach) {
    const [act] = d.coach.split(':'), box = b.closest('.coach').id;
    if (act === 'hint' || act === 'tell') { S.hints[C.id] = true; save(); }
    coach.press(d.coach);
    $(box).innerHTML = box === 'hint' ? coach.helpHtml(gloss) : coach.checkHtml(gloss, box === 'recall');
    ($(box).querySelector(`[data-coach="${d.coach}"]`) || $(box).querySelector('button') || $(box)).focus();
  }
  else if (d.toy) { if (solved) $('play').close(); openToy(d.toy); }
  else if (d.act === 'lesson') {
    const story = C.story, band = C.band;
    if (STORIES.find(s => s.id === story).bands[band]) { S.story = story; S.storyFor = +S.grade; }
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
  if (!norm(v)) return judge(false, 'Type an answer first.', false);
  judge(fnv(v) === C.hash || (C.alt || []).includes(fnv(v)), 'That is not the flag yet.');
};

// Play lab: the map, and one simulation at a time in its own window.
const place = { identity: 0, data: 1, scams: 2, systems: 3, judgement: 4 };
function drawMap() {
  const list = toysOf(S.grade), n = nextToy(), young = bandOf(S.grade) < 3, done = list.filter(t => S.toys[t.id]).length, raised = list.filter(t => S.won[flagOf(t).id]).length;
  $('lab-title').textContent = done === 0 ? 'Start here' : n ? `Next stop: ${IDEAS[n.cat].ask}` : 'You sailed to all five stops';
  $('lab-line').textContent = done === 0 ? (young ? 'Five questions, five little games. You need nothing but this screen, and you can’t break anything.' : 'Five questions, five simulations. No installing, no prior knowledge, and nothing here can break.') :
    n ? n.say : `You have ${raised} of 5 flags raised here. Raise the rest, or replay any stop.`;
  const todo = !n && unraised();
  $('lab-go').innerHTML = n ? `<button type="button" class="go big" data-toy="${n.id}">Play: ${esc(n.title)}</button>` : todo ? `<button type="button" class="go big" data-flag="${flagOf(todo).id}">Raise a flag: ${esc(flagOf(todo).title)}</button>` : '';
  $('stops').innerHTML = list.map(t => { const d = S.toys[t.id], w = S.won[flagOf(t).id], now = t === n; return `<li style="--x:${IDEAS[t.cat].spot[0]}%;--y:${IDEAS[t.cat].spot[1]}%;--i:${place[t.cat]}" class="${d ? 'been' : now ? 'now' : 'later'}"><button type="button" data-toy="${t.id}" ${now ? 'aria-current="step"' : ''}><span class="buoy">${w ? flag(t.cat) : ''}</span><b>${IDEAS[t.cat].ask}</b><small>${esc(t.title)}${d ? w ? '. Flag raised' : '. Done' : ''}</small></button></li>`; }).join('');
  const b = n || list.at(-1);
  $('boat').style.cssText = `--x:${IDEAS[b.cat].spot[0]}%;--y:${IDEAS[b.cat].spot[1]}%;--i:${place[b.cat]}`;
  $('boat-face').src = `images/nadia-${S.grade}-face.webp?v=2`;
  const known = ALL_TOYS.filter(t => S.toys[t.id]), extra = CHANCE.filter(t => t.band === bandOf(S.grade));
  $('bonus').hidden = !extra.length;
  $('bonus').innerHTML = extra.map(t => `<h2>From the news: chance and randomness</h2><p class="lead">${esc(t.say)}</p><div class="acts"><button type="button" class="go" data-toy="${t.id}">${S.toys[t.id] ? 'Replay' : 'Play'}: ${esc(t.title)}</button></div>`).join('');
  $('book').innerHTML = known.length ? `<h2>Your word book</h2><p class="lead">Each word is one you saw working before you learned its name.</p><div class="cards">${known.map(t => card(t.word)).join('')}</div>` :
    '<h2>Your word book</h2><p class="lead">It’s empty for now. Each stop adds one word, and only after you have seen what it does. Anywhere on this site, tap an <span class="word">underlined</span> word to see what it means.</p>';
}
const card = k => `<div class="card"><b>${WORDS[k].w}</b><p>${WORDS[k].is}</p><p class="like">Like ${WORDS[k].like}.</p></div>`;

let G = null, visit = 0, asked = 0, demo = null; // the open simulation, a number for this visit, and how often "I'm stuck" was tapped
function openToy(id) {
  const t = G = TOY[id], me = ++visit, kin = t.story ? CHANCE.filter(x => x.story === t.story) : TOYS.filter(x => x.cat === t.cat), older = kin.find(x => x.band === t.band + 1), younger = kin.find(x => x.band === t.band - 1);
  asked = 0;
  $('toy-body').innerHTML = `<div class="bar">${flag(t.cat)}<div><h2 id="toy-title" tabindex="-1">${esc(t.title)}</h2><p>${IDEAS[t.cat].ask}${t.band === bandOf(S.grade) ? '' : ` From ${BANDS[t.band].grades.toLowerCase()}.`}</p></div><button type="button" class="quiet" data-act="close" style="margin:0">Close</button></div>
    <div class="nadia"><img src="images/nadia-${S.grade}-face.webp?v=2" alt="" width="192" height="192"><p>“${esc(t.say)}”</p></div>
    <p class="aim-line"><b>Your goal:</b> ${esc(t.goal)}</p>
    <div id="toy"></div><p class="msg" id="toy-msg" role="status"></p>
    <div id="toy-end"></div>
    <div class="help" id="toy-help"><button type="button" class="quiet" data-act="stuck">I’m stuck</button>${reader}${younger ? `<button type="button" class="quiet" data-toy="${younger.id}">Try an easier one first: ${esc(younger.title)}</button>` : ''}</div>`;
  const live = () => me === visit && $('lab').open;
  modal($('lab'));
  $('lab').scrollTop = 0; $('toy-title').focus({ preventScroll: true });
  demo = t.run({ el: $('toy'), live, say: m => { if (live()) $('toy-msg').textContent = m; }, win: m => {
    if (!live() || $('toy-end').innerHTML) return;
    S.toys[t.id] = true; save(); drawMap(); drawLearn(); drawTrail();
    $('toy-msg').textContent = m;
    const c = flagOf(t), n = nextToy(), mine = t.codes.filter(isMine), own = t.band === bandOf(S.grade);
    $('toy-end').innerHTML = `<div class="won-box">${confetti()}<h3>You did it</h3><p>${esc(t.aha)}</p>
      <p>That idea has a name. Here is your new word:</p>${card(t.word)}
      ${mine.length ? `<p class="note">You are now ready to work on ${mine.map(x => `<button type="button" class="word" data-goal="${x}">${x}</button>`).join(', ')}. The simulation is a warm-up, so it does not tick an outcome by itself.</p>` : ''}
      <div class="acts">${t.story ? `<button type="button" class="go" data-news="${t.story}">See the news lesson</button>${older ? `<button type="button" class="quiet" data-toy="${older.id}">Curious? See how ${BANDS[older.band].grades.toLowerCase()} explore chance</button>` : ''}</div></div>` : `${own && !S.won[c.id] ? `<button type="button" class="go" data-flag="${c.id}">Raise the flag: ${esc(c.title)}</button>` : ''}${own && n ? `<button type="button" class="${S.won[c.id] ? 'go' : 'quiet'}" data-toy="${n.id}">Sail on: ${esc(n.title)}</button>` : ''}${own ? '' : `<button type="button" class="go" data-toy="${toysOf(S.grade)[place[t.cat]].id}">Back to your level: ${esc(toysOf(S.grade)[place[t.cat]].title)}</button>`}${older && own ? `<button type="button" class="quiet" data-toy="${older.id}">Curious? See how ${BANDS[older.band].grades.toLowerCase()} play this question</button>` : ''}</div></div>`}`;
    $('toy-end').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
  } });
}
const confetti = () => `<div class="flutter" aria-hidden="true">${CATEGORIES.map(c => flag(c.id)).join('')}</div>`;
$('lab').addEventListener('close', () => { visit++; hush(); if ($('play').open) return; const b = G && [...document.querySelectorAll(`#stops [data-toy="${G.id}"], #bonus [data-toy="${G.id}"], #lesson [data-toy="${G.id}"]`)].find(x => x.offsetParent); if (b) b.focus({ preventScroll: true }); });
$('lab').onclick = e => {
  if (e.target === $('lab')) return $('lab').close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.toy) { openToy(d.toy); }
  else if (d.news) { const g = bandOf(S.grade) === G.band ? S.grade : bandOf(S.home) === G.band ? S.home : G.band * 3 - 1; S.story = d.news; S.storyFor = +g; $('lab').close(); setGrade(g); go('learn'); $('lesson').scrollIntoView(); }
  else if (d.flag) { $('lab').close(); open(d.flag); }
  else if (d.goal) { $('lab').close(); showGoal(d.goal); }
  else if (d.act === 'close') $('lab').close();
  else if (d.act === 'stuck') {
    if (asked < 2) { $('toy-msg').textContent = G.stuck[asked++]; b.textContent = asked === 1 ? 'Still stuck' : 'Show me how'; }
    else { b.disabled = true; $('toy-msg').textContent = 'Watch what I do. Then you can play it again yourself.'; demo(); }
  }
};
$('play-lab').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.toy) openToy(b.dataset.toy); else if (b.dataset.flag) open(b.dataset.flag); };

// Tap a word to explain it, or have a passage read aloud by the device's own voice. Nothing is sent anywhere.
const readLabel = on => { for (const b of document.querySelectorAll('[data-read]')) b.textContent = on ? 'Stop reading' : 'Read it to me'; };
const hush = () => { if (canSpeak) { speechSynthesis.cancel(); readLabel(false); } };
const tidy = s => s.replace(/\s+/g, ' ').trim();
// What the voice says for one part of the page. A table row is read with its column names, and a log line by line.
const spoken = x => {
  if (x.tagName === 'PRE') return x.textContent.split('\n').map(tidy);
  if (x.tagName === 'TABLE') { const head = [...x.querySelectorAll('th')].map(h => tidy(h.textContent)); return [...x.querySelectorAll('tbody tr')].map(r => [...r.cells].map((c, i) => `${head[i]}: ${tidy(c.textContent)}`).join('. ')); }
  if (x.matches('.opts')) return ['The choices are: ' + [...x.children].map(b => tidy(b.textContent)).join(', ')];
  return [tidy(x.textContent)];
};
document.addEventListener('click', e => {
  const w = e.target.closest('button[data-word]'), r = e.target.closest('[data-read]');
  if (w) { $('word-body').innerHTML = card(w.dataset.word) + '<button type="button" class="go" autofocus>Got it</button>'; $('word').showModal(); }
  else if (r) {
    if (speechSynthesis.speaking) return hush();
    const box = r.closest('dialog, section'), groups = box.querySelector('.opts[role="group"]');
    const parts = [...box.querySelectorAll('h2, .nadia p, .aim-line, .lead, .item > span, pre, table, #scene > h3, .pick, #answer label, .think p, .note-card p, .won-box > p, .msg')]
      .filter(x => x.offsetParent).flatMap(x => groups && x === groups.previousElementSibling ? [...spoken(groups), ...spoken(x)] : spoken(x)).filter(Boolean);
    // One short utterance for each part, because some voices stop partway through a long one.
    parts.forEach((text, i) => { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.9; if (i === parts.length - 1) u.onend = () => readLabel(false); speechSynthesis.speak(u); });
    readLabel(true);
  }
});
$('word').onclick = () => $('word').close();
$('play').addEventListener('close', hush);
// The portfolio view. The record stays in this browser until the student saves it as a file.
const unsaved = () => !folio.empty(S) && (!S.saved || S.saved.stamp !== folio.stamp(S));
// Remind a learner to save after three activities, then a week after the last save.
const saveDue = () => unsaved() && (S.saved ? (Date.parse(today()) - Date.parse(S.saved.day)) / 864e5 >= 7 : Object.keys(S.log).length > 2);
const codesOf = g => ['A', 'K', 'S'].flatMap(k => GRADES[g][k].map((_, i) => g + k + (i + 1)));
const begun = code => !!S.words[code] || status(code).n > 0;
let found = null; // a file that was opened while this browser already holds work
let unsure = null; // a download that the learner has not confirmed yet. A browser can block one without telling the page.

function drawSaved() {
  $('folio-saved').textContent = folio.empty(S) ? 'Finish an activity and it will appear here.' : unsaved() ? `${S.saved ? `You last saved on ${folio.nice(S.saved.day)}. There is new work since then.` : 'You have not saved this as a file yet.'}` : `Saved on ${folio.nice(S.saved.day)}. Everything here is in your file.`;
}
const older = code => (S.words[code] || []).slice(0, -1).reverse();
function wordsOf(code) {
  const l = S.words[code] || [], s = status(code), young = parseInt(code) < 4;
  return `<div class="entry" data-entry="${code}">${mark(s.all)}<div><h4>${gloss(outcome(code))}</h4><small>${meter(s)}${code}. ${s.all ? `Completed on ${folio.nice(s.since)}. ` : ''}${stateOf(s)}</small>
    <label for="w-${code}">${young ? 'Say what you learned. A grown-up can type your words.' : l.length ? 'My own words. Can you explain it better now?' : 'Explain it in your own words, with an example you can relate to.'}</label>
    <textarea id="w-${code}" data-words="${code}" rows="4" maxlength="${folio.LONGEST}">${esc(l.length ? l.at(-1)[1] : '')}</textarea>
    ${older(code).length ? `<details class="more"><summary>What I wrote before</summary>${older(code).map(([d, t]) => `<blockquote>${esc(t)}<footer>${folio.nice(d)}</footer></blockquote>`).join('')}</details>` : ''}</div></div>`;
}
function drawFolio() {
  const mine = codesOf(S.grade).filter(begun), rest = Object.keys(GRADES).filter(g => +g !== +S.grade).map(g => [g, codesOf(g).filter(begun)]).filter(x => x[1].length);
  drawSaved();
  $('folio-save').disabled = folio.empty(S);
  $('folio-ask').innerHTML = found ? `<h3>This browser already holds some work</h3><p>Your file was saved${found.saved ? ` on ${folio.nice(found.saved)}` : ''}. Whose work is in this browser?</p>
    <div class="acts"><button type="button" class="go" data-folio="join">It is mine too. Put them together</button><button type="button" class="quiet" data-folio="replace">It is someone else’s. Show only my file</button><button type="button" class="quiet" data-folio="cancel">Cancel</button></div>
    <p class="note">“Show only my file” removes the other work from this browser. If its owner may still need it, cancel and let them save it first.</p>` : unsure ? `<h3>Did the file arrive?</h3><p>Look in your downloads for <b>${esc(unsure.name)}</b>. Some school computers block downloads.</p>
    <div class="acts"><button type="button" class="go" data-folio="got">Yes, I have the file</button><button type="button" class="quiet" data-folio="again">No, try again</button></div>` : '';
  $('folio-words').innerHTML = `<h2>Grade ${S.grade}</h2>${mine.length ? mine.map(wordsOf).join('') : `<p class="lead">Your Grade ${S.grade} outcomes will appear here when you finish an activity for them.</p>`}
    ${rest.map(([g, codes]) => `<details class="more"><summary>Grade ${g}: ${codes.length} ${codes.length === 1 ? 'outcome' : 'outcomes'}</summary>${codes.map(wordsOf).join('')}</details>`).join('')}`;
}
// Each day's writing is kept, so a student can see an explanation grow over the years.
function write(code, text) {
  const l = S.words[code] || [], last = l.at(-1), mine = last && last[0] === today();
  if (!text.trim()) { if (mine) l.pop(); else return; }
  else if (mine) last[1] = text;
  else if (!last || last[1] !== text) l.push([today(), text]);
  if (l.length) S.words[code] = l; else delete S.words[code];
  save(); drawSaved(); $('folio-save').disabled = folio.empty(S);
}
function openWords(code) {
  $('play').close(); C = null; go('portfolio'); drawFolio();
  const box = $('w-' + code), fold = box.closest('details'); if (fold) fold.open = true;
  box.scrollIntoView({ block: 'center' }); box.focus({ preventScroll: true });
}
function saveFile() {
  const grades = Object.keys(GRADES).map(g => ({ grade: g, name: BANDS[bandOf(g)].name, items: codesOf(g).filter(begun).map(code => { const s = status(code); return { code, text: outcome(code), state: s.all ? LEVELS[s.level].toLowerCase() : `Started. ${stateOf(s)}`, since: s.since, words: S.words[code] || [] }; }) })).filter(g => g.items.length);
  const next = codesOf(S.home).filter(c => !status(c).all || status(c).level < 3).slice(0, 5).map(outcome);
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([folio.page(S, today(), grades, next)], { type: 'text/html' }));
  a.href = url; a.download = `my-cyber-portfolio-${today()}.html`; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  unsure = { day: today(), stamp: folio.stamp(S), name: a.download }; found = null; drawFolio(); say(''); $('folio-ask').focus({ preventScroll: true });
}
const say = (text, bad) => { $('folio-msg').className = 'msg' + (bad ? ' wrong' : ''); $('folio-msg').textContent = text; };
function take(file, together) {
  const now = together ? folio.join(folio.clean(folio.record(S), today()), file) : file;
  Object.assign(S, { home: now.home || S.home || 0, won: now.won, day: now.day, toys: now.toys, log: now.log, words: now.words, hints: {} });
  for (const key of [...Object.keys(S.won), ...Object.keys(S.day)]) if (!S.log[key]) record(key);
  S.saved = together ? null : { day: file.saved || today(), stamp: folio.stamp(S) };
  found = null;
  // A file that names no grade was changed by hand. Keep its work and ask for the grade.
  if (!S.home) { save(); drawTrail(); $('start-msg').textContent = 'Your portfolio is open. Now choose your grade.'; return; }
  setGrade(S.home, true); go('portfolio'); drawFolio();
  say(together ? 'Your work is together now. Save a new file to keep it all.' : 'Your portfolio is open. Carry on where you stopped.');
}
$('folio-open').onchange = $('start-open').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  const first = !S.home;
  try {
    if (f.size > folio.BIGGEST) throw new Error('too big');
    const file = folio.read(await f.text(), today());
    if (folio.empty(S)) take(file); else { found = file; unsure = null; drawFolio(); say(''); $('folio-ask').scrollIntoView({ block: 'center' }); $('folio-ask').focus({ preventScroll: true }); }
  } catch (err) {
    const why = 'That file is not a portfolio from this site, or it is damaged. Nothing here has changed. Try your other copy.';
    if (first) $('start-msg').textContent = why; else say(why, true);
  }
  e.target.value = '';
};
let leaving = false;
const stay = () => { leaving = false; $('folio-leave').textContent = 'Clear this browser'; };
$('portfolio').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.dataset.word) return;
  if (b.id === 'folio-save') { stay(); return saveFile(); }
  if (b.id === 'folio-leave') {
    if (!leaving) { leaving = true; b.textContent = unsaved() ? 'Your new work is not saved. Tap again to delete it' : 'Tap again to clear this browser'; return; }
    try { localStorage.removeItem(KEY); } catch (err) { /* private mode */ }
    history.replaceState(null, '', location.pathname); return location.reload();
  }
  const d = b.dataset.folio;
  if (d === 'got') {
    S.saved = { day: unsure.day, stamp: unsure.stamp }; unsure = null; save(); drawFolio(); drawTrail();
    say('Good. Now keep a second copy somewhere safe, or give one to a parent.'); $('folio-save').focus();
  } else if (d === 'again') saveFile();
  else if (d === 'cancel') { found = null; drawFolio(); $('folio-save').focus(); }
  else if (d) take(found, d === 'join');
};
$('portfolio').oninput = e => { if (e.target.dataset.words) { stay(); write(e.target.dataset.words, e.target.value); } };
drawGrades(); drawLearn(); drawBoard(); drawDay(); drawMap(); route();
}
