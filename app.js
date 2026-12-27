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

let S = { grade: 6, story: 'maybank', done: {}, won: {}, hints: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* start fresh */ }
if (!GRADES[S.grade]) S.grade = 6;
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
const points = c => BANDS[c.band].pts * (S.hints[c.id] ? 0.75 : 1);
const practised = code => CHALLENGES.find(c => S.won[c.id] && c.codes.includes(code));

function drawGrades() {
  $('grades').innerHTML = Object.keys(GRADES).map(g => `<button type="button" data-grade="${g}" aria-label="Grade ${g}" aria-pressed="${+g === +S.grade}">${g}</button>`).join('');
}
function drawLearn() {
  const b = BANDS[bandOf(S.grade)], g = GRADES[S.grade];
  $('band-name').textContent = `Grade ${S.grade}: ${b.name}`;
  $('band-line').textContent = b.line;
  $('outcomes').innerHTML = [['A', 'Attitudes'], ['K', 'Knowledge'], ['S', 'Skills']].map(([k, name]) => `<div><h3>${name}</h3>${g[k].map((t, i) => {
    const code = S.grade + k + (i + 1), p = practised(code);
    return `<label class="out"><input type="checkbox" id="o-${code}" data-code="${code}" ${S.done[code] ? 'checked' : ''}><span>${esc(t)}<small>${code}${p ? flag(p.cat) + ' practised' : ''}</small></span></label>`;
  }).join('')}</div>`).join('');
  drawLesson();
}
function drawLesson() {
  const band = bandOf(S.grade), list = STORIES.filter(s => s.bands[band]);
  const s = list.find(x => x.id === S.story) || list[0], t = s.bands[band];
  $('story').innerHTML = list.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(x.title)} (${esc(x.when)})</option>`).join('');
  const linked = CHALLENGES.filter(c => c.band === band && c.story === s.id);
  const facts = band === 1 ? `<p class="ask">${esc(s.simple)}</p>` : `<ul>${s.known.map(k => `<li>${esc(k)}</li>`).join('')}</ul><p><b>Not known yet:</b> ${esc(s.unknown.join('. '))}.</p>`;
  $('lesson').innerHTML = `<ol class="steps">
    <li><h3>Name the facts</h3>${facts}<p class="note"><a href="${esc(s.url)}" rel="noopener">${esc(s.source)}</a>, read ${esc(s.read)}. Check for updates before class.</p></li>
    <li><h3>Examine it</h3><p class="ask">${esc(t.ask)}</p></li>
    <li><h3>Work out what we can do</h3><ul>${codeLine(t.codes)}</ul></li>
    <li><h3>Show it</h3><p>${esc(t.make)}</p><p><b>Grade ${S.grade} news task:</b> ${esc(GRADES[S.grade].apply)}</p>
    ${linked.length ? `<div class="acts">${linked.map(c => `<button type="button" class="go" data-play="${c.id}">${S.won[c.id] ? 'Replay' : 'Play'}: ${esc(c.title)}</button>`).join('')}</div>` : ''}</li></ol>`;
}
function drawBoard() {
  const won = CHALLENGES.filter(c => S.won[c.id]);
  $('score').textContent = `${won.reduce((n, c) => n + points(c), 0)} points, ${won.length} of ${CHALLENGES.length} flags`;
  $('board').innerHTML = `<div class="row heads"><div></div>${CATEGORIES.map(c => `<div class="cat">${flag(c.id)}${c.name}</div>`).join('')}</div>` +
    [1, 2, 3, 4].map(b => `<div class="row ${b === bandOf(S.grade) ? 'now' : ''}"><div><b>${BANDS[b].name}</b><span>${BANDS[b].grades}</span></div>${CATEGORIES.map(cat => {
      const c = CHALLENGES.find(x => x.band === b && x.cat === cat.id), w = S.won[c.id];
      return `<button type="button" class="tile ${w ? 'won' : ''}" data-play="${c.id}" aria-label="${cat.name}, ${BANDS[b].grades}: ${esc(c.title)}, ${points(c)} points${w ? ', captured' : ''}">${w ? flag(cat.id) : ''}<i>${points(c)}</i>${esc(c.title)}</button>`;
    }).join('')}</div>`).join('');
}

// One open challenge at a time.
let C = null, A = null;
const norm = s => s.toLowerCase().replace(/^\s*flag\s*\{/, '').replace(/[^a-z0-9]/g, '');
const fnv = s => { let h = 2166136261; for (const ch of norm(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
const shift = (t, k) => t.replace(/[A-Z]/g, ch => String.fromCharCode((ch.charCodeAt(0) - 65 - k + 26) % 26 + 65));
const btn = (n, label, on, name) => `<button type="button" class="${on ? 'on' : ''}" data-set="${n}" aria-pressed="${on}" ${name ? `aria-label="${esc(name)}"` : ''}>${esc(label)}</button>`;

function bodyOf(c) {
  if (c.kind === 'sort') return c.items.map(([t], i) => `<div class="item"><span>${esc(t)}</span><div class="opts" role="group" aria-label="${esc(t)}">${c.groups.map((g, j) => btn(`${i}:${j}`, g, A[i] === j)).join('')}</div></div>`).join('');
  if (c.kind === 'pick') return c.items.map(([t], i) => `<button type="button" class="pick ${A[i] ? 'on' : ''}" data-set="${i}" aria-pressed="${!!A[i]}">${esc(t)}</button>`).join('');
  if (c.kind === 'order') return `<ol>${A.map((n, i) => `<li><div class="item"><span>${esc(c.items[n])}</span><div class="opts"><button type="button" data-set="${i}:-1" aria-label="Move up: ${esc(c.items[n])}" ${i ? '' : 'disabled'}>Up</button><button type="button" data-set="${i}:1" aria-label="Move down: ${esc(c.items[n])}" ${i < A.length - 1 ? '' : 'disabled'}>Down</button></div></div></li>`).join('')}</ol>`;
  if (c.kind === 'budget') {
    const cost = c.items.reduce((n, x, i) => n + (A[i] ? x[1] : 0), 0), cut = c.items.reduce((n, x, i) => n + (A[i] ? x[2] : 0), 0);
    return c.items.map(([t, k, v], i) => `<button type="button" class="pick ${A[i] ? 'on' : ''}" data-set="${i}" aria-pressed="${!!A[i]}">${esc(t)}: costs ${k}, removes ${v} risk</button>`).join('') + `<p><b>Spent ${cost} of ${c.budget}. Risk removed: ${cut}.</b></p>`;
  }
  let h = '';
  if (c.log) h += `<pre tabindex="0">${esc(c.log.join('\n'))}</pre>`;
  if (c.table) h += `<div class="scroll"><table><thead><tr>${c.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.table.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (c.tool === 'cipher') h += `<p class="plain" id="plain">${esc(shift(c.cipher, 0))}</p><label for="shift">Shift back by <b id="by">0</b></label><input id="shift" type="range" min="0" max="25" value="0">`;
  if (c.tool === 'hash') h += `<p>Published hash: <code>${c.published}</code></p>` + c.notices.map((n, i) => `<div class="item"><span><b>Notice ${'ABC'[i]}.</b> ${esc(n)}<br><code id="h${i}"></code></span><button type="button" class="quiet" data-hash="${i}">Compute hash</button></div>`).join('');
  return h;
}
function draw() {
  const c = C, s = STORIES.find(x => x.id === c.story), won = S.won[c.id];
  $('play-body').innerHTML = `<div class="bar">${flag(c.cat)}<div><h2 id="play-title">${esc(c.title)}</h2><p>${BANDS[c.band].grades}, ${points(c)} points. Inspired by: ${esc(s.title)}</p></div><button type="button" class="quiet" data-act="close" style="margin:0">Close</button></div>
    <p class="lead">${esc(c.brief)}</p><div id="task">${bodyOf(c)}</div>
    ${c.kind === 'flag' ? `<form id="answer"><label for="flag">Your flag (${esc(c.format)})<input id="flag" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="FLAG{...}"></label><button class="go">Submit flag</button></form>` : '<div class="acts"><button type="button" class="go" data-act="check">Check my answer</button></div>'}
    <p class="msg" id="msg" role="status"></p>
    <div id="hint">${S.hints[c.id] ? `<p><b>Hint:</b> ${esc(c.hint)}</p>` : won ? '' : `<button type="button" class="quiet" data-act="hint" style="margin:0">Show a hint (costs ${BANDS[c.band].pts / 4} points)</button>`}</div>
    <div id="after">${won ? debrief(c) : ''}</div>`;
}
const debrief = c => `<div class="won-box">${flag(c.cat)}<h3>Flag captured</h3><p>${esc(c.learn)}</p><p><b>Talk about it:</b> ${esc(c.talk)}</p><p><b>You practised</b></p><ul>${codeLine(c.codes)}</ul>
  <div class="acts"><button type="button" class="go" data-act="lesson">See the news lesson</button><button type="button" class="quiet" data-act="next">Next challenge</button></div></div>`;
function open(id) {
  C = CHALLENGES.find(c => c.id === id);
  A = C.kind === 'order' ? C.items.map((_, i) => i) : C.items ? C.items.map(() => C.kind === 'sort' ? null : false) : null;
  draw();
  if (!$('play').open) $('play').showModal();
  $('play').scrollTop = 0;
}
function judge(ok, why) {
  $('msg').className = 'msg' + (ok ? '' : ' wrong');
  $('msg').textContent = ok ? 'Correct.' : why;
  if (!ok) return;
  S.won[C.id] = true; save(); drawBoard(); drawLearn();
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

function show(view) {
  const ctf = view === 'ctf';
  $('learn').hidden = ctf; $('ctf').hidden = !ctf;
  $('to-learn').setAttribute('aria-pressed', !ctf); $('to-ctf').setAttribute('aria-pressed', ctf);
}
const route = () => show(location.hash === '#ctf' ? 'ctf' : 'learn');
const go = view => { if (location.hash !== '#' + view) location.hash = view; show(view); };

$('to-learn').onclick = () => go('learn');
$('to-ctf').onclick = () => go('ctf');
addEventListener('hashchange', route);
$('grades').onclick = e => { const g = e.target.dataset.grade; if (!g) return; S.grade = +g; save(); drawGrades(); drawLearn(); drawBoard(); document.querySelector(`[data-grade="${g}"]`).focus(); };
$('outcomes').onchange = e => { const k = e.target.dataset.code; if (e.target.checked) S.done[k] = true; else delete S.done[k]; save(); };
$('story').onchange = e => { S.story = e.target.value; save(); drawLesson(); };
for (const id of ['lesson', 'board']) $(id).onclick = e => { const b = e.target.closest('[data-play]'); if (b) open(b.dataset.play); };
let sure = false;
$('reset').onclick = e => {
  if (!sure) { sure = true; e.target.textContent = 'Tap again to clear ticks and flags'; return; }
  sure = false; e.target.textContent = 'Clear my progress';
  S.done = {}; S.won = {}; S.hints = {}; save(); drawLearn(); drawBoard();
};
$('play').onclick = async e => {
  if (e.target === $('play')) return $('play').close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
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
  else if (d.act === 'hint') { S.hints[C.id] = true; save(); drawBoard(); $('hint').innerHTML = `<p><b>Hint:</b> ${esc(C.hint)}</p>`; }
  else if (d.act === 'lesson') {
    const story = C.story, band = C.band;
    if (bandOf(S.grade) !== band) S.grade = band * 3;
    if (STORIES.find(s => s.id === story).bands[band]) S.story = story;
    save(); $('play').close(); drawGrades(); drawLearn(); drawBoard(); go('learn');
    document.querySelector('.lesson').scrollIntoView();
  } else if (d.act === 'next') {
    const at = CHALLENGES.indexOf(C), rest = [...CHALLENGES.slice(at + 1), ...CHALLENGES.slice(0, at)].find(c => !S.won[c.id]);
    if (rest) open(rest.id); else $('play').close();
  }
};
$('play').oninput = e => { if (e.target.id === 'shift') { $('by').textContent = e.target.value; $('plain').textContent = shift(C.cipher, +e.target.value); } };
$('play').onsubmit = e => {
  e.preventDefault();
  const v = $('flag').value;
  if (!norm(v)) return judge(false, 'Type an answer first.');
  judge(fnv(v) === C.hash, 'That is not the flag. Check the evidence again.');
};
drawGrades(); drawLearn(); drawBoard(); route();
}
