// Teaching notes for each activity. build.js adds the title, picture, outcomes, options and answers from the site's own files.
//   why     the purpose, in plain words
//   sim     how to reach the goal of the Play lab simulation
//   think   the reasoning that leads to the answer of the CTF challenge or practice
//   other   another way to solve it or teach it
//   errors  [what you may see or hear, what to do or ask]
//   more    where to go next
// "flag" is the typed answer. build.js checks it against the hash in challenges.js and stops if it is wrong.
const STOPS = {
  '1-identity': {
    why: 'A login is a computer’s way of asking “Is it really you?” Children learn that a secret works like a key, and that longer secrets are harder to guess.',
    sim: 'Tap “Longer” until the lock has four numbers, then tap the first number so it is not 0. The robot counts up from 0 and stops after 1,000 guesses. So 0999 falls, and 1000 or more holds.',
    think: ['Pick up one item, such as the fingerprint.', 'Ask, “Is it part of my body?” If yes, it goes in “I am it”.', 'If not, ask, “Can I hold it and lose it?” If yes, “I have it”.', 'If it lives only in my head, “I know it”.'],
    other: 'Without screens: put real objects in a bag (a key, a card, a photo of a face, a note that says “secret word”). Children take one out and stand in one of three corners.',
    errors: [['“The phone is something I know.”', 'Ask, “If you leave it at home, do you still have it?”'], ['Children shout out their real password.', 'Stop kindly. Say, “Keep that one in your head. Let’s make up a pretend one.” Tell the family, so it can be changed.'], ['A child keeps choosing 0007.', 'Good discovery. Ask, “Where does the robot start counting?”']],
    more: 'Ask children to find three locks at home and say what opens each one.'
  },
  '1-data': {
    why: 'Some toys and apps save what a child says. Children learn to notice this, and to sort information into fine to say, ask first, and private.',
    sim: 'Say the dinosaur, cow and colour lines. If a private line goes up, tap “Start again” and talk about why that is harder in real life.',
    think: ['Imagine a stranger hears it.', 'Ask, “Could they find me or open something of mine?” If yes, keep it private.', 'Ask, “Is it about someone else?” If yes, ask them first.', 'If neither, it is fine to say.'],
    other: 'Play “Tell the bear”: one child is the bear and repeats everything loudly to the class. Children choose what they are happy to hear repeated.',
    errors: [['“My friend’s photo is private, so never share.”', 'It is close. Ask, “Who gets to choose? What could you ask them?”'], ['A child becomes afraid of a toy at home.', 'Say that many toys are fine. The helpful step is to ask a grown-up to check it together.'], ['Children treat a favourite colour as a big secret.', 'Praise the care, then ask what a stranger could do with a colour.']],
    more: 'Draw a toy with two speech bubbles: one thing to say, and one thing to keep.'
  },
  '1-scams': {
    why: 'Tricks work by making us feel hurried, lucky or secretive. Children learn to spot the feeling before the detail.',
    sim: 'Pop all three balloons. Only “Tell me your password” is left. Then choose “Leave it and tell a grown-up”.',
    think: ['Read one line at a time.', 'Ask, “Does it rush me? Promise a surprise? Want a password? Want a secret kept?”', 'Tap it if any answer is yes.', 'Leave lines that only say hello or describe the game.'],
    other: 'Read the message aloud in a pushy voice. Children raise a hand when their tummy says “hmm”. Then name the word that caused it.',
    errors: [['Every line gets tapped.', 'Point to “Hello, player!” and ask, “What does this line want from you?”'], ['“I would win the prize, though.”', 'Ask, “Did you enter a competition? Who gives prizes and asks for passwords?”'], ['“Surprises are bad secrets.”', 'Separate the two. A surprise party ends with everyone knowing. A bad secret must never be told.']],
    more: 'Practise one kind sentence to say to a friend who was tricked.'
  },
  '1-systems': {
    why: 'Computers are connected, so one weak computer can affect others. Children also learn that many people work to put things right.',
    sim: 'The hospital is in the corner and has two neighbours, one above it and one to its left. Put a shield on each. The virus cannot move diagonally.',
    think: ['Say what each helper does all day.', 'Police look for people who broke the law.', 'Cyber experts find out how computers were attacked.', 'Bank staff look after the bank’s website and its customers.'],
    other: 'Act it out: children stand in a grid and pass a soft ball only to neighbours. Two children with “shields” (folded arms) do not pass it on.',
    errors: [['Shields go next to the virus.', 'Let it run. Then ask, “How many ways out does the virus have? How many ways in does the hospital have?”'], ['“Police fix the computers.”', 'Say that they help, then ask who knows most about how computers work inside.'], ['“Update” sounds like “late”.', 'Show an update notice on your own device, and say, “This mends a weak spot.”']],
    more: 'Thank a helper: draw a card for the person who looks after the school’s computers.'
  },
  '1-judgement': {
    why: 'A calm first step matters more than a clever one. This is the most important safety habit for this age.',
    sim: 'Tap “Stop, hands off”, then “Leave it”, then “Tell a grown-up”. Tapping the box makes more boxes appear, which is the point.',
    think: ['Stop: hands off, one slow breath.', 'Leave it: do not tap or reply.', 'Tell: find a trusted grown-up.'],
    other: 'Make it physical: hands up, one step back, point to a grown-up. Repeat it often, for a few seconds, in different lessons.',
    errors: [['“Tell” comes first.', 'Telling is right. Explain that hands stop first, so nothing else gets tapped on the way.'], ['“I would close it myself.”', 'Say, “Closing it can be fine. We still tell, because someone can check it.”'], ['A child says that this has happened at home.', 'Stop the activity for that child. Thank them, listen, and follow your school’s steps.']],
    more: 'Each child names two grown-ups they could tell, one at home and one at school. This activity keeps a direct hint on purpose, because it is a rule to act on and not a puzzle.'
  },
  '2-identity': {
    why: 'Reusing a password turns one theft into many. Email matters most, because it can reset the other accounts.',
    sim: 'Tap the doors until all five keys have different colours, and run the first test. For the second test, switch on the second lock for email.',
    think: ['Write the stolen password at the top: sunny-tiger-42.', 'Compare each account with it, one character at a time.', 'Email and Video match exactly. Music ends in 24, not 42.', 'Only exact matches open.'],
    other: 'Give each group five paper envelopes and coloured paper keys. “Steal” one key and see which envelopes open.',
    errors: [['Music is chosen.', 'Ask them to read both endings aloud.'], ['“So my music password is safe.”', 'It survived this exact test. But a thief may try small changes, so a completely different password is better.'], ['“I can’t remember five passwords.”', 'Agree. This is why password managers and long passphrases exist. Show the idea of one, not your own.']],
    more: 'With an adult at home, check that email and game passwords are different. Nobody brings the passwords to class.'
  },
  '2-data': {
    why: 'A leak is not the end of a story. The details can be used later to make a scam sound real.',
    sim: 'Keep the phone number, since the clinic needs it. Lock away any three of the four personal facts. The sticker is a decoy, because nobody can use it.',
    think: ['Make two lists from the text: leaked, and stored elsewhere.', 'Leaked: names, phone numbers, ID numbers, ages.', 'Stored elsewhere: test results, card numbers.', 'Match each detail to a list.'],
    other: 'Students write the scam call using only the leaked facts, then swap and underline each true fact. Finish by writing how to end the call politely.',
    errors: [['“Age isn’t personal, so it wasn’t leaked.”', 'Send them back to the text. The question asks what was in the leak, not what is sensitive.'], ['“If they know my ID number, they must be real.”', 'Ask, “Who else has that number after a leak?”'], ['The sticker is locked away.', 'Ask what a scammer could say with it.']],
    more: 'Agree on a family rule: hang up, then call back on a number you already have.'
  },
  '2-scams': {
    why: 'Good fakes look perfect. The safe habit is to go to the official place yourself, not to judge how a message looks.',
    sim: 'Turn on the first three tricks to reach ten of ten. “Lots of spelling mistakes” makes the scam weaker. Then choose “Ignore the link and open the official app yourself”.',
    think: ['Write the real address: harbourbank.example.', 'Compare both addresses in the message with it. Neither matches.', 'Find pressure: “within 30 minutes”.', 'Find a request for a secret: password and one-time code.', 'Leave the lines that only state facts.'],
    other: 'Put the lines on strips of paper. Pairs sort them into “asks me to do something” and “tells me something”. The four clues are all in the first pile, except the sender’s address.',
    errors: [['“We closed online banking” is chosen.', 'It is true news. Ask, “Why would a scammer include something true?”'], ['“It says harbour, so it’s the bank.”', 'Ask who can type the word “harbour”.'], ['Students want to write their own scam.', 'Keep to the fixed choices in the simulation. Ask them to write a warning instead.']],
    more: 'Find the official phone number for one real service, using a card, a bill or the official app.'
  },
  '2-systems': {
    why: 'We cannot stop every problem, so we also plan how to recover. The cipher shows how a message can be hidden and found again.',
    sim: 'Shield the two neighbours of the hospital: the computer above it and the one to its left. Tap the school to give it the backup. The school falls ill, then comes back.',
    think: ['Look at the first word. Three letters at the start of a sentence is often THE.', 'W to T is three steps back.', 'Move the slider to 3. The message reads THE FLAG IS BACKUP.', 'Type the last word.'],
    flag: 'backup',
    other: 'Try every shift in order and stop at the first real word. There are only 25, which shows why this cipher is weak. Or make a paper cipher wheel from two circles and a pin.',
    errors: [['The student types THE FLAG IS BACKUP.', 'They have solved it. Ask which single word is the flag.'], ['Letters are moved forward.', 'Ask, “Did the technician hide the message by going forward? How do you undo that?”'], ['“Ciphers keep my files safe.”', 'This one does not. Real encryption uses far more keys.']],
    more: 'Back up one school file, delete the original, then restore it. A backup that nobody has tested is a guess.'
  },
  '2-judgement': {
    why: 'Early news is incomplete. Students learn to separate what is confirmed, what is unknown and what is a guess.',
    sim: 'Tap “Pass it on” until Eli speaks, then tap Cam, Dee and Eli. Ben is fine, because he kept “might” and said who told him.',
    think: ['Look at the shape of the sentence.', 'A number or date from the bank is confirmed.', 'A “how” or “whether” is a question without a published answer.', 'A quotation that blames someone without evidence is a guess.'],
    other: 'Play a whispering game with a sentence that contains “might” and a source. Compare the first and last versions on the board.',
    errors: [['“How the accounts were accessed” is marked as a guess.', 'Ask, “Is this a claim or a question?”'], ['“It’s probably true, so it’s confirmed.”', 'Ask them to point to the words that confirm it.'], ['The news has changed since the page was written.', 'Good. Compare the date on the page with today’s report, and discuss what changed.']],
    more: 'Turn a class rumour into two lists: what we know, and what we would need to ask.'
  },
  '3-identity': {
    why: 'Students often think that a phone code stops every attack. A fake page can pass a code on within seconds. A passkey checks the address by itself.',
    sim: 'Run all three logins. The first two reach the real bank. The passkey stops at the student’s own device, because the address does not match.',
    think: ['Ask one question of every method: “Does a person type something?”', 'If yes, the fake page receives it and passes it on.', 'If the device checks the address, the fake page gets nothing useful.', 'So passwords and both kinds of code can be stolen. A passkey and a security key cannot.'],
    other: 'Three students act as user, fake page and real site. The user hands over a note with a code. Then try a “passkey”: the user must read the site’s name badge first, and refuses if it is wrong.',
    errors: [['“App codes are safer because they change.”', 'Ask how long a computer needs to copy six digits.'], ['“So codes are useless.”', 'No. They still stop someone who only has the password. Any second step is better than none.'], ['“A long password is safe here.”', 'Length stops guessing. Ask, “Is anyone guessing?”']],
    more: 'Check which of the school’s services offer passkeys, and discuss who might find them hard to use.'
  },
  '3-data': {
    why: 'Encryption protects data on its way. Data that was never shared needs no protection at all.',
    sim: 'Send the order as a postcard, then as a sealed envelope. For the last question, tap the shop. It must read the order, so encryption does not make the shop honest.',
    think: ['Read one row at a time.', 'Cross out everything under Receives that also appears under Needs.', 'The survey supplier has something left over: ID number.', 'The backup receives the most, yet it needs every field.'],
    flag: 'ID number',
    other: 'Give students a real sign-up form with the names removed. They mark each field as needed, nice to have, or not needed.',
    errors: [['“Encrypted backup” is the answer.', 'It is the biggest, so it looks wrong. Ask what its Needs column says.'], ['The student types “Survey supplier”.', 'They have the right row. The question asks for the piece of data.'], ['“The padlock means the site is safe.”', 'It means the trip is protected. Ask who is at the other end.']],
    more: 'Draw the journey of one piece of your data through an app, and mark each place where someone could see it.'
  },
  '3-scams': {
    why: 'A link can show one name and open another. Reading the host name from right to left is a skill for life.',
    sim: 'Tap the name just before the ending: northfield, quick-forms, northfie1d (with the number 1) and safe-northfield. The fifth link ends in two parts, .gov.sg, so tap scamshield. In the sixth, .gov.sg is only decoration in front, so tap claim-help.',
    think: ['Ignore the button text. It is only a label.', 'Start after https:// and stop at the next slash.', 'Read back from that slash: the ending is .example, and the one name before it is login-check. The owner is login-check.example.', 'Everything in front was chosen by the owner to look familiar.'],
    flag: 'login-check.example',
    other: 'Write each part of the address on a card. Students hold them up in a line, and the class finds the cards that say who owns the site: the ending, and the one name before it. Repeat with an address that ends in .com.sg or .edu.sg, where the ending takes two cards.',
    errors: [['The student types northfield.example.', 'The name does appear. Ask what comes after it, before the slash.'], ['The student uses the Reply-To address.', 'It is also a warning sign, but the question is about the button.'], ['A student counts “the last two names” in a .com.sg address.', 'Under that count, every .com.sg site has the same owner. Some endings have two parts, so the owner’s name is just before the whole ending. The fifth link in the simulation shows this.']],
    more: 'Practise only on printed or made-up links. Do not ask students to open suspicious ones.'
  },
  '3-systems': {
    why: 'Every defence has a gap, so defenders use several layers. Logs show which layer was tested.',
    sim: 'Put up Wall 3. Its gate is in the third row, so shield the computer just to the right of the gate. Use the other two shields on the school’s two neighbours. Other walls can work too, if you shield just behind the gate.',
    think: ['Group the lines by address, not by name.', '203.0.113.77 tries six accounts in about a minute.', 'Read the last word on each of its lines.', 'Only one says OK: dara.', 'Eli failed twice and then got in, from one address. That fits a typing mistake, and Eli can confirm it.'],
    flag: 'dara',
    other: 'Print the log, cut it into lines, and let groups arrange it on a table by address and then by time. Or paste it into a spreadsheet and sort.',
    errors: [['Eli is accused.', 'Ask what a normal typing mistake would look like in a log.'], ['The student types the address.', 'They found where the attempts came from, not who made them. Ask which account the address got into.'], ['“One wall should be enough.”', 'Let the virus run and watch the gate. Ask why a school cannot close every gate.']],
    more: 'Write the message that the school should send to Dara, without blame.'
  },
  '3-judgement': {
    why: 'Students meet a real investigator’s tool, the command line, in a safe copy. They also learn to claim only what the evidence shows.',
    sim: 'Tap cat door.log, or type grep 23: door.log. The line at 23:14 shows card-19. Then cat cards.txt shows that the card was lost, so we know the card, not the person.',
    think: ['Treat the police account as the only witness.', 'For each statement, look for words that support it.', 'If you cannot underline any, it goes in “Not supported”, even if it might be true.'],
    other: 'Hand out the police account on paper. Students underline support in one colour and write a question mark beside every claim without any.',
    errors: [['“Three people were arrested.”', 'News reports say so, but this account does not.'], ['“The company was hacked, because the headline says so.”', 'Ask what the police account says was infected.'], ['A student freezes at the black screen.', 'Say, “You only need three words: ls, cat, grep.” Start with the buttons, then type one.'], ['“ls” is typed as “is” or “1s”.', 'It is a small L, for “list”. This is a very common slip.']],
    more: 'Find a real headline and its original source. Write down one claim that the source does not make.'
  },
  '4-identity': {
    why: 'After a login, the site gives the browser a ticket, called a session. Whoever holds the ticket is treated as the user, so it needs its own protection.',
    sim: 'Switch on “Refuse a ticket on a new device” and “Ask for the passkey again before a big download”. The 15-minute limit stops only the last attempt.',
    think: ['Write one line for each session key: address and browser.', 's-2b91 and s-c04d each keep the same address and browser.', 's-7f3a starts on Chrome at 192.0.2.55, then appears at 203.0.113.88 as a script and exports everything.', 'There was no new login, so the key was copied.'],
    flag: 's-7f3a',
    other: 'Sort the log by session key in a spreadsheet, then filter for keys with more than one address. Or use theme-park wristbands: what stops a visitor from passing one over the fence?',
    errors: [['s-c04d is chosen, because it shares an address.', 'Ask whether one computer can have two browsers. Then ask whether s-c04d logged in for itself.'], ['“They used a passkey, so it can’t be stolen.”', 'The login was safe. Ask what the site handed out afterwards.'], ['“End every session after one minute.”', 'It would work, and nurses would log in all day. Ask who pays for each control.']],
    more: 'Find “where you’re logged in” in one of your own accounts, and sign out an old device.'
  },
  '4-data': {
    why: 'A hash is a fingerprint for a file. It shows whether anything changed, but it cannot show who changed it.',
    sim: 'Change any character and watch most of the 64 squares change. Then put the original back. Both steps are needed.',
    think: ['Compute all three hashes.', 'Compare the first eight characters of each with the published hash, 7cf703a3.', 'Only Notice B matches. Then check every character of it.', 'Ask where the published hash came from, because the check is only as good as its source.'],
    flag: 'notice b',
    other: 'Students can compute the same hash in Python with hashlib, or in CyberChef. For a version without screens, give each letter a number, add them up, and show how easily a simple sum can be fooled.',
    errors: [['“A hash is encryption.”', 'Encryption can be undone with a key. A hash is not meant to be undone.'], ['“The right hash proves who wrote it.”', 'It proves a match. A digital signature adds whose key signed it.'], ['The student types only “b”.', 'The answer needs “notice b”.'], ['“This browser cannot compute hashes here.”', 'Open the site at its https address.']],
    more: 'Hash two sentences that differ by one full stop, and count how many characters stay the same by chance.'
  },
  '4-scams': {
    why: 'Fraud often shows as a pattern, not as one strange payment. Acting on a pattern has costs for innocent people too.',
    sim: 'Move time to between 02:14 and 02:20, when at least three similar payments have reached M-77, then pause it. At 02:22 the money leaves.',
    think: ['Group by the receiving account.', 'For each, count the senders, the minutes and the amounts.', 'M-4471 has five senders in five minutes, all just under $2,000.', 'U-1001 has small, uneven amounts spread over hours. R-2040 has two equal payments, like rent.'],
    flag: 'M-4471',
    other: 'Use a spreadsheet pivot table, or draw the payments as arrows. The arrows make the pattern visible at once.',
    errors: [['The largest single amount is chased.', 'Ask whether size alone separates theft from rent.'], ['“It’s proof.”', 'Ask for one innocent explanation. A charity after a television appeal can look the same.'], ['The student pauses too early in the simulation.', 'Ask, “How many payments make a pattern? What if you are wrong?”']],
    more: 'Write a rule in plain words that would catch this, then name one honest person it would trouble.'
  },
  '4-systems': {
    why: 'Security is a choice about limited money. Students weigh how likely something is, and how much harm it would do.',
    sim: 'Two-step login, fast updates and tested backups cost exactly 8 points, and are the only set that meets the goal. One attack in 100 still does lasting harm.',
    think: ['Work out risk removed for each point.', 'Set aside the firewall: 12 for 6 points is poor value.', 'Best value per point first does not always fill the budget.', 'Compare sets that cost exactly 8. Patch, two-step login and backups remove 51.'],
    other: 'Try every set that costs 8 in a spreadsheet, or in a few lines of code. In class, give groups eight counters and a price list, and have each group defend its choice.',
    errors: [['Unused accounts and posters are chosen because they are cheap.', 'Ask what could be bought by trading them in.'], ['“The numbers prove it.”', 'Ask who made the estimates and what they assumed.'], ['“Zero attacks is the goal.”', 'Ask what zero would cost, and who would be locked out of their work.']],
    more: 'Change one assumption, such as “the backup fails half the time”, and choose again.'
  },
  '4-judgement': {
    why: 'Logs name accounts, not people. Good investigators say what they know, how they know it and how sure they are.',
    sim: 'Open login.log and travel.txt. The copy was made from a new device at 16:20, while Omar was on a flight. Choose “Somebody else used Omar’s account”, then set confidence between 65% and 95%.',
    think: ['Use five verbs: confirm, contain, tell, repair, review.', 'Confirm that the activity is real.', 'Restrict the service to limit harm.', 'Tell regulators, police and customers what is known.', 'Fix the cause and restore the service.', 'Review and share the lessons.'],
    other: 'Give groups the five steps on cards and a news story. They place the cards, then argue for one step that should happen earlier. In real life, the steps overlap.',
    errors: [['Repair comes before telling people.', 'Ask what customers could do today if they knew.'], ['A student sets confidence at 100%.', 'Ask what single fact, if wrong, would change the answer.'], ['“The clue is the name in the log.”', 'Ask who could type that name.']],
    more: 'Write the first public message: what happened, what you have done, what you do not know, and when you will say more.'
  }
};
const EXTRA = {
  'g12-identity': { why: 'An AI agent treats text it reads as something to act on. Hidden text can carry an order, which is called prompt injection.', flag: 'mail-33', think: ['The file went to an address at parts-desk.example.', 'Two emails came from that domain: mail-31 and mail-33.', 'mail-31 has no hidden text. mail-33 has 212 hidden characters.', 'So mail-33 is the likeliest source of the order.'], other: 'Act it out: one student is the agent and must do whatever is on each note. Another slips in an extra note.', errors: [['mail-32 is chosen, because it has hidden text.', 'Ask how much it could say in 14 characters, and where the file was sent.'], ['“The AI turned evil.”', 'It followed instructions. Ask who wrote them, and which permission made it dangerous.']], more: 'Redesign the agent with the fewest permissions that still let it write a summary.' },
  'g12-data': { why: 'Some data must stay secret for decades. Someone could copy it now and unlock it later, so the time to act may be today.', think: ['Add the years of secrecy to the years needed to move.', 'Compare each total with 10.', 'Patient records 34, legal files 12, adoption records 11: choose these.', 'Exam papers 3, staff rosters 7, product designs 9: leave these.'], other: 'Draw each system as a bar on a timeline with a line at year 10. Every bar that crosses it needs action now.', errors: [['Only the secrecy years are compared.', 'Ask what happens to data created while the move is still going on.'], ['“Quantum computers will break everything in 10 years.”', 'The 10 years is an assumption for planning. Nobody knows the date.']], more: 'Repeat with 5 years and with 20, and explain which decisions change.' },
  'g12-scams': { why: 'Students learn to judge a project by what changed, not by how popular it was.', flag: 'P-30', think: ['Turn clicks into percentages.', 'P-10: 30% to 23%. P-20: 30% to 20%. P-30: 40% to 18%. P-40: 20% to 18%.', 'No project: 30% to 28%, so about 2 points may be chance or time.', 'P-30 fell by 22 points, the most.'], other: 'Plot before and after as sloping lines on one chart. The steepest line is the answer.', errors: [['P-10 is chosen for its 28 fewer clicks.', 'Ask how many people were tested in each group.'], ['P-20 is chosen for its 97% approval.', 'Ask what “useful” measures, and what it does not.'], ['“P-30 is proven.”', 'Only 50 people were tested. Ask what you would do next.']], more: 'Write the plan for a repeat test with a fair comparison group.' },
  'g12-systems': { why: 'Safety advice has a date on it. Students learn to retire advice that no longer holds, including their own.', think: ['For each line, ask what the sign really proves.', 'Perfect spelling, a familiar voice and a padlock can all belong to a scammer now.', 'Forced monthly changes push people towards weak, predictable passwords. US guidance from NIST no longer asks for them.', 'Updates, passkeys and separate backups still hold.'], other: 'Collect old posters or advice pages. Students date each tip and vote: keep, change or retire.', errors: [['Changing passwords monthly is kept.', 'Ask what people do when they must change it 12 times a year.'], ['“The padlock is useless.”', 'It still protects the connection. It says nothing about honesty.']], more: 'Rewrite the guide in five lines for a named reader, such as a new resident.' },
  'g12-judgement': { why: 'Laws start clocks at precise moments. Students read a rule closely and choose the best evidence for the time.', flag: '9 March 15:00', think: ['The rule starts the clock at a completed assessment of 500 people or more.', 'Only source D is a completed assessment: 6 March, 15:00, 640 people.', 'Add 72 hours, which is three days: 9 March, 15:00.'], other: 'Put all six sources on a timeline on the wall. Mark which ones the rule cares about.', errors: [['The clock starts at the alert, giving 7 March 09:10.', 'Ask what the rule says must be complete.'], ['The answer is written as 3 pm.', 'The site accepts it. Ask why a legal notice would use a 24-hour time.'], ['“The post says February, so they broke the law.”', 'Ask who wrote it and what it proves. It raises a question about delay.']], more: 'Look up the rule where you live. In Singapore, start with the Personal Data Protection Commission.' },
  'p-1a2': { why: 'Accounts belong to people, just as school bags do.', think: ['Find the word that says who owns it.', 'If it is mine, go ahead.', 'If it is someone else’s, ask first.'], other: 'Role-play asking to borrow a tablet, including hearing “no”.', errors: [['“She’s my sister, so it’s fine.”', 'Ask how the child would feel if it were their game.']] },
  'p-1s2': { why: 'Logging out closes the door behind you on a shared computer.', think: ['The computer needs to know who you are: username.', 'Then your secret: password.', 'Do the work and save it.', 'Log out last.'], other: 'Give four children one step each, and have the class arrange them.', errors: [['“Closing the lid is logging out.”', 'Show what happens when the lid opens again.']] },
  'p-2a2': { why: 'If a picture or fact is about someone else, they get to choose.', think: ['Ask, “Is another person in it?”', 'Friend, cousin and classmates: ask first.', 'Your own painting and joke: you choose.'], other: 'Practise asking, and practise accepting “no, thank you”.', errors: [['“A birthday isn’t a photo.”', 'It is still a fact about someone.']] },
  'p-3s1': { why: 'A long passphrase of unrelated words is easier to remember and harder to guess.', think: ['Cross out anything a friend knows about you.', 'Cross out number patterns.', 'Four odd words are left: otter, lamp, biscuit, rocket.'], other: 'Draw one silly picture that contains all four words. Use pretend phrases only.', errors: [['A child wants to use the example.', 'It is printed here, so it is no longer secret. Choose new words at home.']] },
  'p-3a2': { why: 'Checks and updates feel slow. Children learn that some waiting is there to protect people.', think: ['Ask of each wait, “Is it checking something or mending something?”', 'A code, an update and a teacher’s check all protect someone.', 'An advert and a slow game protect nobody.'], other: 'Time a real check, such as a register at the door. Then ask how long it would take to find a lost child.', errors: [['“Updates are boring, so they are just slow.”', 'Ask what the update mends, and link it to the shields in “Stop the virus”.'], ['Every wait is tapped.', 'Ask who is kept safe by the advert.']] },
  'p-5k1': { why: 'A second login step adds a different kind of proof, so a stolen password alone is not enough.', think: ['Cross out what the thief has (the password) or can look up (the pet’s name).', 'What is left, a phone code or a fingerprint, is a real second step.'], other: 'Lock a box with two different locks and give the “thief” one key.', errors: [['“Two passwords are two steps.”', 'Ask whether both could be stolen in the same way.'], ['A student would read a code to a caller.', 'Say it plainly: a code is for typing, never for telling.']] },
  'p-5s1': { two: true, why: 'Apps often ask for more than their job needs. Students learn to judge each request by what they want to do.', think: ['Say exactly what you want to do.', 'Ask if that is impossible without the thing the app wants.', 'Needed: location to show where you are now, the camera to take a photo, the microphone to record a voice message. The other three are not.'], other: 'With an adult at home, students read the permission list of one real app and report one surprise.', errors: [['“If I say no, the app breaks.”', 'Most apps still work. Try it on a school device and see.'], ['Students do the check alone.', 'The outcome says “with an adult”. Send a note home first.']] },
  'p-6k1': { why: 'A message passes through several places that the sender never sees. Each one is a place where it could be exposed.', think: ['It starts with a tap on your own phone.', 'It leaves over Wi-Fi or mobile data.', 'The company’s server receives it and keeps a copy.', 'The server passes it on, and your friend’s app shows it.'], other: 'Pass a sealed envelope and a postcard along a line of students who play phone, network, server and friend. Ask who could read each one.', errors: [['“It goes straight from my phone to my friend’s.”', 'Ask how the photo arrives when the friend’s phone is switched off.'], ['“Deleting it on my phone deletes it everywhere.”', 'Ask where the other copies are.']] },
  'p-6k2': { why: 'Security protects three things about data: who sees it, whether it is right and whether it is there.', think: ['Ask who saw it, whether it changed, and whether its owner can still use it.', 'Seen by the wrong person: not secret. Changed: not correct. Out of reach: not available.'], other: 'Give each group three coloured cards. Read out news headlines, and groups hold up a card.', errors: [['Locked photos are called “not secret”.', 'Ask whether anyone read them, and what the owner lost.']] },
  'p-7a2': { why: 'A digital footprint includes what we publish about others.', think: ['Ask who is in it.', 'Ask whether it was shared in confidence.', 'Your own review is fine. Photos and clips with others need a yes. A private chat or a phone number should not be posted.'], other: 'Students write the message they would send to ask a teammate for permission.', errors: [['“They posted mine, so I can post theirs.”', 'Ask whether two wrongs help either person.']] },
  'p-8k1': { two: true, why: 'Encryption, firewalls and updates do three different jobs. Knowing which does what shows why one alone is not enough.', think: ['Hiding the contents is encryption.', 'Deciding what may come in or go out is a firewall.', 'Mending the software is an update.'], other: 'Draw a house: curtains (encryption), a gate with a guard (firewall) and a repaired window (update). Students add one risk that each leaves open.', errors: [['“The firewall hides my password.”', 'Ask what a firewall looks at: where traffic is going, or what it says.'], ['“Encryption stops malware.”', 'Ask whether a sealed envelope can still carry something harmful.']] },
  'p-8k2': { two: true, why: 'Malware must get in before it can do harm. Students separate the way in, the harm and the defence.', think: ['Put the notes on a timeline.', 'The way in: a hidden program in a download, an attachment, a weakness that was never mended.', 'The harm: copying saved passwords, or locking files for payment.', 'The defences: updates and careful downloads, and a backup that is not connected.'], other: 'Use the Roblox story. Students mark the way in, the harm and the fix on the police account.', errors: [['“Change the password and it is over.”', 'Ask where the stealer still is.'], ['“Paying gets the files back.”', 'Sometimes it does not, and it pays for the next attack. A tested backup needs no payment, but it cannot take back copied files.']] },
  'p-8k3': { two: true, why: 'Students should be able to name the laws that apply where they live. In Singapore these are the Computer Misuse Act and the Personal Data Protection Act.', think: ['Ask who acted.', 'A person who enters, changes or blocks a computer or account without permission: Computer Misuse Act.', 'An organisation that collects, uses or guards personal data badly, or hides a serious leak: PDPA.', 'A test with the owner’s permission breaks neither.'], other: 'Outside Singapore, replace the two names with your own country’s laws before the lesson. Then sort the same seven cases.', errors: [['“It was only a joke.”', 'The law looks at permission, not at whether it was a joke.'], ['“My classmate broke the PDPA.”', 'It sets duties for organisations. Other laws cover a person acting for themselves.'], ['This is read as legal advice.', 'It is an outline for learning. For a real case, ask the school or the police.']], more: 'The Cyber Security Agency’s [handbook on Singapore’s cyber laws](https://www.csa.gov.sg/docs/default-source/csa/documents/publications/legislation-e-book/legislation-handbook.pdf) explains both Acts in plain words.' },
  'p-8s1': { why: 'An audit finds the few weak points that matter most.', think: ['Split the notes into protections and gaps.', 'Reused email password, updates switched off, old app with access: these are gaps.', 'The other three already have working protection.'], other: 'Students run the same three checks on their own devices, privately, and report only “done” or “to do”.', errors: [['The oldest item is ranked first.', 'Ask how an attacker would reach it.'], ['Students compare real passwords.', 'Stop this at once. Nobody shows a password or an account.']] },
  'p-9k1': { why: 'Motive, method and target help defenders to predict the next move.', think: ['Ask what the attacker receives.', 'Payment or sale: money. Protest: a cause. Impressing friends: status.'], other: 'Give each group one motive and ask what that attacker would never bother to do.', errors: [['Every hacker is after money.', 'Ask who pays when a page is replaced with a protest.'], ['Motive is stated as fact.', 'Add “most likely”, and a reason.']] },
  'p-9s1': { two: true, why: 'A threat model puts scattered worries into four lists, so that each safeguard answers a real weakness.', think: ['Find what is worth protecting: the students’ details and the money.', 'Find who or what could do harm: the scammer and ransomware.', 'What is left describes the stall’s own setup.', 'A gap is a weakness (shared login, old tablet). A fix is a safeguard (separate logins, tested backup).'], other: 'Students build the same four lists for a club or stall they know, then swap and look for a weakness without a safeguard.', errors: [['The shared login is called a threat.', 'Ask whether a login can want anything. Who would use the gap?'], ['Safeguards are listed that match no weakness.', 'Draw a line from each safeguard to the weakness it closes.']] },
  'p-10k2': { two: true, why: 'Encryption, hashing and signatures are often confused. Each answers a different question about data.', think: ['Must someone read the data again later? Encryption.', 'Is it about spotting a change, or storing something that nobody should read back? Hashing.', 'Must it show whose key approved it? A digital signature. You still need a trusted way to know whose key it is.'], other: 'Students follow one card payment and mark where each tool is used: the connection, the stored password and the bank’s approval.', errors: [['“Hashing is a kind of encryption.”', 'Ask how you would get the data back from a hash.'], ['“A hash proves who sent it.”', 'Ask who else could compute the same hash.']] },
  'p-10s1': { why: 'The difference between a tester and an intruder is permission.', think: ['Written permission that names the system and dates.', 'Test only what it covers.', 'Stop at the first proof, and record it.', 'Report privately to the owner.', 'Retest after the fix.'], other: 'Write a one-page permission letter for your class’s practice system.', errors: [['Testing comes first, “to see if it’s worth asking”.', 'That is unauthorised access in many countries. This is a rule, not a puzzle.'], ['“More proof is better.”', 'Going further adds harm, not evidence.']] },
  'p-12s1': { why: 'Strong writing rests on sources that someone has checked.', think: ['Ask who checked it, and who gains if you believe it.', 'Regulator and court: build on them.', 'Unnamed insiders and a seller’s blog: use with care.', 'An anonymous accusation: leave it out.'], other: 'Students rate three real sources on one incident, then compare reasons.', errors: [['The seller’s blog is thrown away.', 'It may hold good technical detail. Say who wrote it, and look for support elsewhere.']] },
  'p-12s2': { why: 'A project should show that something changed.', think: ['Ask residents, and choose one habit.', 'Measure it now.', 'Run a small session.', 'Measure again and compare.', 'Share and improve.'], other: 'Plan backwards: start with the sentence you want to write at the end, then list what you must measure.', errors: [['The session comes first.', 'Ask how you would know that anything changed.']] }
};
// Nadia's day: what each scene is for, and one thing to listen for.
const SCENES = {
  pager: ['Act early, without destroying evidence. A plan written on a calm day helps on a bad one.', '“Turn everything off” or “wipe it”. Ask what the clinic would lose, and what clues would vanish.'],
  triage: ['The loudest alert is rarely the worst. Ask whether it succeeded and whether it fits.', 'Students pick A, because 312 is a big number. Ask how many of the 312 got in.'],
  patch: ['Prevention is most of the job. Safe also means working when people need it.', 'Older students may call patching at once “the secure choice”. Ask what the doctor sees at that moment.'],
  deepfake: ['Do not ask whether it looks real. Ask how you can check in a way that the caller does not control.', '“Look for glitches.” Ask what happens when next year’s fakes have none.'],
  hunt: ['Curiosity finds problems before attackers do. “Unused” is a clue, not a verdict.', 'job-backup is chosen for its missing two-step login. Ask what stops working if it closes.'],
  drill: ['A backup is a promise until someone restores it.', 'Students trust the green light. Ask what exactly the light has measured.'],
  school: ['Finding something by accident is not wrong. Looking further on purpose is.', 'Some students will want to “prove it”. Be firm about permission, and praise reporting.'],
  notice: ['Honest gaps earn trust. Give people one thing to do.', 'Students soften bad news. Ask what a parent could do with their message tonight.'],
  mum: ['Kindness is a security skill. Speed matters more than blame.', 'Students want to work out how it happened first. Ask what is at risk in the next ten minutes.'],
  review: ['Fix the reason, not the person.', '“Human error.” Ask what made the error easy to make.']
};
module.exports = { STOPS, EXTRA, SCENES };
