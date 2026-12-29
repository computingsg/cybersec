// Play lab: 20 small simulations. Five big questions come back in all four grade bands, a little deeper each time.
// They run in the browser on any device. Every name, message, log and number in them is invented.
// They are warm-ups: finishing one never ticks an outcome, so "codes" only shows what it prepares a learner for.
// Each one teaches ONE new word, named only after the learner has seen the idea work.
const IDEAS = {
  identity: { ask: 'Is it really you?', spot: [10, 60] }, data: { ask: 'Who can see it?', spot: [30, 30] }, scams: { ask: 'Is it a trick?', spot: [50, 62] },
  systems: { ask: 'What if it breaks?', spot: [70, 30] }, judgement: { ask: 'How do we know?', spot: [90, 58] }
};

// Plain meanings for technical words. "is" says what it is, "like" compares it with something familiar.
// "find" lists the spellings to underline in the text of challenges, outcomes and Nadia's day.
const WORDS = {
  password: { w: 'Password', is: 'A secret that opens your account.', like: 'a key that lives in your head', find: 'passwords?|passphrases?' },
  private: { w: 'Private', is: 'Something only you and people you trust should know.', like: 'your diary' },
  scam: { w: 'Scam', is: 'A trick to make you give away money or secrets.', like: 'a wolf dressed as Grandma', find: 'scams?|scammers?' },
  update: { w: 'Update', is: 'A fix that mends a weak spot in a program or device.', like: 'a patch on a hole in your raincoat', find: 'updates?|patch(?:es|ed)?' },
  popup: { w: 'Pop-up', is: 'A box that jumps onto your screen without being asked for.', like: 'a stranger jumping into your photo', find: 'pop-ups?' },
  twostep: { w: 'Two-step login', is: 'A login that needs a second proof, such as a code on your phone.', like: 'a door with two different locks', find: 'two-step login|second login step' },
  breach: { w: 'Data breach', is: 'When private information gets out to people who should not have it.', like: 'a diary blown open in the street', find: 'data breach(?:es)?|breach(?:ed|es)?' },
  phishing: { w: 'Phishing', is: 'A message that pretends to be from someone you trust, to steal something.', like: 'a fishing hook hidden in bait', find: 'phishing' },
  backup: { w: 'Backup', is: 'A spare copy, kept somewhere else.', like: 'a spare key at a neighbour’s home', find: 'backups?' },
  source: { w: 'Source', is: 'Where a piece of information first came from.', like: 'the spring where a river begins' },
  passkey: { w: 'Passkey', is: 'A login held by your device that works only on the real website. There is nothing to type, so nothing to give away.', like: 'a key that refuses to turn in a copied lock', find: 'passkeys?' },
  encryption: { w: 'Encryption', is: 'Scrambling a message so that only someone with the key can read it.', like: 'a sealed envelope instead of a postcard', find: 'encryption|encrypt(?:s|ed)?' },
  domain: { w: 'Domain', is: 'The part of a web address that shows who owns the site: the ending, such as .com or .com.sg, and the one name before it.', like: 'the name on the front gate', find: 'domains?' },
  firewall: { w: 'Firewall', is: 'A guard that decides which network traffic may pass.', like: 'a fence with one watched gate', find: 'firewalls?' },
  log: { w: 'Log', is: 'A list of what happened on a computer, with times.', like: 'a visitor book at the front desk', find: 'logs' },
  session: { w: 'Session', is: 'The time you stay logged in. The site remembers you with a secret ticket.', like: 'a wristband at a theme park', find: 'sessions?|session keys?' },
  hash: { w: 'Hash', is: 'A short code worked out from a file. If the file changes at all, the code changes completely.', like: 'a fingerprint for a file', find: 'hash(?:es|ing)?|SHA-256' },
  anomaly: { w: 'Anomaly', is: 'Something that does not fit the usual pattern. It is a reason to check, not proof.', like: 'one set of footprints going the wrong way' },
  risk: { w: 'Risk', is: 'How likely something bad is, together with how much harm it would do.', like: 'deciding whether to carry an umbrella', find: 'risks?' },
  attribution: { w: 'Attribution', is: 'Saying who was behind an attack. It is hard, because accounts and addresses can be borrowed.', like: 'finding a coat at the scene and asking who wore it' },
  probability: { w: 'Probability', is: 'How likely something is, written as a number. A chance of 1 in 12 means about once in every 12 tries.', like: 'counting how many balls in a bag are red before you pick one' },
  random: { w: 'Random', is: 'Without a pattern, so knowing what came before does not help you guess what comes next.', like: 'a fair coin that never remembers its last flip' },
  baserate: { w: 'Base rate', is: 'How common something is before you look at any evidence.', like: 'knowing how rare snow is before you trust a snow warning' },
  // These are explained wherever they appear. They have no simulation of their own.
  malware: { w: 'Malware', is: 'A program made to do harm.', like: 'a germ for computers', find: 'malware' },
  virus: { w: 'Virus', is: 'A harmful program that copies itself from one computer to another.', like: 'a cold that passes from person to person', find: 'virus(?:es)?' },
  ransomware: { w: 'Ransomware', is: 'A harmful program that locks files and demands money.', like: 'a thief who changes your locks and sells you the key', find: 'ransomware' },
  server: { w: 'Server', is: 'A computer that other computers ask for things.', like: 'a kitchen that takes orders', find: 'servers?' },
  cipher: { w: 'Cipher', is: 'A rule for turning a message into code.', like: 'a secret alphabet', find: 'ciphers?' },
  manager: { w: 'Password manager', is: 'An app that remembers a different strong password for each account.', like: 'a locked key cabinet', find: 'password managers?' },
  securitykey: { w: 'Security key', is: 'A small device that proves it is you when you log in.', like: 'a house key for your account', find: 'FIDO2 security keys?|security keys?' },
  signature: { w: 'Digital signature', is: 'A mark made with a secret key. It shows which key signed a file, and that nobody changed the file since.', like: 'a wax seal: you need to know whose seal it is', find: 'digital signatures?' },
  minimise: { w: 'Data minimisation', is: 'Collecting and sharing only what is needed.', like: 'packing only what fits the trip', find: 'data minimisation' },
  spraying: { w: 'Password spraying', is: 'Trying one common password on many accounts.', like: 'trying the same key on every door in the street', find: 'password spraying' },
  threat: { w: 'Threat model', is: 'A plan that asks what we protect, from whom, and how.', like: 'thinking like a goalkeeper before the match', find: 'threat models?' },
  injection: { w: 'Prompt injection', is: 'Hiding an order inside text that an AI reads, so the AI obeys it.', like: 'slipping a fake note into the teacher’s pile', find: '(?:indirect )?prompt injection' },
  agent: { w: 'AI agent', is: 'An AI that can act for you, such as sending email, not just answer.', like: 'an assistant with your office keys', find: 'AI agents?' },
  quantum: { w: 'Quantum computer', is: 'A new kind of computer that could break some of today’s encryption if it becomes powerful enough.', like: 'a new tool that opens old locks', find: 'quantum computers?|post-quantum(?: encryption| cryptography)?' },
  vpn: { w: 'VPN', is: 'A protected connection into a private network from outside.', like: 'a covered walkway into a building', find: 'VPN' },
  regulator: { w: 'Regulator', is: 'A public body that checks whether organisations follow the rules.', like: 'a referee', find: 'regulators?' },
  access: { w: 'Access control', is: 'Rules for who may open or change something.', like: 'a guest list at the door', find: 'access control' },
  footprint: { w: 'Digital footprint', is: 'The trail you leave by what you post, tap and search.', like: 'footprints in wet sand', find: 'digital footprint' },
  tabletop: { w: 'Tabletop exercise', is: 'Practising an emergency by talking it through together.', like: 'a fire drill in chairs', find: 'tabletop exercise' }
};

// Flat drawings used on every stage. They are decoration, so the words beside them carry the meaning.
const ART = {
  robot: '<path fill="#16305c" d="M30 4h4v10h-4z"/><circle cx="32" cy="5" r="4" fill="#d3202f"/><rect x="12" y="13" width="40" height="28" rx="8" fill="#5b8db8"/><path fill="#fff" d="M18 20h28v12H18z"/><circle cx="25" cy="26" r="4" fill="#16305c"/><circle cx="39" cy="26" r="4" fill="#16305c"/><rect x="17" y="44" width="30" height="16" rx="4" fill="#3f6f9a"/><path fill="#ffd21f" d="M27 48h10v6H27z"/>',
  thief: '<path fill="#16305c" d="M10 60c0-14 9-22 22-22s22 8 22 22z"/><circle cx="32" cy="24" r="15" fill="#f0c9a0"/><path fill="#16305c" d="M17 19h30v9c-5 4-10 3-15-1-5 4-10 5-15 1z"/><path fill="#d3202f" d="M16 17c2-10 9-14 16-14s14 4 16 14z"/><circle cx="25" cy="23" r="2.5" fill="#fff"/><circle cx="39" cy="23" r="2.5" fill="#fff"/>',
  person: '<path fill="#0b4ea2" d="M10 60c0-14 9-22 22-22s22 8 22 22z"/><circle cx="32" cy="24" r="14" fill="#e9b98e"/><path fill="#3a2a20" d="M17 24C15 8 24 5 32 5s17 3 15 19c-3-8-8-10-15-10s-12 2-15 10z"/><circle cx="26" cy="26" r="2" fill="#10151c"/><circle cx="38" cy="26" r="2" fill="#10151c"/><path fill="none" stroke="#10151c" stroke-width="2" stroke-linecap="round" d="M27 32c3 3 7 3 10 0"/>',
  bear: '<circle cx="16" cy="14" r="9" fill="#a5672f"/><circle cx="48" cy="14" r="9" fill="#a5672f"/><circle cx="16" cy="14" r="4" fill="#f0c48f"/><circle cx="48" cy="14" r="4" fill="#f0c48f"/><circle cx="32" cy="30" r="23" fill="#b97a3e"/><ellipse cx="32" cy="38" rx="11" ry="8" fill="#f3d5ab"/><circle cx="24" cy="26" r="3" fill="#10151c"/><circle cx="40" cy="26" r="3" fill="#10151c"/><path fill="#10151c" d="M28 34h8l-4 5z"/><circle cx="32" cy="57" r="5" fill="#d3202f"/>',
  computer: '<rect x="5" y="8" width="54" height="38" rx="4" fill="#16305c"/><path fill="#d7ecf7" d="M10 13h44v28H10z"/><path fill="#5b8db8" d="M26 46h12v8H26z"/><path fill="#16305c" d="M18 54h28v5H18z"/>',
  hospital: '<path fill="#fff" stroke="#16305c" stroke-width="3" d="M8 20h48v39H8z"/><path fill="#d3202f" d="M28 25h8v7h7v8h-7v7h-8v-7h-7v-8h7z"/><path fill="#16305c" d="M4 14h56v7H4z"/>',
  school: '<path fill="#ffd21f" stroke="#16305c" stroke-width="3" d="M8 28h48v31H8z"/><path fill="#d3202f" stroke="#16305c" stroke-width="3" d="M4 28 32 6l28 22z"/><path fill="#16305c" d="M26 42h12v17H26z"/>',
  bug: '<path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L32 6"/><circle cx="32" cy="6" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L50.4 13.6"/><circle cx="50.4" cy="13.6" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L58 32"/><circle cx="58" cy="32" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L50.4 50.4"/><circle cx="50.4" cy="50.4" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L32 58"/><circle cx="32" cy="58" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L13.6 50.4"/><circle cx="13.6" cy="50.4" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L6 32"/><circle cx="6" cy="32" r="4.5" fill="#5e0d16"/><path stroke="#5e0d16" stroke-width="4" stroke-linecap="round" d="M32 32L13.6 13.6"/><circle cx="13.6" cy="13.6" r="4.5" fill="#5e0d16"/><circle cx="32" cy="32" r="18" fill="#d3202f"/><circle cx="25.5" cy="29" r="3.2" fill="#fff"/><circle cx="38.5" cy="29" r="3.2" fill="#fff"/><circle cx="25.5" cy="29" r="1.5" fill="#10151c"/><circle cx="38.5" cy="29" r="1.5" fill="#10151c"/><path fill="none" stroke="#5e0d16" stroke-width="2.5" stroke-linecap="round" d="M26 40q6-5 12 0"/>',
  shield: '<path fill="#0b4ea2" stroke="#fff" stroke-width="3" d="M32 4l24 8v18c0 16-10 25-24 30C18 55 8 46 8 30V12z"/><path fill="none" stroke="#fff" stroke-width="6" d="M20 31l9 9 16-18"/>',
  copy: '<path fill="#fff" stroke="#16305c" stroke-width="3" d="M8 6h32v40H8z"/><path fill="#ffd21f" stroke="#16305c" stroke-width="3" d="M24 18h32v40H24z"/><path stroke="#16305c" stroke-width="3" d="M31 30h18M31 38h18M31 46h11"/>',
  key: '<circle cx="19" cy="32" r="14" fill="currentColor" stroke="#16305c" stroke-width="3"/><circle cx="19" cy="32" r="5" fill="#fff" stroke="#16305c" stroke-width="3"/><path fill="currentColor" stroke="#16305c" stroke-width="3" d="M32 28h28v14h-7v-6h-6v6h-7v-6h-8z"/>',
  wifi: '<g fill="none" stroke="#16305c" stroke-width="6" stroke-linecap="round"><path d="M8 26c14-14 34-14 48 0M17 37c9-9 21-9 30 0"/></g><circle cx="32" cy="50" r="6" fill="#d3202f"/>',
  tower: '<path fill="none" stroke="#16305c" stroke-width="4" d="M32 14 16 60M32 14l16 46M22 42h20M19 52h26"/><circle cx="32" cy="12" r="7" fill="#d3202f"/>',
  letter: '<path fill="#fff" stroke="#16305c" stroke-width="3" d="M5 14h54v38H5z"/><path fill="none" stroke="#16305c" stroke-width="3" d="M5 14l27 22 27-22"/><circle cx="32" cy="36" r="6" fill="#d3202f"/>',
  postcard: '<path fill="#fff" stroke="#16305c" stroke-width="3" d="M5 14h54v38H5z"/><path stroke="#16305c" stroke-width="3" d="M11 24h20M11 32h20M11 40h14"/><path fill="#ffd21f" d="M42 20h12v12H42z"/>'
};
const art = (name, size = 64) => `<svg class="art" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${ART[name]}</svg>`;

// Small helpers for the simulations. "ui" gives each one its stage, its message line and its win.
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const nap = ms => new Promise(r => setTimeout(r, calm() ? Math.min(ms, 60) : ms));
const opt = (key, label, on) => `<button type="button" data-k="${key}" ${on === undefined ? '' : `aria-pressed="${!!on}"`}>${label}</button>`;
// Redraw without losing the keyboard's place.
const paint = (el, html) => { const k = el.contains(document.activeElement) && document.activeElement.dataset.k; el.innerHTML = html; if (k) { const b = el.querySelector(`[data-k="${k}"]`); if (b) b.focus({ preventScroll: true }); } };
const taps = (el, f) => { el.onclick = e => { const b = e.target.closest('[data-k]'); if (b && !b.disabled) f(b.dataset.k); }; };

// ---- Is it really you? ----
function guessRobot(ui) {
  let code = [3, 7], n = 0, busy = false, face = 'Ready?';
  const draw = () => paint(ui.el, `<div class="stage duel"><div class="who-is ${busy ? 'shake' : ''}">${art('robot', 120)}<b class="bubble">${face}</b></div>
    <div class="lock"><i></i><div>${code.map((d, i) => `<button type="button" data-k="d${i}" aria-label="Number ${i + 1} is ${d}. Tap to change it.">${d}</button>`).join('')}</div></div></div>
    <div class="ctl">${opt('less', 'Shorter')}${opt('more', 'Longer')}<button type="button" class="go" data-k="run">Let the robot guess</button></div>`);
  const run = async () => {
    if (busy) return; busy = true;
    const secret = +code.join(''), len = code.length, stop = Math.min(secret, 1000), frames = [0, 8, 16, 26, 34][len];
    for (let f = 0; f <= frames; f++) { n = Math.round(stop * f / frames); face = String(n).padStart(len, '0'); draw(); ui.say(`${n + 1} ${n ? 'guesses' : 'guess'}`); await nap(70); if (!ui.live()) return; }
    busy = false;
    if (secret >= 1000) { face = 'I give up!'; draw(); return ui.win('The robot stopped after 1,000 guesses. You beat it.'); }
    face = 'Got it!'; draw();
    ui.say(len === 4 ? `Found in ${n + 1} guesses. It starts at 0000, so a number near the start is quick to find.` : `Found in ${n + 1} ${n ? 'guesses' : 'guess'}. How could you make it try many more?`);
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); if (k === 'more' && code.length < 4) code.push(5); else if (k === 'less' && code.length > 1) code.pop(); else if (k[0] === 'd') code[+k[1]] = (code[+k[1]] + 1) % 10; else return ui.say(code.length === 4 ? 'Four numbers is the longest this lock can be.' : 'A lock needs at least one number.'); draw(); });
  return async () => { code = [7, 2, 9, 4]; draw(); await nap(700); await run(); };
}
function manyDoors(ui) {
  const names = ['Email', 'School', 'Videos', 'Game', 'Music'], tint = ['#ffd21f', '#4f9be0', '#e0525e', '#6cbf84', '#b48be0'], hue = ['yellow', 'blue', 'red', 'green', 'purple'];
  let keys = [0, 0, 0, 0, 0], second = false, open = [], stage = 1, busy = false;
  const draw = () => paint(ui.el, `<div class="stage"><div class="doors">${names.map((n, i) => `<button type="button" data-k="${i}" class="door ${open.includes(i) ? 'open' : ''}" style="color:${tint[keys[i]]}" aria-label="${n}, ${hue[keys[i]]} key${i === 0 && second ? ' and a second lock' : ''}${open.includes(i) ? ', opened by the thief' : ''}. Tap to change the key."><span class="leaf">${i === 0 && second ? '<em>2</em>' : ''}</span>${art('key', 40)}<b>${n}</b></button>`).join('')}</div></div>
    <div class="ctl">${opt('second', 'Second lock on email', second)}<button type="button" class="go" data-k="run">${stage === 1 ? 'The thief steals the Game key' : 'The thief steals the Email key'}</button></div>`);
  const run = async () => {
    if (busy) return; busy = true; open = []; draw();
    const from = stage === 1 ? 3 : 0, safe = i => i === 0 && second;
    ui.say(`The thief tries the ${hue[keys[from]]} key on every door.`);
    for (let i = 0; i < 5; i++) { await nap(420); if (!ui.live()) return; if (keys[i] === keys[from] && !safe(i)) { open.push(i); draw(); } }
    if (open.includes(0)) { await nap(500); if (!ui.live()) return; open = [0, 1, 2, 3, 4]; draw(); busy = false; return ui.say('Your email opened, and email can reset every other key. All the doors opened.'); }
    busy = false;
    if (stage === 1) {
      if (open.length > 1) return ui.say(`${open.length} doors opened with one key. Tap the doors to give them different keys.`);
      stage = 2; draw(); return ui.say('Only the game opened. Now a harder test: the thief goes for your email key.');
    }
    if (open.length) return ui.say(`${open.map(i => names[i]).join(' and ')} opened with the email key. Give ${open.length > 1 ? 'them' : 'it'} a different key.`);
    ui.win('The key was stolen, and the second lock still held.');
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); if (k === 'second') second = !second; else keys[k] = (keys[k] + 1) % 5; open = []; draw(); });
  return async () => { keys = [0, 1, 2, 3, 4]; second = false; stage = 1; draw(); await nap(800); await run(); await nap(900); second = true; draw(); await nap(800); await run(); };
}
function fakeLogin(ui) {
  const ways = { pw: ['Password', '“plum-river-9”', 'The thief types your password into the real site and gets in.'], code: ['Password and phone code', '“plum-river-9” and “402 118”', 'The fake page asks for the code as well, then passes on both within seconds. The thief gets in.'], pass: ['Passkey', '', 'Your device sees that this address is not the one your passkey was made for. It sends nothing.'] };
  let pick = 'pw', tried = new Set(), at = 0, busy = false, result = '';
  const box = (n, icon, name, sub) => `<div class="hop ${at === n ? 'at' : ''}">${art(icon, 64)}<b>${name}</b><small>${sub}</small></div>`;
  const draw = () => paint(ui.el, `<div class="stage"><div class="hops three-hops">${box(1, 'person', 'You', at >= 1 && ways[pick][1] ? `You type ${ways[pick][1]}` : at >= 1 ? 'Your device checks the address' : 'You tapped a link')}${box(2, 'thief', 'Fake page', at >= 2 && pick !== 'pass' ? `Copies ${ways[pick][1]}` : 'harbour-bank-login.example')}${box(3, 'computer', 'Real bank', result || 'harbourbank.example')}</div></div>
    <div class="ctl">${Object.keys(ways).map(k => opt(k, `${ways[k][0]}${tried.has(k) ? ' (tried)' : ''}`, k === pick)).join('')}<button type="button" class="go" data-k="run">Log in</button></div>`);
  const run = async () => {
    if (busy) return; busy = true; result = '';
    for (at = 1; at <= (pick === 'pass' ? 1 : 3); at++) { if (at === 3) result = 'Thief is in'; draw(); await nap(900); if (!ui.live()) return; }
    at = Math.min(at - 1, 3); if (pick === 'pass') result = 'Thief stays out'; tried.add(pick); busy = false; draw();
    const left = Object.keys(ways).filter(k => !tried.has(k));
    if (left.length) return ui.say(`${ways[pick][2]} Now try: ${left.map(k => ways[k][0].toLowerCase()).join(', ')}.`);
    ui.win('You tested all three. Only the login that checks the address itself gave the fake page nothing.');
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); pick = k; at = 0; result = ''; draw(); });
  return async () => { for (const k of Object.keys(ways)) { pick = k; at = 0; result = ''; draw(); await nap(500); await run(); await nap(900); if (!ui.live()) return; } };
}
function copiedTicket(ui) {
  const guards = { short: 'End the ticket after 15 minutes', device: 'Refuse a ticket on a new device', again: 'Ask for the passkey again before a big download' };
  const events = [['09:00', 'Mei logs in with a passkey and gets a ticket', () => 0], ['09:08', 'A thief copies the ticket', () => 0], ['09:10', 'The thief opens a patient record from another computer', g => g.device ? 'device' : ''], ['09:12', 'Hidden malware on Mei’s own laptop tries to download every record', g => g.again ? 'again' : ''], ['09:30', 'The thief tries the ticket from another computer again', g => g.short ? 'short' : g.device ? 'device' : '']];
  let on = {}, step = -1, busy = false;
  const draw = () => paint(ui.el, `<div class="stage"><ol class="timeline">${events.map(([t, what, stop], i) => { const s = stop(on), shown = i <= step; return `<li class="${shown ? s === 0 ? 'plain-event' : s ? 'held' : 'lost' : ''}"><b>${t}</b><span>${what}${shown && s !== 0 ? `<em>${s ? `Stopped: ${guards[s].toLowerCase()}` : 'It worked. The ticket was enough.'}</em>` : ''}</span></li>`; }).join('')}</ol></div>
    <p class="mini">Every guard makes the staff’s day slower, so you may switch on two.</p><div class="ctl">${Object.keys(guards).map(k => opt(k, guards[k], on[k])).join('')}<button type="button" class="go" data-k="run">Run the morning</button></div>`);
  const run = async () => {
    if (busy) return; busy = true;
    for (step = 0; step < 5; step++) { draw(); await nap(600); if (!ui.live()) return; }
    step = 4; busy = false; draw();
    const lost = events.filter(e => e[2](on) === '').length;
    if (lost) return ui.say(`${lost} ${lost === 1 ? 'attempt' : 'attempts'} still worked. Look at which computer each attempt came from.`);
    ui.win('All three attempts stopped, with only two guards.');
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); if (!on[k] && Object.values(on).filter(Boolean).length === 2) return ui.say('Two guards are already on. Switch one off first.'); on[k] = !on[k]; step = -1; draw(); });
  return async () => { on = { device: true, again: true }; draw(); await nap(800); await run(); };
}

// ---- Who can see it? ----
function listeningBear(ui) {
  const things = [['I like dinosaurs', 1], ['I live at 12 Hill Road', 0], ['Moo! I am a cow', 1], ['My password is Coco', 0], ['Blue is the best colour', 1], ['My friend Tia is home alone', 0]];
  let said = [];
  const draw = () => paint(ui.el, `<div class="stage bear"><div class="cloud ${said.some(i => !things[i][1]) ? 'peek' : ''}"><b>The bear’s cloud</b>${said.length ? said.map(i => `<span class="${things[i][1] ? '' : 'bad'}">${things[i][0]}</span>`).join('') : '<span class="empty">Nothing here yet</span>'}</div><div class="who-is">${art('bear', 130)}</div></div>
    <div class="ctl">${things.map(([t], i) => `<button type="button" data-k="${i}" ${said.includes(i) ? 'disabled' : ''}>Say “${t}”</button>`).join('')}${said.length ? opt('clear', 'Start again') : ''}</div>`);
  draw();
  taps(ui.el, k => {
    if (k === 'clear') { said = []; draw(); return ui.say('In this game you can start again. In real life, it is hard to take words back.'); }
    said.push(+k); draw();
    if (!things[k][1]) return ui.say('Uh-oh! The bear saved that. A stranger who looks in the cloud could read it. Tap “Start again”.');
    if (said.some(i => !things[i][1])) return ui.say('There is still something private in the cloud. Tap “Start again”.');
    if (said.length === 3) return ui.win('The bear had fun, and its cloud holds nothing private.');
    ui.say(`Whoosh! Your words flew up to the cloud. ${3 - said.length} more to go.`);
  });
  return async () => { said = []; for (const i of [0, 2, 4]) { said.push(i); draw(); await nap(800); if (!ui.live()) return; } ui.win('The bear had fun, and its cloud holds nothing private.'); };
}
function leakyBox(ui) {
  const f = { name: ['Name', 'Mina Tan'], id: ['ID number', 'ending 418B'], doctor: ['Doctor', 'Dr Lim'], visit: ['Visit date', '3 May'], colour: ['Favourite sticker', 'a frog'] };
  let safe = [], leaked = false;
  const has = k => !safe.includes(k), facts = () => ['name', 'id', 'doctor', 'visit'].filter(has).length;
  const call = () => `“Hello ${has('name') ? '<mark>Mina Tan</mark>' : 'there'}. This is ${has('doctor') ? '<mark>Dr Lim’s</mark>' : 'a'} clinic${has('visit') ? ', about your visit on <mark>3 May</mark>' : ''}.${has('id') ? ' Your ID number ends in <mark>418B</mark>.' : ''} Please pay a small fee today.”`;
  const draw = () => paint(ui.el, `<div class="stage"><div class="split"><div class="crate ${leaked ? 'burst' : ''}"><b>Clinic’s main box</b><span>Phone number (needed to call you)</span>${Object.keys(f).filter(has).map(k => `<button type="button" data-k="${k}">${f[k][0]}</button>`).join('')}</div>
    <div class="crate vault"><b>Separate safes (${safe.length} of 3 used)</b>${safe.map(k => `<button type="button" data-k="${k}">${f[k][0]}</button>`).join('') || '<span>Tap an item to lock it away</span>'}</div></div>
    ${leaked ? `<div class="call">${art('thief', 64)}<div><p>${call()}</p><small>True facts the caller can use: ${facts()} of 4</small></div></div>` : ''}</div>
    <div class="ctl"><button type="button" class="go" data-k="run">The main box leaks</button></div>`);
  const run = () => { leaked = true; draw(); if (facts() > 1) return ui.say('That call sounds real, because it is full of true facts. Lock away more of the facts it used.'); ui.win('The caller has almost nothing to say. You would hang up.'); };
  draw();
  taps(ui.el, k => { if (k === 'run') return run(); if (safe.includes(k)) safe = safe.filter(x => x !== k); else if (safe.length === 3) return ui.say('All three safes are full. Tap something in a safe to swap it.'); else safe.push(k); leaked = false; draw(); });
  return async () => { safe = []; for (const k of ['name', 'id', 'doctor']) { safe.push(k); leaked = false; draw(); await nap(600); if (!ui.live()) return; } run(); };
}
function envelope(ui) {
  const hops = [['person', 'Your phone'], ['wifi', 'Café wifi'], ['tower', 'Internet provider'], ['computer', 'Shop website']];
  let sealed = false, at = -1, busy = false, tried = new Set(), asking = false;
  const sees = i => i === 0 || i === 3 || !sealed ? '“Send 1 kite to Mina, card 5550”' : 'To: kites.example<br>x9#Qe!7…';
  const draw = () => paint(ui.el, `<div class="stage"><div class="hops">${hops.map(([a, n], i) => `<${asking ? `button type="button" data-k="h${i}"` : 'div'} class="hop ${at === i ? 'at' : ''}">${at === i ? `<span class="parcel">${art(sealed ? 'letter' : 'postcard', 40)}</span>` : ''}${art(a, 60)}<b>${n}</b><small>${i <= at ? `Sees: ${sees(i)}` : ' '}</small></${asking ? 'button' : 'div'}>`).join('')}</div></div>
    <div class="ctl">${asking ? '<p>One of the three stops after your phone can still read a sealed message. Tap it.</p>' : `${opt('open', 'http: postcard', !sealed)}${opt('seal', 'https: sealed envelope', sealed)}<button type="button" class="go" data-k="run">Send the order</button>`}</div>`);
  const run = async () => {
    if (busy) return; busy = true;
    for (at = 0; at < 4; at++) { draw(); await nap(850); if (!ui.live()) return; }
    at = 3; busy = false; tried.add(sealed); if (tried.size === 2) { sealed = true; asking = true; } draw();
    ui.say(asking ? 'Now you have seen both. One last question.' : sealed ? 'The stops in the middle saw only scrambled letters. Now send it as a postcard.' : 'Every stop on the way could read it. Now try the sealed envelope.');
  };
  const pick = i => { if (i === 0) return ui.say('Your phone wrote the message. Look at the stops after it.'); if (i < 3) return ui.say('This stop sees where the message is going, but the inside is scrambled.'); ui.win('The shop must read your order, so https does not tell you whether the shop is honest.'); };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); if (k[0] === 'h' && k.length === 2) return pick(+k[1]); sealed = k === 'seal'; at = -1; draw(); });
  return async () => { for (const s of [false, true]) { if (asking) break; sealed = s; await run(); await nap(900); if (!ui.live()) return; } pick(3); };
}
function fingerprint(ui) {
  const original = 'Exam is on Monday in Hall 3.';
  let first = '', now = '', changed = false, turn = 0;
  const grid = (h, label) => `<div class="print" role="img" aria-label="${label}">${[...h].map((c, i) => `<i style="background:hsl(${parseInt(c, 16) * 22} 65% ${40 + parseInt(c, 16) * 2}%)" class="${first && c !== first[i] ? 'diff' : ''}"></i>`).join('')}</div>`;
  const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
  ui.el.innerHTML = `<div class="stage"><div class="split prints"><div><b>Fingerprint of the original</b><div id="fp-a"></div></div><div><b>Fingerprint of your copy</b><div id="fp-b"></div></div></div></div>
    <label for="fp-text">Your copy of the notice</label><input id="fp-text" autocomplete="off" spellcheck="false" value="${original}"><div class="ctl">${opt('one', 'Change 3 to 8')}${opt('back', 'Put the original back')}</div>`;
  const input = ui.el.querySelector('input');
  const look = async () => {
    const mine = ++turn;
    try { if (!first) first = await sha(original); now = await sha(input.value); } catch (e) { return ui.say('This browser cannot make fingerprints here. Open the site over https.'); }
    if (mine !== turn || !ui.live()) return;
    const n = [...now].filter((c, i) => c !== first[i]).length;
    ui.el.querySelector('#fp-a').innerHTML = grid(first, 'Original pattern of 64 squares'); ui.el.querySelector('#fp-b').innerHTML = grid(now, n ? `${n} of 64 squares are different` : 'All 64 squares match');
    if (n) { changed = true; ui.say(`${n} of 64 squares changed. Now make the two fingerprints match again.`); }
    else if (changed) ui.win('They match only when every letter, space and full stop is the same.');
    else ui.say('The two match. Change one letter in your copy.');
  };
  input.oninput = look; look();
  taps(ui.el, k => { input.value = k === 'one' ? original.replace('3', '8') : original; look(); });
  return async () => { input.value = original.replace('3', '8'); await look(); await nap(1600); input.value = original; await look(); };
}

// ---- Is it a trick? ----
function popTricks(ui) {
  const b = { hurry: ['Hurry!', 'Be quick! Only 1 minute left!', '#d3202f'], prize: ['Prize!', 'You won 1,000 gems!', '#e0a800'], secret: ['Secret!', 'Do not tell your mum.', '#0b4ea2'] };
  let left = Object.keys(b);
  const draw = () => paint(ui.el, `<div class="stage pops"><div class="balloons">${left.map(k => `<button type="button" data-k="${k}" style="background:${b[k][2]}" aria-label="Pop the balloon: ${b[k][0]}">${b[k][0]}</button>`).join('')}</div>
    <div class="note-card">${left.map(k => `<p>${b[k][1]}</p>`).join('')}<p><b>Tell me your password.</b></p></div></div>${left.length ? '' : `<div class="ctl">${opt('type', 'Type my password')}${opt('tell', 'Leave it and tell a grown-up')}</div>`}`);
  draw();
  taps(ui.el, k => {
    if (k === 'type') return ui.say('That is what the trickster wants. Without the balloons, does it still sound like a good idea?');
    if (k === 'tell') return ui.win('You popped the tricks and saw what it really wanted.');
    left = left.filter(x => x !== k); draw(); ui.say(left.length ? 'Pop! The message got smaller.' : 'All the tricks are gone. Look at what it really asks. What will you do?');
  });
  return async () => { while (left.length) { left.pop(); draw(); await nap(800); if (!ui.live()) return; } ui.win('Leave it and tell a grown-up. That is the way.'); };
}
function trickster(ui) {
  const tricks = { hurry: ['Say “only 30 minutes left”', 2], name: ['Copy a bank’s name and logo', 3], news: ['Mention something true from today’s news', 3], rude: ['Use lots of spelling mistakes', -2] };
  const habits = { padlock: ['Look for a padlock', 0, 'The trickster’s site can show a padlock too. Nobody is safer.'], spell: ['Look for bad spelling', 1, 'This message has perfect spelling, so it helped only one person.'], app: ['Ignore the link and open the official app yourself', 7, ''] };
  let on = {}, stage = 1, habit = '';
  const fooled = () => Math.max(0, 2 + Object.keys(tricks).reduce((n, k) => n + (on[k] ? tricks[k][1] : 0), 0) - (habit ? habits[habit][1] : 0));
  const draw = () => paint(ui.el, `<div class="stage"><div class="crowd" role="img" aria-label="${fooled()} of 10 people believe the message">${Array.from({ length: 10 }, (_, i) => `<span class="${i < fooled() ? 'fooled' : ''}">${art('person', 52)}</span>`).join('')}</div><p class="big-count">${fooled()} of 10 pretend people believe it</p></div>
    <div class="ctl">${stage === 1 ? Object.keys(tricks).map(k => opt(k, tricks[k][0], on[k])).join('') : Object.keys(habits).map(k => opt(k, habits[k][0], habit === k)).join('')}</div>`);
  const judge = () => {
    if (stage === 1) { if (fooled() < 10) return ui.say('Some people are still not sure. Which other trick would work on them?'); stage = 2; draw(); return ui.say('All ten believe it. Now switch sides. Teach them one habit that protects them.'); }
    if (habits[habit][1] < 5) return ui.say(habits[habit][2]);
    ui.win('One habit beat every trick, because it never uses the link in the message.');
  };
  draw();
  taps(ui.el, k => { if (stage === 1) on[k] = !on[k]; else habit = k; draw(); judge(); });
  return async () => { if (stage === 1) { on = {}; for (const k of ['hurry', 'name', 'news']) { on[k] = true; draw(); await nap(700); if (!ui.live()) return; } judge(); await nap(1400); } habit = 'app'; draw(); judge(); };
}
function linkXray(ui) {
  // [host name, path, how many names make up the ending, what Nadia says]. The .gov.sg address is the real ScamShield site.
  const links = [['library.northfield.example', '/books', 1, 'Northfield owns it. “library” is just one of its rooms.'], ['northfield.example.quick-forms.example', '/reset', 1, 'The school’s name is only decoration in front. The owner is quick-forms.example.'], ['northfie1d.example', '/login', 1, 'This is the owner, but look again: it has the number 1 in place of the letter l. It is a copycat.'], ['safe-northfield.example', '/prize', 1, 'A dash does not split a name. safe-northfield.example is a different owner from northfield.example.'],
    ['www.scamshield.gov.sg', '/check', 2, 'Some endings have two parts. Singapore uses .com.sg, .edu.sg, .gov.sg and .org.sg. The owner is the name just before the whole ending: scamshield.gov.sg.'], ['scamshield.gov.sg.claim-help.example', '/refund', 1, 'Here .gov.sg sits in front, so it is only decoration. The ending is .example, and the owner is claim-help.example.']];
  let i = 0, got = false;
  const parts = () => links[i][0].split('.'), own = () => parts().length - links[i][2] - 1;
  const draw = () => paint(ui.el, `<div class="stage"><p class="mini">Link ${i + 1} of ${links.length}. ${i < 4 ? 'The school’s real site is northfield.example.' : 'The real site is scamshield.gov.sg.'}</p><div class="link">${'<span>https://</span>'}${parts().map((p, n) => `${n ? '<span>.</span>' : ''}<button type="button" data-k="${n}" class="${got ? (n >= own() ? 'owner' : 'fade') : ''}">${p}</button>`).join('')}<span class="${got ? 'fade' : ''}">${links[i][1]}</span></div></div>
    ${got && i < links.length - 1 ? `<div class="ctl"><button type="button" class="go" data-k="next">Next link</button></div>` : ''}`);
  const tap = n => {
    if (n > own()) return ui.say(links[i][2] > 1 ? 'That is part of the ending. This ending has two parts: .gov.sg. The owner’s name comes just before the whole ending.' : 'That is the ending, like .com or .sg. The owner’s name comes just before the ending.');
    if (n < own()) return ui.say('Anyone can put a name there. Start at the first single slash and read backwards.');
    got = true; draw();
    if (i === links.length - 1) return ui.win(links[i][3]);
    ui.say(links[i][3]);
  };
  draw();
  taps(ui.el, k => { if (k === 'next') { i++; got = false; draw(); return ui.say('Who owns this one?'); } if (!got) tap(+k); });
  return async () => { for (;;) { if (!got) { await nap(500); tap(own()); } if (i === links.length - 1) return; await nap(1700); if (!ui.live()) return; i++; got = false; draw(); } };
}
function moneyTrail(ui) {
  // [minute after 02:00, sender, account, dollars]
  const pays = [[0, 'C1', 'Corner shop', 12], [4, 'C2', 'Corner shop', 31], [8, 'C3', 'Rent office', 900], [10, 'C4', 'M-77', 1900], [12, 'C5', 'M-77', 1950], [12, 'C1', 'Corner shop', 8], [14, 'C6', 'M-77', 1880], [16, 'C2', 'M-77', 1990], [18, 'C7', 'Corner shop', 45], [18, 'C3', 'M-77', 1940], [24, 'C8', 'Corner shop', 19]];
  const accounts = ['Corner shop', 'Rent office', 'M-77'];
  let t = 0, busy = false;
  const clock = () => `02:${String(t).padStart(2, '0')}`;
  const body = () => accounts.map(a => { const p = pays.filter(x => x[2] === a && x[0] <= t), sum = p.reduce((n, x) => n + x[3], 0), gone = a === 'M-77' && t >= 22; return `<div class="acct"><b>${a}</b><div class="lane">${p.map(x => `<i style="left:${x[0] / 24 * 94}%;--s:${x[3] > 500 ? 22 : 11}px" title="${x[1]}, $${x[3]}"></i>`).join('')}</div><span>${gone ? 'Emptied at 02:22' : `$${sum.toLocaleString('en')} from ${new Set(p.map(x => x[1])).size} ${new Set(p.map(x => x[1])).size === 1 ? 'person' : 'people'}`}</span><button type="button" data-k="${a}">Pause it</button></div>`; }).join('');
  ui.el.innerHTML = `<div class="stage"><p class="big-count" id="mt-clock"></p><div id="mt-body"></div></div><label for="mt-time">Move time forward</label><input id="mt-time" type="range" min="0" max="24" step="2" value="0">`;
  const input = ui.el.querySelector('input'), draw = () => { input.value = t; ui.el.querySelector('#mt-clock').textContent = clock(); paint(ui.el.querySelector('#mt-body'), body()); };
  const pause = a => {
    const n = pays.filter(x => x[2] === a && x[0] <= t).length;
    if (a !== 'M-77') return ui.say(a === 'Corner shop' ? 'Many people pay the shop, but in small amounts spread over time. That is normal for a shop.' : 'One large payment to a rent office is normal. You would lock out an honest tenant.');
    if (t >= 22) return ui.say('Too late. The money left at 02:22. Move time back and act sooner.');
    if (n < 3) return ui.say(`You have seen ${n} ${n === 1 ? 'payment' : 'payments'} to it. That is not a pattern yet. Move time forward.`);
    ui.win(`You paused M-77 at ${clock()} after ${n} similar payments, before the money left.`);
  };
  input.oninput = () => { t = +input.value; draw(); if (t >= 22) ui.say('The money has gone from M-77. Move time back and act sooner.'); };
  draw(); taps(ui.el, k => { if (!busy) pause(k); });
  return async () => { busy = true; for (t = 0; t <= 14; t += 2) { draw(); await nap(350); if (!ui.live()) return; } t = 14; busy = false; draw(); pause('M-77'); };
}

// ---- What if it breaks? ----
// A virus spreads from computer to neighbouring computer. (The code still calls it "bug", its first name.) Levels 1 to 3 add shields, then a backup, then a wall.
const NETS = {
  1: { w: 4, h: 3, bug: [0, 0], keep: { '3,2': 'hospital' }, shields: 2, demo: ['3,1', '2,2'] },
  2: { w: 5, h: 4, bug: [0, 1], keep: { '4,3': 'hospital', '2,1': 'school' }, shields: 2, backups: 1, demo: ['4,2', '3,3', 'b2,1'] },
  3: { w: 6, h: 4, bug: [0, 0], keep: { '0,3': 'school', '5,1': 'hospital' }, shields: 3, walls: true, gate: 2, demo: ['w3', '3,2', '0,2', '1,3'] }
};
const bugSpread = level => ui => {
  const m = NETS[level], id = (x, y) => `${x},${y}`;
  let shields = [], backup = '', wall = 0, sick = [], busy = false;
  // The wall stands left of column "wall". Only the gate row can pass through it.
  const blocked = (a, b) => wall && a[1] === b[1] && Math.max(a[0], b[0]) === wall && Math.min(a[0], b[0]) === wall - 1 && a[1] !== m.gate;
  const label = k => m.keep[k] === 'hospital' ? 'hospital' : m.keep[k] === 'school' ? 'school' : 'computer';
  const cell = (x, y) => {
    const k = id(x, y), s = sick.includes(k), start = x === m.bug[0] && y === m.bug[1], saved = s && backup === k && !busy;
    return `<button type="button" data-k="${k}" class="node ${s ? saved ? 'saved' : 'sick' : ''} ${m.keep[k] ? 'keep' : ''} ${wall === x && wall ? (y === m.gate ? 'gate' : 'wall') : ''}" aria-label="Row ${y + 1}, column ${x + 1}: ${label(k)}${start ? ', where the virus starts' : ''}${shields.includes(k) ? ', shield on' : ''}${backup === k ? ', has a backup' : ''}${s ? saved ? ', brought back' : ', infected' : ''}">${art(m.keep[k] || 'computer', 46)}${start || (s && !saved) ? `<span>${art('bug', 28)}</span>` : shields.includes(k) ? `<span>${art('shield', 28)}</span>` : backup === k ? `<span>${art('copy', 28)}</span>` : ''}</button>`;
  };
  const draw = () => paint(ui.el, `<div class="stage"><div class="net" style="--w:${m.w}">${Array.from({ length: m.h }, (_, y) => Array.from({ length: m.w }, (_, x) => cell(x, y)).join('')).join('')}</div></div>
    <p class="mini">Shields left: ${m.shields - shields.length}. ${m.backups ? `Backups left: ${backup ? 0 : 1}. ` : ''}The ${Object.values(m.keep).join(' and the ')} cannot take a shield, because ${Object.keys(m.keep).length > 1 ? 'they run' : 'it runs'} old machines.${level === 2 ? ' Tap one of them to give it the backup.' : ''}</p>
    <div class="ctl">${m.walls ? [1, 2, 3, 4, 5].map(n => opt('w' + n, `Wall ${n}`, wall === n)).join('') : ''}${opt('clear', 'Clear')}<button type="button" class="go" data-k="run">Let the virus loose</button></div>`);
  const run = async () => {
    if (busy) return; busy = true; sick = [id(...m.bug)]; let edge = [m.bug];
    while (edge.length) {
      draw(); await nap(420); if (!ui.live()) return;
      const next = [];
      for (const [x, y] of edge) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = [x + dx, y + dy], k = id(...p); if (p[0] < 0 || p[1] < 0 || p[0] >= m.w || p[1] >= m.h || sick.includes(k) || shields.includes(k) || blocked([x, y], p)) continue; sick.push(k); next.push(p); }
      edge = next;
    }
    busy = false; draw();
    const lost = Object.keys(m.keep).filter(k => sick.includes(k) && backup !== k);
    if (lost.length) return ui.say(`The virus reached the ${lost.map(label).join(' and the ')}. Which computers did it pass through to get there?`);
    ui.win(level === 1 ? 'The hospital stayed safe, because its neighbours were mended.' : level === 2 ? 'Shields protected one place. The backup brought the other one back.' : 'The wall had to leave a gate open, so you guarded the gate as well.');
  };
  const set = k => {
    if (k === 'clear') { shields = []; backup = ''; wall = 0; }
    else if (k[0] === 'w') wall = wall === +k[1] ? 0 : +k[1];
    else if (k === id(...m.bug)) return ui.say('The virus is already here. Protect the computers around it.');
    else if (m.keep[k]) { if (!m.backups) return ui.say(`The ${label(k)} cannot take a shield. Protect the computers beside it.`); backup = backup === k ? '' : k; }
    else if (shields.includes(k)) shields = shields.filter(x => x !== k);
    else if (shields.length === m.shields) return ui.say('No shields left. Tap a shield to take it back.');
    else shields.push(k);
    sick = []; draw();
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') run(); else set(k); });
  return async () => { shields = []; backup = ''; wall = 0; for (const k of m.demo) { set(k[0] === 'b' ? k.slice(1) : k); await nap(600); if (!ui.live()) return; } await run(); };
};
function hundredAttacks(ui) {
  const items = { mfa: ['Two-step login', 2], patch: ['Fast updates', 3], backup: ['Tested backups', 3], wall: ['Expensive firewall', 6], poster: ['Posters', 1] };
  // The same 100 attacks every time, so two plans can be compared fairly.
  const rolls = Array.from({ length: 100 }, (_, i) => [i % 2, (i * 37 % 100) / 100, (i * 61 % 100) / 100]);
  let on = {}, results = [], busy = false;
  const spent = () => Object.keys(items).reduce((n, k) => n + (on[k] ? items[k][1] : 0), 0);
  const fate = ([kind, r, b]) => { let p = 1; if (kind === 0) { if (on.mfa) p *= 0.2; if (on.poster) p *= 0.9; } else if (on.patch) p *= 0.2; if (on.wall) p *= 0.7; return r >= p ? 'stopped' : on.backup && b < 0.9 ? 'back' : 'gone'; };
  const count = f => results.filter(x => x === f).length;
  const draw = () => paint(ui.el, `<div class="stage"><div class="hundred" role="img" aria-label="${results.length ? `${count('stopped')} attacks stopped, ${count('back')} recovered from, ${count('gone')} lost files for good` : 'Each square will show one attack'}">${Array.from({ length: 100 }, (_, i) => `<i class="${results[i] || ''}"></i>`).join('')}</div>
    <p class="keyline"><span class="stopped">${count('stopped')} stopped</span><span class="back">${count('back')} got in, files recovered</span><span class="gone">${count('gone')} lost files for good</span></p></div>
    <div class="ctl">${Object.keys(items).map(k => opt(k, `${items[k][0]}, ${items[k][1]} ${items[k][1] === 1 ? 'point' : 'points'}`, on[k])).join('')}<button type="button" class="go" data-k="run">Run 100 attacks (${spent()} of 8 points spent)</button></div>`);
  const run = async () => {
    if (busy) return; busy = true; results = [];
    for (let i = 0; i < 100; i += 10) { results.push(...rolls.slice(i, i + 10).map(fate)); draw(); await nap(110); if (!ui.live()) return; }
    busy = false; const gone = count('gone');
    if (gone > 3) return ui.say(`${gone} attacks destroyed files for good. Aim for 3 or fewer. ${on.backup ? 'Now make fewer attacks get in.' : 'What would help after an attack gets in?'}`);
    ui.win(`Only ${gone} of 100 did lasting harm, and you stayed within the budget. Zero was never on offer.`);
  };
  draw();
  taps(ui.el, k => { if (busy) return; if (k === 'run') return run(); if (!on[k] && spent() + items[k][1] > 8) return ui.say(`That would cost ${spent() + items[k][1]} points. You have 8.`); on[k] = !on[k]; results = []; draw(); });
  return async () => { on = {}; for (const k of ['mfa', 'patch', 'backup']) { on[k] = true; draw(); await nap(500); if (!ui.live()) return; } await run(); };
}

// ---- How do we know? ----
function popupStorm(ui) {
  let boxes = 1, still = false, left = false;
  const draw = () => paint(ui.el, `<div class="stage storm ${still ? '' : 'loud'}">${Array.from({ length: boxes }, (_, i) => `<button type="button" data-k="p${i}" class="alarm" style="left:${8 + (i * 29) % 58}%;top:${8 + (i * 37) % 56}%"><b>WARNING!</b>Tap here now!</button>`).join('')}${left ? `<div class="helper">${art('person', 96)}<b>“Thank you for telling me.”</b></div>` : ''}</div>
    <div class="ctl">${opt('tell', 'Tell a grown-up')}${opt('leave', 'Leave it')}${opt('stop', 'Stop, hands off')}</div>`);
  const act = k => {
    if (k[0] === 'p') { still = false; boxes = Math.min(9, boxes * 2 + 1); draw(); return ui.say('More boxes jumped out! Tapping makes it worse. What should your hands do first?'); }
    if (k === 'stop') { still = true; draw(); return ui.say('Hands off. The screen is quieter already. Take one slow breath. Now what?'); }
    if (!still) return ui.say('It is still flashing and hard to think. First, stop.');
    if (k === 'leave') { boxes = 0; draw(); return ui.say('You did not tap or reply. One more thing to do.'); }
    if (boxes) return ui.say('Good idea, and first leave the boxes alone.');
    left = true; draw(); ui.win('Stop, leave it, tell. You are not in trouble for asking.');
  };
  draw(); taps(ui.el, act);
  return async () => { left = false; for (const k of ['stop', 'leave', 'tell']) { act(k); await nap(900); if (!ui.live()) return; } };
}
function rumour(ui) {
  const chain = [['Ana', 'My teacher said the school website might be closed on Friday for repairs.', 0], ['Ben', 'Ana’s teacher said the school website might be closed on Friday for repairs.', 0], ['Cam', 'The school website will be closed on Friday for repairs.', 'Cam dropped “might” and who said it.'], ['Dee', 'School will be closed on Friday for repairs.', 'Dee dropped “website”. Now it is the whole school!'], ['Eli', 'School will be closed on Friday because of hackers!', 'Eli swapped “repairs” for a guess.']];
  let n = 1, found = [];
  const draw = () => paint(ui.el, `<div class="stage"><div class="chain">${chain.slice(0, n).map(([who, say], i) => `<button type="button" data-k="${i}" class="${found.includes(i) ? 'caught' : ''}" ${n < 5 ? 'disabled' : ''}>${art('person', 44)}<span><b>${who}</b>${say}${found.includes(i) ? `<em>${chain[i][2]}</em>` : ''}</span></button>`).join('')}</div></div>
    ${n < 5 ? `<div class="ctl"><button type="button" class="go" data-k="next">Pass it on</button></div>` : ''}`);
  const tap = i => {
    if (!chain[i][2]) return ui.say(i ? 'Ben kept every important part, and said where it came from.' : 'Ana is where the story starts. Compare the others with this one.');
    if (!found.includes(i)) found.push(i); draw();
    if (found.length === 3) return ui.win('Three small changes turned a website repair into a hacker story. Nobody meant to lie.');
    ui.say(`${chain[i][2]} ${3 - found.length} more to find.`);
  };
  draw();
  taps(ui.el, k => { if (k === 'next') { n++; draw(); return ui.say(n < 5 ? 'And on it goes.' : 'Now tap the three friends who changed what it means.'); } tap(+k); });
  return async () => { n = 5; draw(); for (const i of [2, 3, 4]) { await nap(900); if (!ui.live()) return; tap(i); } };
}
// A pretend command line. It understands ls, cat, grep, help and clear, and touches nothing real.
const CASES = {
  3: {
    files: {
      'readme.txt': ['The library closes at 18:00.', 'Last night, somebody came in after that.', 'Every door opening is in door.log.', 'cards.txt says who holds each card.'],
      'door.log': ['08:02 card-03 OPEN', '08:15 card-11 OPEN', '09:40 card-07 OPEN', '12:05 card-03 OPEN', '13:22 card-19 OPEN', '15:48 card-11 OPEN', '17:51 card-03 OPEN', '23:14 card-19 OPEN'],
      'cards.txt': ['card-03 Ms Ong, librarian', 'card-07 Mr Rao, teacher', 'card-11 Lina, student helper', 'card-19 reported lost on Monday']
    },
    chips: ['ls', 'cat readme.txt', 'cat door.log', 'grep 23: door.log', 'cat cards.txt'], need: ['door.log'],
    ask: 'Which card opened the door at night?', answers: [['card-03', 'That card was used in opening hours. Look for a time after 18:00.'], ['card-11', 'Its last use was at 15:48. Look later in the log.'], ['card-19', ''], ['card-07', 'That was at 09:40, in the morning.']],
    win: 'Card-19 opened it at 23:14. That card was reported lost, so we know the card, not the person.', demo: ['cat readme.txt', 'cat door.log', 'grep 23: door.log'], right: 'card-19'
  },
  4: {
    files: {
      'alert.txt': ['16:20 account "omar" copied exam-papers.zip', 'The office says: "It was Omar. Case closed?"'],
      'login.log': ['08:55 omar 192.0.2.18   OK   usual laptop', '09:10 lea  192.0.2.40   OK   usual laptop', '16:02 lea  203.0.113.5  FAIL new device', '16:03 omar 203.0.113.5  OK   new device', '16:20 omar 203.0.113.5  COPY exam-papers.zip'],
      'travel.txt': ['omar: flight 14:10 to 19:30, no wifi on board', 'lea:  in the office all day']
    },
    chips: ['ls', 'cat alert.txt', 'grep omar login.log', 'grep 203.0.113.5 login.log', 'cat travel.txt'], need: ['login.log', 'travel.txt'],
    ask: 'What does the evidence support?', answers: [['Omar copied the papers', 'His account did. Look at where Omar was at 16:20, and at the device.'], ['Lea copied the papers', 'The same new device failed to log in as Lea. That points away from her too.'], ['Somebody else used Omar’s account', '']],
    win: '', demo: ['cat alert.txt', 'grep 203.0.113.5 login.log', 'cat travel.txt'], right: 'Somebody else used Omar’s account', sure: true
  }
};
const terminal = level => ui => {
  const c = CASES[level]; let lines = ['Type a command, or tap one below.'], read = new Set(), sure = false, busy = false;
  const clean = s => s.replace(/[&<>"]/g, x => '&#' + x.charCodeAt(0) + ';');
  ui.el.innerHTML = `<div class="stage term"><pre tabindex="0" id="tm-out" aria-live="polite"></pre><form id="tm-form"><label for="tm-in">detective$</label><input id="tm-in" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>
    <div class="ctl chips">${c.chips.map(x => `<button type="button" data-k="run:${x}"><code>${x}</code></button>`).join('')}</div>
    <h3>${c.ask}</h3><div class="ctl" id="tm-ask">${c.answers.map(([a], i) => opt('ans:' + i, a)).join('')}</div><div id="tm-sure"></div>`;
  const out = ui.el.querySelector('#tm-out'), input = ui.el.querySelector('#tm-in');
  const show = () => { out.innerHTML = lines.slice(-40).map(clean).join('\n'); out.scrollTop = out.scrollHeight; };
  const exec = cmd => {
    const [name, ...rest] = cmd.trim().split(/\s+/); lines.push('detective$ ' + cmd.trim());
    const get = f => { if (c.files[f]) { read.add(f); return c.files[f]; } lines.push(f ? `No file called ${f}. Type ls to see the files.` : 'Which file? Try: cat ' + Object.keys(c.files)[0]); return null; };
    if (name === 'ls') { lines.push(Object.keys(c.files).join('   ')); ui.say('ls means “list”. These are the files you can open.'); }
    else if (name === 'cat') { const f = get(rest[0]); if (f) { lines.push(...f); ui.say(`cat shows what is inside a file. Read ${rest[0]} slowly.`); } }
    else if (name === 'grep') { const f = rest.length > 1 ? get(rest.at(-1)) : (lines.push('Use it like this: grep word file'), null); if (f) { const word = rest.slice(0, -1).join(' ').replace(/^["']|["']$/g, '').toLowerCase(), hit = f.filter(l => l.toLowerCase().includes(word)); lines.push(...(hit.length ? hit : ['(no lines match)'])); ui.say('grep keeps only the lines with your word in them. It is a magnifying glass for long files.'); } }
    else if (name === 'clear') lines = [];
    else if (name === 'help') lines.push('ls             list the files', 'cat FILE       show a file', 'grep WORD FILE show only matching lines', 'clear          empty this screen');
    else if (name) lines.push(`I do not know “${name}”. Type help to see what I can do.`);
    show();
  };
  const answer = i => {
    const unread = c.need.filter(f => !read.has(f));
    if (unread.length) return ui.say(`You have not opened ${unread[0]} yet. Look before you decide.`);
    if (c.answers[i][1]) return ui.say(c.answers[i][1]);
    if (!c.sure) return ui.win(c.win);
    sure = true; ui.say('That fits the evidence. Now, how sure are you?');
    ui.el.querySelector('#tm-sure').innerHTML = '<label for="tm-range">How sure are you? <b id="tm-pc">50%</b></label><input id="tm-range" type="range" min="0" max="100" step="5" value="50"><div class="ctl"><button type="button" class="go" data-k="commit">Send my answer</button></div>';
  };
  const commit = () => {
    const v = +ui.el.querySelector('#tm-range').value;
    if (v > 95) return ui.say('Could the clock be wrong, or the flight changed? Leave some room for doubt.');
    if (v < 65) return ui.say('Three clues agree: the flight, the new device and the failed try as Lea. You can be surer than that.');
    ui.win(`“Somebody else probably used Omar’s account. I am about ${v}% sure.” That is an honest report, and it protects Omar.`);
  };
  ui.el.querySelector('#tm-form').onsubmit = e => { e.preventDefault(); exec(input.value); input.value = ''; };
  ui.el.oninput = e => { if (e.target.id === 'tm-range') ui.el.querySelector('#tm-pc').textContent = e.target.value + '%'; };
  taps(ui.el, k => { if (busy) return; if (k === 'commit') return commit(); const [a, ...b] = k.split(':'); if (a === 'run') exec(b.join(':')); else answer(+b[0]); });
  show();
  return async () => { busy = true; for (const x of c.demo) { exec(x); await nap(1400); if (!ui.live()) return; } busy = false; answer(c.answers.findIndex(a => a[0] === c.right)); if (c.sure) { await nap(1000); if (!ui.live()) return; ui.el.querySelector('#tm-range').value = 85; ui.el.querySelector('#tm-pc').textContent = '85%'; commit(); } };
};

// "stuck" holds two nudges: first a question that points at what to notice, then plain directions. A third tap on "I'm stuck" plays the simulation for the learner.
const TOYS = [
  { band: 1, cat: 'identity', title: 'Beat the guessing robot', word: 'password', codes: ['1K2', '3S1', '3A2'], run: guessRobot,
    say: 'This robot guesses numbers very fast. Can we make it give up?', goal: 'Make a lock that the robot cannot open.',
    stuck: ['What happens to the robot if the lock is longer? Try it.', 'Use four numbers. Tap the first one until it is bigger than 0.'], aha: 'A longer secret takes much longer to guess.' },
  { band: 1, cat: 'data', title: 'The bear that remembers', word: 'private', codes: ['2K2', '2S1', '1K1'], run: listeningBear,
    say: 'My talking bear is fun! But where do my words go after I say them?', goal: 'Say three things that are fine for anyone to know.',
    stuck: ['You said something. Where did your words go? Look up.', 'Dinosaurs, cows and colours are fine. Homes, passwords and friends are not.'], aha: 'Some toys save what you say. Keep the important things for people you trust.' },
  { band: 1, cat: 'scams', title: 'Pop the tricks', word: 'scam', codes: ['2S2', '2K1', '2A1'], run: popTricks,
    say: 'This message feels exciting and scary at the same time. Let’s pop its balloons.', goal: 'Pop every balloon to see what the message really wants.',
    stuck: ['What is hiding behind the balloons? Tap one.', 'Pop all three. Then read the only line that is left.'], aha: 'Hurry, prizes and secrets hide what a message really asks for.' },
  { band: 1, cat: 'systems', title: 'Stop the virus', word: 'update', codes: ['3K2', '3A2'], run: bugSpread(1),
    say: 'A computer virus jumps from one computer to the next. The hospital needs our help!', goal: 'Use two shields to keep the virus away from the hospital.',
    stuck: ['The virus moves up, down, left and right. Where could it step next?', 'Put a shield on each of the two computers that touch the hospital.'], aha: 'Mending one computer helps to protect its neighbours too.' },
  { band: 1, cat: 'judgement', title: 'The noisy pop-up', word: 'popup', codes: ['1S1', '1A1', '2A1'], run: popupStorm,
    say: 'Aah! A box is flashing at me. My tummy feels funny. What do I do?', goal: 'Make the screen calm again.',
    stuck: ['Do not touch the flashing box. Use the buttons below.', 'Stop first. Then leave it. Then tell.'], aha: 'You can always stop first. Nothing bad happens because you waited.' },

  { band: 2, cat: 'identity', title: 'One key, five doors', word: 'twostep', codes: ['4K2', '5K1', '5S1', '6A1'], run: manyDoors,
    say: 'I used to use one password for everything. Then I saw what a thief could do with it.', goal: 'Stop one stolen key from opening your other doors.',
    stuck: ['If a thief steals one key, how many doors will it open? Tap a door to change its key.', 'Give all five doors different keys. For the second test, switch on the second lock.'], aha: 'Different passwords keep one theft small. A second step protects the account that matters most.' },
  { band: 2, cat: 'data', title: 'The leaky box', word: 'breach', codes: ['5K2', '6K1', '6K2', '4K1'], run: leakyBox,
    say: 'A caller knew my name and my doctor. So the caller must be real, right? Hmm.', goal: 'Choose what to lock away, so a leak gives a scammer almost nothing to say.',
    stuck: ['Which facts make the caller sound real? Let the box leak once and watch the call.', 'The sticker is harmless. Lock away three of the other four.'], aha: 'Scammers use leaked facts to sound real. A caller who knows true things can still be lying.' },
  { band: 2, cat: 'scams', title: 'Think like a trickster', word: 'phishing', codes: ['4K1', '4S1', '4A1'], run: trickster,
    say: 'To spot a magic trick, it helps to know how it’s done. Let’s look behind the curtain.', goal: 'Find out which tricks fool everyone. Then find the habit that beats them all.',
    stuck: ['Which tricks would make a message feel urgent, familiar and true?', 'Use the first three tricks. Then choose the habit that never touches the link.'], aha: 'Good fakes look perfect. So don’t judge the message. Go to the official place yourself.' },
  { band: 2, cat: 'systems', title: 'Shields and spare copies', word: 'backup', codes: ['6S1', '6K2', '5A2'], run: bugSpread(2),
    say: 'We don’t have enough shields for everyone. What else could save the school’s files?', goal: 'Keep the hospital safe, and make sure the school can get its files back.',
    stuck: ['How could trouble reach the hospital? Count the computers beside it.', 'Shield the hospital’s two neighbours. Tap the school to give it the backup.'], aha: 'We can’t stop every problem, so we also plan how to recover.' },
  { band: 2, cat: 'judgement', title: 'How a rumour grows', word: 'source', codes: ['4S2', '4A1'], run: rumour,
    say: 'By lunchtime, everyone said hackers had closed our school. Where did that come from?', goal: 'Find the three friends who changed the story.',
    stuck: ['Which small words went missing along the way? What did they tell you?', 'Compare each message with the one just above it, starting from Cam.'], aha: 'Go back to where a story started before you pass it on.' },

  { band: 3, cat: 'identity', title: 'The fake login page', word: 'passkey', codes: ['7K2'], run: fakeLogin,
    say: 'I thought a code on my phone would stop any fake page. I tested it, and I was wrong.', goal: 'Test three ways to log in on a fake page. Find the one that gives the thief nothing.',
    stuck: ['What reaches the thief when you log in? Choose a way, press “Log in” and watch the right side.', 'Test all three. Watch what the passkey does with the address.'], aha: 'Anything you can type, you can be tricked into typing. A code is still far better than a password alone.' },
  { band: 3, cat: 'data', title: 'Postcard or envelope', word: 'encryption', codes: ['8K1', '8S2'], run: envelope,
    say: 'I pressed “Buy” on café wifi. Who else could read what I sent?', goal: 'Send the order both ways, and see who can read it at each stop.',
    stuck: ['Who can read a postcard on its way? Send one, then try the envelope. What changed?', 'The last question is about who the message was written to.'], aha: 'Encryption protects a message on its way. It does not make the receiver honest.' },
  { band: 3, cat: 'scams', title: 'Link X-ray', word: 'domain', codes: ['7S1', '7K1'], run: linkXray,
    say: 'I can check a link in three seconds now. The secret is to read it backwards.', goal: 'Tap the part of each link that names the real owner.',
    stuck: ['Where does the site’s name end? Find the first single slash, then read from right to left.', 'Skip the ending, such as .example or .gov.sg. The owner’s name is just before it.'], aha: 'The name just before the ending is the owner. Some endings have two parts, such as .com.sg. Everything in front can be made up.' },
  { band: 3, cat: 'systems', title: 'Wall, gate and shields', word: 'firewall', codes: ['9K2', '8K1', '8K2'], run: bugSpread(3),
    say: 'If we have a wall, why do we need anything else? Because every wall has a gate.', goal: 'Protect the hospital and the school with one wall and three shields.',
    stuck: ['Normal work must still get through the wall. So where could an attacker get through too?', 'Put up Wall 3, and shield the computer just behind its gate. Then shield the school’s two neighbours.'], aha: 'No single defence is enough, so defenders use layers that cover each other’s gaps.' },
  { band: 3, cat: 'judgement', title: 'Night at the library', word: 'log', codes: ['9S2', '9A1'], run: terminal(3),
    say: 'I was scared of the black screen with white letters. It turns out you only need three words.', goal: 'Use a pretend command line to find who opened the library door at night.',
    stuck: ['What files do you have? Tap “ls” to find out. Which would you read first?', 'Tap “grep 23: door.log”. It shows only what happened after 11 at night.'], aha: 'You just used ls, cat and grep. Real investigators use the same three commands.' },

  { band: 4, cat: 'identity', title: 'The copied ticket', word: 'session', codes: ['11K2'], run: copiedTicket,
    say: 'Mei used a passkey, and the thief still got in. The login wasn’t the weak point.', goal: 'Stop all three attempts with only two guards.',
    stuck: ['Where does each attempt come from? Which one would a check for new devices miss?', 'One guard must notice a new device. The other must cover the big download.'], aha: 'Protecting the login is not enough. You also protect what the site hands out after it.' },
  { band: 4, cat: 'data', title: 'Fingerprint machine', word: 'hash', codes: ['10K2'], run: fingerprint,
    say: 'Two notices look the same to me. How would I prove that nobody changed one digit?', goal: 'Change one character and watch the fingerprint. Then make the two match again.',
    stuck: ['How much of the pattern will one digit change? Guess, then tap “Change 3 to 8”.', 'Now tap “Put the original back”.'], aha: 'You cannot make a small change with a small effect. That is why a hash can show that a file was altered.' },
  { band: 4, cat: 'scams', title: 'Follow the money', word: 'anomaly', codes: ['10S2', '11A1'], run: moneyTrail,
    say: 'Too early, and I accuse someone on a hunch. Too late, and the money is gone.', goal: 'Move time forward, and pause the right account at the right moment.',
    stuck: ['What would stolen money look like as it moves? Think about size, sender and timing.', 'Stop between 02:14 and 02:20, and pause M-77.'], aha: 'A pattern justifies a pause and a check. It is not proof that somebody is guilty.' },
  { band: 4, cat: 'systems', title: 'One hundred attacks', word: 'risk', codes: ['10K1', '11S2', '11A2'], run: hundredAttacks,
    say: 'People ask me if we are safe. I’ve learned to ask back: safe enough against what?', goal: 'Spend 8 points so that no more than 3 attacks in 100 do lasting harm.',
    stuck: ['How do these attackers get in? Does one control stop both ways?', 'Cover both ways in, and keep enough points to recover.'], aha: 'You reduced both how often it happens and how much it hurts. The numbers here are invented, but the reasoning is real.' },
  { band: 4, cat: 'judgement', title: 'Was it Omar?', word: 'attribution', codes: ['11A1', '10A2', '12S1'], run: terminal(4),
    say: 'The log says it was Omar. Everyone in the room looks at Omar. I want to look at the log again.', goal: 'Investigate with a pretend command line, then say what you know and how sure you are.',
    stuck: ['The log names an account. Where was it used from? Search for the address 203.0.113.5.', 'Open travel.txt, and compare Omar’s flight with the time of the copy.'], aha: 'Evidence often names an account, not a person. Say what you know, and how sure you are.' }
].map(t => ({ ...t, id: `t${t.band}-${t.cat}` }));
