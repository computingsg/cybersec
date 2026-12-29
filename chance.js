// Chance lab: three simulations about probability and randomness, played from a news story and not from the Play lab map.
// Like the Play lab, they are warm-ups. They never tick an outcome. Every company, login and number in them is invented.
// None of them uses a bet, a prize or a lottery, although the first story they belong to is about a lottery company.
//   story  the id in stories.js whose lesson offers the simulation
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// A fair whole number from 0 to n - 1, from the device's own random source.
const fair = n => { const a = new Uint32Array(1), top = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(a); while (a[0] >= top); return a[0] % n; };

// Grades 4-6: some blind guesses are right by luck, and a leaked list needs no luck.
function luckyGuess(ui) {
  const N = 120, bets = [1, 10, 60];
  let month = 4, born = [], hits = [], how = '', bet = 0, ran = { guess: false, leak: false }, busy = false;
  const asking = () => ran.guess && ran.leak && !busy;
  const draw = () => paint(ui.el, `<div class="stage"><p class="sms">“This is your bank. You were born in <mark>${how === 'leak' ? 'your real month' : MONTHS[month]}</mark>, so you know it’s really us.”</p>
    <div class="heads" role="img" aria-label="${how ? `${hits.length} of ${born.length} people got their real birth month` : '120 people, waiting for the message'}">${Array.from({ length: N }, (_, i) => `<i class="${hits.includes(i) ? 'hit' : i < born.length ? 'miss' : ''}"></i>`).join('')}</div>
    <p class="keyline"><span class="hit">${hits.length} got the right month</span><span class="miss">${born.length - hits.length} got a wrong month</span></p></div>
    ${!bet ? `<div class="ctl"><p class="whole">The scammer sends one guess to 120 people. How many will it be right for?</p>${bets.map(b => opt('b' + b, b === 1 ? 'About 1' : `About ${b}`)).join('')}</div>` :
    asking() ? `<div class="ctl"><p class="whole">A message gets your birth month right. What does that prove?</p>${opt('bank', 'It is really my bank')}${opt('fact', 'Only that the sender guessed it or found it')}</div>` :
    `<div class="ctl">${ran.guess ? '' : opt('month', `Guess another month (now ${MONTHS[month]})`)}<button type="button" class="go" data-k="${ran.guess ? 'leak' : 'guess'}">${ran.guess ? 'Now use a leaked list' : 'Send the guess to 120 people'}</button></div>`}`);
  const run = async kind => {
    if (busy) return; busy = true; how = kind; born = []; hits = [];
    for (let i = 0; i < N; i++) { born.push(fair(12)); if (kind === 'leak' || born[i] === month) hits.push(i); if (i % 12 === 11) { draw(); await nap(110); if (!ui.live()) return; } }
    ran[kind] = true; busy = false; draw();
    if (kind === 'guess') return ui.say(`Right for ${hits.length} people, by luck alone. You said about ${bet}. There are 12 months, so we expect about 120 ÷ 12 = 10. Luck moves it up or down a little.`);
    ui.say('With a leaked list, the message is right for all 120. No luck needed.');
  };
  const act = k => {
    if (k[0] === 'b' && +k.slice(1)) { bet = +k.slice(1); draw(); return ui.say(`You said about ${bet}. Let’s find out.`); }
    if (k === 'month') { month = (month + 1) % 12; return draw(); }
    if (k === 'guess' || k === 'leak') return run(k);
    if (k === 'bank') return ui.say('Look back. Did the scammer need to be a bank to get it right?');
    ui.win('A true fact can come from luck or from a leak. It does not show who is writing.');
  };
  draw();
  taps(ui.el, k => { if (!busy) return act(k); });
  return async () => { if (busy) return; if (!bet) { bet = 10; draw(); await nap(500); } for (const k of ['guess', 'leak']) if (!ran[k]) { await run(k); await nap(900); if (!ui.live()) return; } act('fact'); };
}

// Grades 7-9: a small program looks for patterns in the learner's "random" taps, then in the device's own.
// It fixes its guess before each tap, from what followed the same last three, two or one colours earlier on.
function foresee(past) {
  for (let len = Math.min(3, past.length - 1); len > 0; len--) {
    const tail = past.slice(-len).join(''); let score = 0;
    for (let i = len; i < past.length; i++) if (past.slice(i - len, i).join('') === tail) score += past[i] ? 1 : -1;
    if (score) return score > 0 ? 1 : 0;
  }
  return fair(2);
}
const longest = xs => { let best = 0, n = 0; xs.forEach((x, i) => { n = i && x === xs[i - 1] ? n + 1 : 1; best = Math.max(best, n); }); return best; };
function outRandom(ui) {
  const N = 40, BIG = 2000;
  let seq = [], hit = [], next = fair(2), mine = null, device = null, busy = false;
  const right = () => hit.filter(Boolean).length;
  const bar = (name, got, of) => `<div class="odds"><b>${name}</b><span class="track"><i style="width:${got / of * 100}%"></i></span><span>${Math.round(got / of * 100)}% guessed</span></div>`;
  const draw = () => paint(ui.el, `<div class="stage"><div class="beads" role="img" aria-label="${seq.length} of ${N} colours picked. The machine guessed ${right()} of them.">${Array.from({ length: N }, (_, i) => `<i class="${i < seq.length ? (seq[i] ? 'red' : 'blue') + (hit[i] ? ' got' : '') : ''}"></i>`).join('')}</div>
    <p class="keyline"><span>${seq.length} of ${N} picked</span><span>✓ The machine guessed it: ${right()}</span></p>
    ${mine === null ? '' : bar('You', mine, N)}${device === null ? '' : bar('Device', device, BIG)}${mine === null ? '' : '<p class="half">Pure luck guesses about 50%.</p>'}</div>
    <div class="ctl">${mine === null ? `${opt('0', 'Blue')}${opt('1', 'Red')}` : device === null ? `<button type="button" class="go" data-k="device">Let the device pick ${BIG.toLocaleString('en')} times</button>` :
    `<p class="whole">A thief has your birthday from a leaked list. Which PIN is hardest to guess?</p>${opt('bday', 'Your birthday')}${opt('1234', '1234')}${opt('rand', 'Four digits picked by the device')}`}</div>`);
  const tap = x => {
    hit.push(next === x); seq.push(x); next = foresee(seq);
    if (seq.length < N) { draw(); return ui.say(seq.length === 1 ? 'The machine chooses its guess before each tap. Keep going, and try to have no pattern.' : ''); }
    mine = right(); draw();
    ui.say(`It guessed ${mine} of your 40. ${mine > 23 ? 'That is more than luck usually gives, so it may have found a habit.' : mine > 16 ? 'That is close to luck, so you hid your habits well. But 40 taps is a small test.' : 'You fooled it this time! But 40 taps is a small test.'} Your longest run of one colour was ${longest(seq)}.`);
  };
  const run = async () => {
    busy = true; ui.say('The device is picking, and the machine is guessing.');
    const s = [], recent = []; let got = 0, g = fair(2);
    for (let i = 0; i < BIG; i++) { const x = fair(2); if (g === x) got++; s.push(x); recent.push(x); if (recent.length > 200) recent.shift(); g = foresee(recent); if (i % 200 === 199) { await nap(80); if (!ui.live()) return; } }
    device = got; busy = false; draw();
    ui.say(`It guessed ${(got / BIG * 100).toFixed(1)}% of the device’s picks, about the same as luck. The device once picked one colour ${longest(s)} times in a row. Real randomness has long runs, and people avoid them. That is a pattern too!`);
  };
  const act = k => {
    if (k === '0' || k === '1') return tap(+k);
    if (k === 'device') return run();
    if (k === 'bday') return ui.say('It feels personal, but the thief is reading it from a list. How many tries would that take?');
    if (k === '1234') return ui.say('Many people choose it, so it is among the first that a thief tries.');
    ui.win('There are 10,000 four-digit PINs. If the device picks one fairly, three tries succeed only 3 times in 10,000.');
  };
  draw();
  taps(ui.el, k => { if (!busy) return act(k); });
  return async () => {
    if (busy) return;
    while (seq.length < N) { tap(seq.length % 5 === 4 ? seq.at(-1) : seq.length ? 1 - seq.at(-1) : 0); await nap(45); if (!ui.live()) return; }
    await nap(900); if (device === null) await run(); await nap(900); if (ui.live()) act('rand');
  };
}

// Grades 10-12: a good alarm for a rare event is mostly wrong. A second, independent check changes that.
function wolfAlarm(ui) {
  const thieves = 20, honest = 9980, level = { high: ['Jumpy', .95, .05], mid: ['Balanced', .8, .01], low: ['Relaxed', .5, .001] };
  let at = 'high', second = false, ran = false, bet = '';
  const now = () => { const [, c, f] = level[at]; let bad = Math.round(thieves * c), good = Math.round(honest * f); if (second) good = Math.round(good * .02); return { bad, good, all: bad + good, share: bad / (bad + good) * 100 }; };
  const pct = x => x < 10 ? x.toFixed(1) : Math.round(x);
  const draw = () => {
    const r = now();
    paint(ui.el, `<div class="stage"><p class="mini">Harbour Shop had a leak, so thieves are trying customers’ accounts. Today there are 10,000 logins: 20 by thieves and 9,980 by real customers.</p>
    ${ran ? `<div class="heads tiny" role="img" aria-label="${r.all} logins blocked: ${r.bad} thieves and ${r.good} real customers">${'<i class="thief"></i>'.repeat(r.bad)}${'<i class="cust"></i>'.repeat(r.good)}</div>
    <p class="keyline"><span class="thief">${r.bad} of 20 thieves blocked</span><span class="cust">${r.good} real customers blocked</span></p><p class="mini"><b>${pct(r.share)}% of blocked logins are thieves.</b></p>` : '<p class="mini"><b>The alarm rings for 95% of thieves, and for only 5% of real customers.</b></p>'}</div>
    ${!bet ? `<div class="ctl"><p class="whole">The alarm rings for one login. How likely is it to be a thief?</p>${opt('g95', 'About 95%')}${opt('g50', 'About 50%')}${opt('g4', 'About 4%')}</div>` :
    `<div class="ctl">${Object.keys(level).map(k => opt(k, `${level[k][0]}: rings for ${level[k][1] * 100}% of thieves, ${+(level[k][2] * 100).toFixed(1)}% of customers`, at === k)).join('')}${opt('second', 'Ask for a second proof when it rings', second)}<button type="button" class="go" data-k="run">Run the day</button></div>
    <p class="mini">Invented for this model: the second proof stops every thief, and 2 in 100 real customers fail it.</p>`}`);
  };
  const run = () => {
    ran = true; draw(); const r = now();
    if (r.bad < 18) return ui.say(`${thieves - r.bad} thieves got in. A quieter alarm also misses more. Aim for at least 18 blocked.`);
    if (r.good > 15) return ui.say(`You blocked ${r.bad} thieves, and ${r.good} real customers as well. Aim for 15 customers or fewer. What could you ask after the alarm rings?`);
    ui.win(`${r.bad} thieves blocked, and only ${r.good} customers. Now ${pct(r.share)}% of blocked logins are thieves.`);
  };
  const act = k => {
    if (k[0] === 'g') {
      bet = k; ran = true; draw();
      return ui.say(`${k === 'g4' ? 'Yes, about 4%.' : 'It is only about 4%.'} The alarm rings for 19 thieves. It also rings for 5% of 9,980 customers, which is 499 people. So 19 of 518 alarms are thieves. Can you do better?`);
    }
    if (k === 'run') return run();
    if (k === 'second') second = !second; else at = k;
    ran = false; draw();
  };
  draw();
  taps(ui.el, act);
  return async () => { if (!bet) { act('g4'); await nap(1200); if (!ui.live()) return; } at = 'high'; second = true; ran = false; draw(); await nap(900); if (ui.live()) run(); };
}

const CHANCE = [
  { band: 2, cat: 'scams', story: 'pools', title: 'Lucky guess or leaked list?', word: 'probability', codes: ['5K2', '4A1', '4K1'], run: luckyGuess,
    say: 'A message knew the month I was born. Spooky! Or was it just lucky?', goal: 'Find out how a stranger can get a fact about you right.',
    stuck: ['How many months are there? If 12 people get the same guess, how many would you expect it to fit?', 'Send the guess. Then use the leaked list. Then think about what a true fact proves.'], aha: 'Send enough guesses, and some will be right by luck. After a leak, a scammer needs no luck at all.' },
  { band: 3, cat: 'identity', story: 'pools', title: 'Can you be random?', word: 'random', codes: ['7K2', '7A1'], run: outRandom,
    say: 'I thought I was good at being random. Then a tiny program started guessing my next move.', goal: 'Tap 40 colours with no pattern. Then compare yourself with the device.',
    stuck: ['Do you switch colours more often than a fair coin would? The machine is looking for that.', 'Finish your 40 taps, let the device pick, then compare the two bars.'], aha: 'People leave patterns, even when they try not to. So let a device pick your passwords, and never use a birthday as a PIN.' },
  { band: 4, cat: 'judgement', story: 'pools', title: 'The alarm that cries wolf', word: 'baserate', codes: ['10K1', '10S2', '11A1', '11A2'], run: wolfAlarm,
    say: 'The alarm is 95% accurate, they told me. So why was almost every alarm wrong?', goal: 'Block at least 18 of the 20 thieves, and no more than 15 real customers.',
    stuck: ['5% sounds small. 5% of how many people?', 'Keep the jumpy alarm, and ask for a second proof when it rings.'], aha: 'When something is rare, even a good alarm is mostly wrong. Before you trust an alarm, ask how common the thing is.' }
].map(t => ({ ...t, id: `n${t.band}-chance` }));
