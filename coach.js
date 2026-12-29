// Guiding questions. They lead a stuck learner towards the answer and do not state it.
// The method is adapted from the socratic-tutor skill by Jane Street (https://github.com/janestreet/agent_skills, MIT licence).
// The words here are our own. curriculum/guiding-questions.md explains what we kept, what we changed and why.
//
// An activity without an entry here keeps its plain hint. That is on purpose for safety rules, facts and set routines.
//   ask    questions in order, shown one at a time. Each option is [text, 1 if it is sound, what Nadia says back].
//   miss   what to ask after a particular wrong answer. The key is an item number for "sort" and "pick" (counting from 0),
//          or the wrong flag in small letters without spaces or signs. Without a match, app.js asks about the learner's own choice.
//   tell   the direct explanation, for when questions are not enough. It leaves the last step to the learner.
//   check  one question in a new setting. It comes after the activity, and before it when the learner returns to practise.
const COACH = {
  // Grades 1-3: short questions with two choices, and a direct explanation sooner.
  'b1-identity': {
    ask: [
      { q: 'Think of a PIN. Where do you keep it?', a: [['In my head', 1, 'Yes. So it is something you know.'], ['In my hand', 0, 'Could you use it with empty hands?']] },
      { q: 'You leave your bag at home. Which one is still with you?', a: [['My face', 1, 'Yes. It is part of you.'], ['My key card', 0, 'Where do you carry a key card?']] }
    ],
    miss: { 5: 'You can hold a phone. Can you leave it at home too?', 1: 'Can you ever leave your finger at home?', 4: 'Is your face something you carry, or part of you?' },
    tell: 'Ask two things. Is it part of my body? Then “I am it”. Can I hold it and lose it? Then “I have it”. If it lives in my head, “I know it”.',
    check: { q: 'A door opens when it hears your voice. Which group is your voice?', a: [['I am it', 1, 'Yes. Your voice is part of you.'], ['I have it', 0, 'Can you put your voice down on a table?']] }
  },
  'b1-data': {
    ask: [
      { q: 'A stranger hears what you told the toy. Which could they use to find you?', a: [['Where I live', 1, 'Yes. That one could bring a stranger to you.'], ['A funny joke', 0, 'Would a joke tell them where you are?']] },
      { q: 'You have a photo of your friend. Who should choose if it is shared?', a: [['My friend', 1, 'Yes. So what do you do before you share it?'], ['The toy', 0, 'Whose face is in the photo?']] }
    ],
    miss: { 2: 'Who is in the photo? What might they want you to do first?', 1: 'What could someone open with your password?', 4: 'What could a stranger do with your address?' },
    tell: 'Things that open your account or lead to your home stay private. Things about a friend need the friend’s yes. Jokes and colours are fine.',
    check: { q: 'A game asks for the name of your school. What do you do?', a: [['Keep it private and ask a grown-up', 1, 'Yes. Your school tells people where to find you.'], ['Type it in to start playing', 0, 'Where are you every school day? Who would then know?']] }
  },
  'b1-scams': {
    ask: [
      { q: 'A message says “Be quick!” Why might a trickster want you to hurry?', a: [['So I do not stop to think', 1, 'Yes. Which other lines try to stop you thinking or asking?'], ['So I can win more', 0, 'If you slowed down, who would be upset?']] },
      { q: 'Someone says “Do not tell your parents.” Is that a safe secret?', a: [['No', 1, 'Right. Safe people do not ask for that.'], ['Yes', 0, 'What might your parents do if they knew?']] }
    ],
    miss: { 0: 'Is saying hello asking you to do anything?', 3: 'Does this line want something from you, or does it tell you about the game?' },
    tell: 'Read each line and ask: does it rush me, promise a surprise prize, want a password, or want a secret kept? Tap it if the answer is yes. The other lines are just talking.',
    check: { q: 'A pop-up says “Your friend sent a gift! Open it before it goes!” What is the warning sign?', a: [['It wants me to hurry', 1, 'Yes. You can stop and ask your friend.'], ['It says “friend”', 0, 'What does it want you to do, and how fast?']] }
  },
  'p-3s1': {
    ask: [
      { q: 'Your classmate tries to guess your password. What would they try first?', a: [['Things they know about me', 1, 'Yes. So which of these words are about you?'], ['A word like “teapot”', 0, 'What do your classmates already know about you?']] },
      { q: 'Lots of people pick 1234. Is it hard to guess?', a: [['No', 1, 'Right. A pattern is easy to try.'], ['Yes', 0, 'If you had one guess for a PIN, what would you try?']] }
    ],
    miss: { 0: 'Who knows your name?', 2: 'How many tries would someone need to guess 1234?', 4: 'Who comes to your birthday party?' },
    tell: 'Cross out anything your friends know about you. Cross out number patterns. Tap the four words that are left.',
    check: { q: 'Which is harder for a friend to guess?', a: [['Four odd words in a row', 1, 'Yes. They are long and not about you.'], ['My pet’s name with a 1', 0, 'Does your friend know your pet?']] }
  },
  // Grades 4-6
  'b2-identity': {
    ask: [
      { q: 'The thief holds one key: sunny-tiger-42. Which doors will it open?', a: [['Only doors with exactly the same lock', 1, 'Yes. So compare each password with the stolen one, character by character.'], ['Every door this player has', 0, 'Would your house key open your school?'], ['Only the game', 0, 'What if the player used the same key somewhere else?']] },
      { q: 'Two passwords look nearly the same. How would you be certain?', a: [['Check every letter and number in order', 1, 'Good. Is there one here that fails that check?'], ['Look at the first word', 0, 'Where might a small difference hide?']] }
    ],
    miss: { 4: 'Read the numbers at the end aloud. Do they match the stolen ones?', 1: 'Does any word here match the stolen password?', 3: 'Does any word here match the stolen password?' },
    tell: 'The stolen password works only where it is exactly the same. Put your finger on sunny-tiger-42 and compare each account one character at a time. A swapped number is a different password.',
    check: { q: 'Your music password leaks. You also used it for email. Which do you change first?', a: [['Email', 1, 'Yes. Email can reset the others, so protect it first.'], ['Music', 0, 'Which of the two could a thief use to reset the other?'], ['Neither, unless something odd happens', 0, 'How long would you give a thief who already has the key?']] }
  },
  'b2-data': {
    ask: [
      { q: 'A scammer has only this leak. What are they able to read out to you?', a: [['Only details that were in it', 1, 'Yes. Which four kinds of detail were those?'], ['Everything the clinic knows', 0, 'Was everything stored in the same place? Read the brief again.']] },
      { q: 'A caller knows your real name and age. What does that prove?', a: [['That they have seen some of my data', 1, 'Yes, and nothing more than that.'], ['That they work at the clinic', 0, 'Who else has those facts after a leak?']] }
    ],
    miss: { 1: 'Where were the test results stored?', 4: 'Where were the card numbers stored?', 3: 'Look at the last thing on the list of leaked details. Is it there?' },
    tell: 'Make two lists from the brief. Leaked: names, phone numbers, ID numbers and ages. Stored elsewhere: test results and card numbers. Now match each detail to one of the lists.',
    check: { q: 'A shop leaks email addresses and order numbers. Which message should make you most careful?', a: [['“There is a problem with order 5521. Pay here.”', 1, 'Yes. It uses a true detail to sound real.'], ['“Dear customer, you won a car.”', 0, 'That is a scam too. Which one would fool more people after this leak, and why?']] }
  },
  'b2-scams': {
    ask: [
      { q: 'You know the bank’s real address. How could you use it as a ruler?', a: [['Compare every address in the message with it', 1, 'Yes. Do any of them match it exactly?'], ['Check that the word “harbour” appears', 0, 'Could a scammer type the word “harbour” too?']] },
      { q: 'Which would a real bank never need from you in a message?', a: [['My password and one-time code', 1, 'Right. And why might this message also want you to rush?'], ['A visit to a branch', 0, 'What could someone do with what the message asks you to send?']] }
    ],
    miss: { 1: 'This line repeats real news. Does it ask you for anything?', 5: 'Could you check this without using the message? Does it ask you for anything?' },
    tell: 'Test each line in turn. Is an address different from harbourbank.example? Does it rush you? Does it ask for a secret? A line that only states a fact, even a true one, is not a giveaway.',
    check: { q: 'A text about a real parcel delay has a link. What is the safest way to check?', a: [['Open the delivery company’s app myself', 1, 'Yes. You chose the road, not the message.'], ['Tap the link to see if it looks real', 0, 'Who chose where that link goes?'], ['Reply and ask if it is real', 0, 'Who would be answering you?']] }
  },
  'b2-systems': {
    ask: [
      { q: 'The first word has three letters. Which short word starts many English sentences?', a: [['THE', 1, 'Try it. How far is it from W back to T?'], ['CAT', 0, 'It could be. Which three-letter word do you see most often in a book?']] },
      { q: 'If one letter moves back by some number, what happens to the others?', a: [['They all move by the same number', 1, 'Yes. So once one word makes sense, what about the rest?'], ['Each one moves differently', 0, 'You have only one slider. What does that tell you?']] }
    ],
    miss: { wkh: 'That is still in code. What does the message say when the slider is at 0?', edfnxs: 'That word is still in code. Where is the slider now?', flag: 'You have read part of it. What does the message say the flag is?', theflagisbackup: 'You have read the whole message. Which single word is the flag?' },
    tell: 'Every letter was moved forward by the same amount. Move the slider one step at a time and read the first word each time. Stop when it becomes a real word, then read to the end. The flag is the last word.',
    check: { q: 'A secret note reads “IFMMP”, which means “HELLO”. How far was each letter moved?', a: [['1', 1, 'Yes. H became I, and every letter followed.'], ['3', 0, 'Count from H to I.'], ['5', 0, 'Five is the number of letters. How far is H from I?']] }
  },
  'b2-judgement': {
    ask: [
      { q: 'Someone tells you something about the attack. What is the best first question?', a: [['“How do you know?”', 1, 'Yes. Ask it about each statement here.'], ['“Is that exciting?”', 0, 'Would exciting make it true?']] },
      { q: 'The bank has not said how it happened. What can we honestly say?', a: [['“We do not know yet”', 1, 'Yes. That is different from guessing.'], ['“It was probably the customers”', 0, 'What evidence would you need before you said that?']] }
    ],
    miss: { 1: 'Has anyone published how it happened? Or is this a question still waiting for an answer?', 5: 'Is this a claim, or a question nobody has answered?', 2: 'Who said this, and what evidence did they give?', 4: 'Does “definitely” come with any evidence?' },
    tell: 'Look at the shape of each statement. A number or date from the bank is confirmed. A “how” or “whether” is a question without a published answer. A quotation that blames someone without evidence is a guess.',
    check: { q: 'A friend says, “The school website is down, so we were hacked.” Which part is known?', a: [['The website is down', 1, 'Yes. The reason still needs evidence.'], ['We were hacked', 0, 'What else could take a website down?']] }
  },
  'p-5k1': {
    ask: [
      { q: 'The thief has the password. What does a second step ask for that the thief lacks?', a: [['Something Sam has or is, like a phone or a fingerprint', 1, 'Yes. Which accounts ask for something like that?'], ['The password again', 0, 'If the thief typed it once, can the thief type it twice?']] },
      { q: 'The name of Sam’s pet is on Sam’s public page. Is it a good second lock?', a: [['No, the thief can look it up', 1, 'Right. A second step must be something a stranger cannot find.'], ['Yes, it is a second question', 0, 'Who can read a public page?']] }
    ],
    miss: { 3: 'What does the thief already know? Does typing it twice need anything new?', 4: 'Where could the thief find the pet’s name?', 1: 'Where does the code arrive? Does the thief hold Sam’s phone?', 2: 'Can the thief bring Sam’s finger?' },
    tell: 'For each account, list what it asks for. Cross out anything the thief already has or can look up. If something is left that only Sam has or is, the thief is stopped.',
    check: { q: 'A “helper” phones and asks Sam to read out the code on Sam’s phone. What happens if Sam does?', a: [['The second lock opens for the caller', 1, 'Yes. A code that you pass on protects nobody.'], ['Nothing, the code is only numbers', 0, 'What could the caller type into the login page next?']] }
  },
  'p-5k2': {
    ask: [
      { q: 'Read Mina’s question again. What does the form now hold?', a: [['Her name and Grandpa’s wheelchair', 1, 'Yes. So who could know those after a leak?'], ['Grandpa’s card number', 0, 'Did Mina type that anywhere?']] },
      { q: 'You want to check the message. Which contact can you trust?', a: [['One I had before it came', 1, 'Yes. Which lines use a contact like that?'], ['The number inside the message', 0, 'Who chose that number?']] }
    ],
    miss: { 0: 'Mina gave her name on the form. Who might have it now?', 3: 'It sounds as if they know her. Where was the wheelchair written down?', 1: 'What could someone do with a card number?', 4: 'How does a 20-minute limit make you feel? Who gains from that?' },
    tell: 'Go line by line. Was it typed into the form? Then it could come from the leak. Does it rush you or ask for a secret? Then it is a warning sign. Does it use a contact from before the message? Then it is a safe check.',
    check: { q: 'A caller knows which clinic you visited last week. What does that prove?', a: [['Only that they have seen that fact', 1, 'Yes. So you still check with a number you already had.'], ['That they work at the clinic', 0, 'Who else could know it after a leak?']] }
  },
  'p-5s1': {
    ask: [
      { q: 'What is a torch app for?', a: [['Making light', 1, 'Yes. Does making light need a list of your friends?'], ['Knowing who my friends are', 0, 'What do you use a torch for?']] },
      { q: 'You type an address into a map app. What does the map already know?', a: [['The place I want to see', 1, 'Right. So does it also need to know where you are?'], ['Where I am now', 0, 'You typed a place. Did you type where you are?']] }
    ],
    miss: { 0: 'How can a map show where you are now?', 1: 'You typed the place. What else does the map need to find it?', 2: 'What does a camera app take photos with?', 3: 'You typed one username. Who else does the app need to know about?', 4: 'How can the app record your voice?', 5: 'What does a torch need to make light?' },
    tell: 'For each line, say what you want to do. Then ask if that is impossible without the thing the app wants. If it still works, the app does not need it.',
    check: { q: 'A drawing app asks to use your photos and your location. What do you allow?', a: [['Photos, if I want to draw on them, but not location', 1, 'Yes. You can say yes to one and no to the other.'], ['Both, or it might not work', 0, 'Which part of drawing needs to know where you are?'], ['Neither, ever', 0, 'What if you want to draw on a photo?']] }
  },
  'p-6k2': {
    ask: [
      { q: 'Someone read a message but changed nothing. Which promise broke?', a: [['Secret', 1, 'Yes. Seeing is different from changing.'], ['Correct', 0, 'Is the message still what the writer wrote?']] },
      { q: 'Nobody saw or changed your files, but you cannot open them. Which promise broke?', a: [['Available', 1, 'Yes. Data that you cannot use is a problem too.'], ['Secret', 0, 'Did anyone read them?']] }
    ],
    miss: { 4: 'Did anyone read the photos or change them? What can you no longer do?', 5: 'Was the timetable read, changed or blocked?', 3: 'What happened to the notes: were they seen, changed or blocked?', 1: 'Is the score still true?', 2: 'Can anyone use the platform today?' },
    tell: 'Use three small questions. Did the wrong person see it? Then it is not secret. Did someone change it? Then it is not correct. Can the right person not use it? Then it is not available.',
    check: { q: 'A shop’s website shows the wrong prices after a break-in. Which promise broke?', a: [['Correct', 1, 'Yes. The data is there and public, but it is wrong.'], ['Available', 0, 'Can shoppers still open the page?'], ['Secret', 0, 'Were the prices ever private?']] }
  },
  // Grades 7-9
  'b3-identity': {
    ask: [
      { q: 'You type a one-time code into the fake page. What can the page do with it in the next few seconds?', a: [['Pass it to the real site and log in as me', 1, 'Yes. So does it matter that the code changes every 30 seconds?'], ['Nothing, because it expires', 0, 'How long does a computer need to copy six digits?']] },
      { q: 'A passkey checks the website address before it answers. What does it do on a fake address?', a: [['Nothing the fake page can use', 1, 'Yes. Which other method here checks the address for you?'], ['Sends the same reply as usual', 0, 'If it is tied to the real address, does the fake one match?']] }
    ],
    miss: { 1: 'Being long stops guessing. Is anyone guessing here?', 2: 'Who sees the code after you type it into the fake page?', 4: 'Does it matter where the code came from, once you have typed it?', 3: 'What would you type here for the fake page to copy?', 5: 'What does this key check before it responds?' },
    tell: 'Split the methods by one test: does a person type something? If so, the fake page receives it and passes it on in time. If a device answers only to the real address, the fake page gets nothing useful.',
    check: { q: 'A scammer phones and asks you to read out your app code. Which idea explains the danger?', a: [['Anything I can pass on, a scammer can use', 1, 'Yes. It is the same attack with a voice in place of a web page.'], ['App codes are weaker than SMS codes', 0, 'Would an SMS code be any safer if you read it out?'], ['The code is safe because it is random', 0, 'Does the real site care who types it?']] }
  },
  'b3-data': {
    ask: [
      { q: 'What would “too much data” look like in this table?', a: [['Something under Receives that is not under Needs', 1, 'Yes. Which row breaks that rule?'], ['The row with the most data', 0, 'Could a service need a lot and still receive only what it needs?']] },
      { q: 'The backup receives every field. Is that the problem here?', a: [['No, it needs every field', 1, 'Right. So size is not the test. What is?'], ['Yes, it is far too much', 0, 'What does the Needs column say for the backup?']] }
    ],
    miss: { phone: 'Which service receives a phone number without needing one? Check the Needs column.', phonenumber: 'Which service receives a phone number without needing one? Check the Needs column.', surveysupplier: 'You have the right row. Which of its fields is the extra one?', survey: 'You have the right row. Which of its fields is the extra one?', everyfield: 'What does the backup need, according to the table?', encryptedbackup: 'What does the backup need, according to the table?', visitdate: 'Does any service receive the visit date without needing it?', name: 'Which service receives the name, and does it need it?' },
    tell: 'Take one row at a time. Cross out each field under Receives that also appears under Needs. In one row, something is left over. That leftover is the flag.',
    check: { q: 'A torch app asks for your contacts. Which question tests this best?', a: [['Does it need them to do its job?', 1, 'Yes. Purpose first, then data.'], ['Is the app popular?', 0, 'Would popularity change what a torch needs?'], ['Does it promise to keep them safe?', 0, 'What is safer than data it never received?']] }
  },
  'b3-scams': {
    ask: [
      { q: 'Two lines describe the button. Which one decides where you land?', a: [['Button link', 1, 'Yes. The other is only a label. Now, where does the host name end?'], ['Button text', 0, 'Could someone write “Library” on the door of a shop?']] },
      { q: 'In “maps.shop.example/home”, who owns the site?', a: [['shop.example', 1, 'Yes. Read back from the first single slash: the ending, then one name. Do the same with this link.'], ['maps', 0, 'An owner can put any word in front. Which part must they register?'], ['home', 0, 'That comes after the slash, so it is only a page on the site.']] }
    ],
    miss: { northfieldexample: 'The real name does appear in the link. But what comes after it, before the slash?', northfieldexamplelogincheckexample: 'That is the whole host name. Which part at the end did someone have to register: the ending, and which name before it?', northfie1dhelpexample: 'That address is where replies go. The question is about the button.', logincheck: 'Very close. What is the full domain, with its ending?' },
    tell: 'Ignore the button text. In the link, start after https:// and stop at the next slash. That is the host name. The owner is the ending plus the one name before it. Here the ending is .example. Some endings have two parts, such as .com.sg, so there you count three names. Everything further in front is decoration that the owner chose.',
    check: { q: 'Singapore addresses often end in two parts, such as .gov.sg. Which link really goes to police.gov.sg?', a: [['https://www.police.gov.sg/report', 1, 'Yes. The ending is .gov.sg, and the name just before it is police.'], ['https://police.gov.sg.report-help.example/form', 0, 'Find the first single slash. Which ending comes just before it?'], ['https://police-gov.sg/report', 0, 'Is a hyphen the same as a dot? Which name comes just before .sg?']] }
  },
  'b3-systems': {
    ask: [
      { q: 'Eli failed twice and then got in. What makes that look ordinary?', a: [['All three tries came from the same address, on one account', 1, 'Yes. That fits a typing mistake. Which address behaves differently?'], ['Eli must be guilty', 0, 'What would you expect to see when someone mistypes a password?']] },
      { q: 'One address tries six accounts within two minutes. What might that be?', a: [['One password tried on many people', 1, 'That fits. Did any of those tries work?'], ['Six students sharing a desk', 0, 'It is possible. Would all six normally fail together?']] }
    ],
    miss: { eli: 'Eli’s OK came from 192.0.2.14. Is that the address that tried everyone?', chen: 'Chen has one FAIL and one OK. Did they come from the same address?', farah: 'Farah logged in at 08:05. Which address was that, and did the later try succeed?', amir: 'Did any try on Amir’s account succeed?', bela: 'Did any try on Bela’s account succeed?', '203011377': 'You have found the suspicious address. Which account did it get into?' },
    tell: 'Group the lines by address, not by name. One address tries six different accounts in about a minute. Read the last word on each of its lines and find the one that is not FAIL.',
    check: { q: 'One account has 400 failed logins from 400 addresses. What has changed from the pattern you just saw?', a: [['Many sources are attacking one account', 1, 'Yes. So a rule that counts failures per address would miss it.'], ['Nothing, it is the same attack', 0, 'Count the accounts, then count the addresses.'], ['It must be a typing mistake', 0, 'Could one person mistype from 400 places?']] }
  },
  'b3-judgement': {
    ask: [
      { q: 'What does the police account say was infected?', a: [['Players’ devices', 1, 'Yes. Does that tell you anything about the company’s servers?'], ['The company’s servers', 0, 'Which words in the account say that?']] },
      { q: 'A statement sounds likely, but the account does not mention it. Where does it go?', a: [['Not supported', 1, 'Yes. Likely and supported are different things.'], ['Supported', 0, 'Could you underline the words that support it?']] }
    ],
    miss: { 1: 'Which words in the police account mention servers?', 3: 'Does the account say “every”?', 2: 'What was the malware dressed up as?', 4: 'What does the account say the three people did? Does it say what happened to them?' },
    tell: 'Treat the police account as the only witness. For each statement, look for the exact words that back it. If you cannot point to any, it is not supported, even if it might be true.',
    check: { q: 'A report says “10,000 records were exposed”. A headline says “10,000 people robbed”. What went wrong?', a: [['The headline claims a harm that the report does not', 1, 'Yes. Exposed is not the same as robbed.'], ['The number is wrong', 0, 'Compare the numbers. Now compare the verbs.']] }
  },
  'p-8s1': {
    ask: [
      { q: 'You have ten minutes to help Kai. What makes one weakness more urgent than another?', a: [['How much an attacker could reach through it', 1, 'Yes. Use that test on each note.'], ['How old the account is', 0, 'Could an old account be harmless? What would make it risky?']] },
      { q: 'Which note describes a protection that is already working?', a: [['Unique password, two-step login on', 1, 'Right. So that one can wait. Which notes describe a gap?'], ['Updates switched off since last year', 0, 'What do updates repair?']] }
    ],
    miss: { 1: 'What would an attacker still have to get past here?', 3: 'What is missing from this laptop’s protection, if anything?', 5: 'What is the risk here, compared with the email account?' },
    tell: 'Sort the notes into protections and gaps. The gaps are a password used twice, repairs that are not arriving, and an app that can still see things it no longer needs.',
    check: { q: 'Kai’s old tablet no longer gets updates, but it is only used offline for drawing. How urgent is it?', a: [['Less urgent, because attackers can hardly reach it', 1, 'Yes. Risk depends on reach as well as weakness.'], ['Most urgent, because it is oldest', 0, 'How would an attacker reach a tablet that is offline?']] }
  },
  'p-9k1': {
    ask: [
      { q: 'The attack worked. What does the attacker now have that they wanted?', a: [['That depends on the case, so ask it each time', 1, 'Yes. Money, attention for a cause, or a reputation?'], ['Always money', 0, 'What would someone earn by putting a protest on a web page?']] },
      { q: 'Someone replaces a web page with a message. Who is the message for?', a: [['The public', 1, 'Yes. So what does that suggest about the motive?'], ['The attacker’s bank', 0, 'Does anyone pay for this?']] }
    ],
    miss: { 3: 'Who is meant to be impressed here?', 1: 'What does the attacker leave behind, and who is meant to read it?', 4: 'What is the attacker trying to say?', 2: 'What does the attacker get in return for the accounts?' },
    tell: 'Look at what each attacker receives. A payment or a sale points to money. A protest points to a cause. Impressing friends points to status.',
    check: { q: 'A group steals company emails and publishes them, but asks for nothing. What can you say?', a: [['Money looks less likely, but I am not certain', 1, 'Well judged. You gave a view and how sure you are.'], ['It was certainly for money', 0, 'Which part of the case shows a payment?'], ['The motive cannot matter', 0, 'How might motive help you guess their next target?']] }
  },
  'p-8k1': {
    ask: [
      { q: 'On café Wi-Fi, other people can copy the packets you send. Which protector makes the copies useless?', a: [['Encryption', 1, 'Yes. They can copy the packets but cannot read them.'], ['A firewall', 0, 'A firewall decides what may pass. Does it hide what is inside?']] },
      { q: 'An attacker uses a flaw in an old app. Which protector removes the flaw itself?', a: [['An update', 1, 'Yes. The other two work around a flaw. This one mends it.'], ['Encryption', 0, 'Does scrambling a message repair the app?']] }
    ],
    miss: { 3: 'What stops a stranger on the same Wi-Fi from reading it?', 4: 'What decides which outside connections may come in?', 5: 'What mends the software so that the same trick fails?', 1: 'Is this hiding contents, guarding the way in, or mending software?' },
    tell: 'Ask what each job does. Hiding the contents is encryption. Deciding what may come in or go out is a firewall. Mending the software is an update.',
    check: { q: 'A school has a firewall and encrypts everything, but never updates its server. What is still open?', a: [['Known flaws in the server software', 1, 'Yes. Traffic that is allowed through the gate can still use the flaw.'], ['Nothing', 0, 'What does an update do that the other two cannot?']] }
  },
  'p-8k2': {
    ask: [
      { q: 'Before malware can copy or lock anything, what must happen?', a: [['It must get onto the device and run', 1, 'Yes. Which notes describe that step?'], ['Nothing, it is already everywhere', 0, 'How does a program reach a computer that has never met it?']] },
      { q: 'Ransomware has locked your files. Which defence still gives them back?', a: [['A backup that was not connected', 1, 'Yes. It works after the other defences have failed.'], ['A stronger password', 0, 'Does a password unlock files that ransomware locked?']] }
    ],
    miss: { 2: 'Is the attachment the harm, or the way in?', 4: 'Does the weakness do damage itself, or does it let something in?', 1: 'Is copying passwords a way in, or what happens afterwards?', 3: 'Is this the door or the damage?', 5: 'Does this keep malware out, or describe what malware does?', 6: 'Is this something malware does, or something that takes away its hold?' },
    tell: 'Put the notes on a timeline. First comes the way in: a download, an attachment or a weakness that was never mended. Then comes the harm: copying passwords or locking files. The defences are the two notes that describe a habit or a spare copy.',
    check: { q: 'A friend’s password was stolen by malware. They changed it on the same laptop, and it was stolen again. Why?', a: [['The stealer is still on the laptop', 1, 'Yes. Clean the device first, then change passwords from a clean one.'], ['The new password was too short', 0, 'Did the thief guess the password, or copy it?']] }
  },
  'p-9a2': {
    ask: [
      { q: 'What makes a system urgent in a hospital?', a: [['A patient could be hurt soon without it', 1, 'Yes. Which systems have someone waiting right now?'], ['It handles the most money', 0, 'What happens to a patient if a bill goes out next week?']] },
      { q: 'Two systems both matter to patients. What separates them?', a: [['How long the paper or phone plan will last', 1, 'Yes. Look for “now”, “this afternoon” and “tonight”.'], ['How many people use them', 0, 'Would you rather delay 900 bookings or six operations?']] }
    ],
    tell: 'Write a time beside each system: when could a patient first be hurt if it stays locked? Put the earliest time first. If nobody would be hurt, it goes last, however much money it handles.',
    check: { q: 'A bank loses two systems: card payments and its careers page. Which question from the hospital still helps?', a: [['Who is harmed soonest, and do they have another way?', 1, 'Yes. The question travels, but the answers change.'], ['Which system is the newest?', 0, 'Does its age tell you who is harmed?']] }
  },
  'p-9s1': {
    ask: [
      { q: 'What would the canteen stall be sorry to lose?', a: [['The students’ details and the money', 1, 'Yes. Those are the assets. Every other note is about them.'], ['The scammer', 0, 'Is a scammer something to protect, or something to protect against?']] },
      { q: 'What is the difference between a threat and a weakness?', a: [['A threat is who or what could do harm. A weakness is the gap it uses', 1, 'Yes. Which notes describe a gap in the stall’s own setup?'], ['They are the same thing', 0, 'Is an open window the same as a burglar?']] }
    ],
    miss: { 2: 'Is the shared login an attacker, or a gap that an attacker could use?', 6: 'Does the old tablet attack anyone, or does it leave a gap?', 5: 'Is ransomware part of the stall’s setup, or something that comes from outside?', 1: 'Is the scammer a gap in the stall, or someone who might do harm?', 3: 'Does this let harm in, or keep it out?', 7: 'Does this let harm in, or help the stall recover?' },
    tell: 'Sort in this order. First find what is worth protecting. Then find who or what could do harm from outside. What is left describes the stall’s own setup: a gap is a weakness, and a fix is a safeguard.',
    check: { q: 'A club keeps its member list in an online sheet that anyone with the link can open. What is the link setting?', a: [['A weakness', 1, 'Yes. The list is the asset, and the open link is the gap.'], ['A threat', 0, 'Does the setting want to harm anyone? Who might use it?'], ['An asset', 0, 'What is worth protecting here: the list or the setting?']] }
  },
  // Grades 10-12
  'b4-identity': {
    ask: [
      { q: 'What should stay the same while one person uses one session?', a: [['The address and the browser, mostly', 1, 'Yes. Pick one key and follow it down the log. Does anything change?'], ['The pages they view', 0, 'Would a person open only one page?']] },
      { q: 'Two different keys share one address. Is that suspicious by itself?', a: [['Not by itself. It could be two browsers on one computer', 1, 'Right. Now look for one key with two addresses.'], ['Yes, an address should have only one key', 0, 'What happens when you open a second browser and log in?']] }
    ],
    miss: { s2b91: 'Follow s-2b91 from top to bottom. Does its address or browser ever change?', sc04d: 'It shares an address with s-2b91, but did it log in for itself?' },
    tell: 'Write one line for each key: the addresses and browsers it was used from. Two keys each keep one address and one browser. The third moves to a new address and turns into a script, without a new login.',
    check: { q: 'A user’s session moves from office Wi-Fi to a phone network, in the same browser. Block it?', a: [['Ask for a fresh login before anything sensitive', 1, 'A good balance. One change is weak evidence, so match the response to it.'], ['Ignore it completely', 0, 'What if the next action is “export all records”?'], ['Delete the account', 0, 'How often do honest users change networks?']] }
  },
  'b4-data': {
    ask: [
      { q: 'The three notices look almost alike. What will a one-digit difference do to the hash?', a: [['Change all of it', 1, 'Yes. So how much of the hash do you need to read to rule one out?'], ['Change one character of it', 0, 'Compute two of them and compare. What do you see?']] },
      { q: 'What are you comparing each result with?', a: [['The published hash', 1, 'Yes. Where did that hash come from, and why does it matter?'], ['The other two hashes', 0, 'Would that tell you which is genuine, or only that they differ?']] }
    ],
    miss: { noticea: 'Compute Notice A and read its first eight characters. Do they match the published hash?', noticec: 'Compute Notice C and read its first eight characters. Do they match the published hash?', a: 'Compute Notice A and read its first eight characters. Do they match the published hash?', c: 'Compute Notice C and read its first eight characters. Do they match the published hash?' },
    tell: 'Press Compute hash on all three. Compare the start of each result with the published hash. Only one begins the same way, so check every character of that one. Then answer in the form “notice” and its letter.',
    check: { q: 'An attacker changes a file and also replaces the hash shown on the same web page. Does checking the hash help?', a: [['No, the hash is only as trustworthy as its source', 1, 'Exactly. A separate channel helps. So does a signature, if you already trust the signer’s key.'], ['Yes, hashes cannot be faked', 0, 'Did the attacker need to fake one? What did they do to it?']] }
  },
  'b4-scams': {
    ask: [
      { q: 'One transfer rarely tells you much. What could you group by to see a pattern?', a: [['The receiving account', 1, 'Yes. How many different customers paid each one, and how quickly?'], ['The amount, largest first', 0, 'Try it. Do large amounts alone separate theft from rent?']] },
      { q: 'U-1001 receives from three customers. What makes it look ordinary?', a: [['Small, uneven amounts spread over hours', 1, 'Yes. Which account shows the opposite?'], ['It is first in the table', 0, 'Look at its times and amounts. What sort of business might it be?']] }
    ],
    miss: { u1001: 'Look at the times and amounts for U-1001. Do they look like theft, or like a shop?', r2040: 'R-2040 receives the same amount twice, hours apart. What ordinary payment looks like that?', c1: 'C1 is a customer. Which account did the money go to?', c2: 'C2 is a customer. Which account did the money go to?' },
    tell: 'Make a small tally for each receiving account: how many senders, over how many minutes, and which amounts. One account has five senders within five minutes, all just under a round number. The question asks for that account.',
    check: { q: 'A charity receives 300 gifts of $20 in ten minutes after a television appeal. Freeze it?', a: [['Check the context first, because the pattern has an innocent explanation', 1, 'Yes. A pattern starts an inquiry. It does not finish one.'], ['Yes, it is many senders in a few minutes', 0, 'What else happened just before the gifts arrived?']] }
  },
  'b4-systems': {
    ask: [
      { q: 'How do you compare a control that costs 6 with one that costs 1?', a: [['By the risk removed for each point', 1, 'Yes. Work that out for each one. Which is the poorest value?'], ['By the total risk removed', 0, 'What else could you buy with the same six points?']] },
      { q: 'You have some points left over. What does that tell you?', a: [['A swap might remove more risk', 1, 'Yes. Which choice could you trade for something bigger?'], ['I am finished', 0, 'Is any useful control still affordable, perhaps after a swap?']] }
    ],
    miss: { over: 'You are over budget. Which of your choices removes the least risk for its cost?', under: 'What could you swap to use all 8 points and remove more risk?', full: 'You have spent it all. Which of your choices could be traded for one that removes more?' },
    tell: 'Best value per point does not always fill the budget. The firewall takes most of it for little return, so set it aside. Then test groups that cost exactly 8, and compare the totals. There are only a few.',
    check: { q: 'A new control scores highest, but nobody on the team can run it. What should you do with its score?', a: [['Lower it, because the estimate assumed it would work', 1, 'Yes. A score is only as good as its assumptions.'], ['Trust it, because numbers are objective', 0, 'Who chose the numbers, and what did they assume?']] }
  },
  'b4-judgement': {
    ask: [
      { q: 'An alert may be false. What do you risk by acting before you check?', a: [['Cutting off customers for nothing', 1, 'Yes. So what comes first, and how quickly must it happen?'], ['Nothing', 0, 'Who is affected when a bank closes a service?']] },
      { q: 'Money is still leaving. Do you repair the cause or limit the harm?', a: [['Limit the harm', 1, 'Yes. The repair may take days. Who needs to hear from you meanwhile?'], ['Repair the cause', 0, 'What happens to customers while you search for it?']] }
    ],
    miss: {},
    tell: 'Use five verbs: confirm, contain, tell, repair, review. Match each step to one verb, then put them in that order.',
    check: { q: 'You have contained an attack but do not know the cause. What do you tell customers?', a: [['What happened, what we have done, and what we do not know yet', 1, 'Yes. Honest gaps earn more trust than a neat story that changes later.'], ['Nothing until we know everything', 0, 'What could customers do to protect themselves today, if they knew?'], ['Our best guess, stated firmly', 0, 'What happens to trust if the guess is wrong?']] }
  },
  'g12-identity': {
    ask: [
      { q: 'Mei never asked for a file to be sent. Where else could the order have come from?', a: [['Text that the agent read', 1, 'Yes. Which emails held text that Mei would not see?'], ['The agent wanted to', 0, 'What does an agent act on? List everything it took in.']] },
      { q: 'Two emails had hidden text. What separates them?', a: [['The length, and who received the file', 1, 'Yes. Compare each sender with the address the file went to.'], ['The time they were read', 0, 'They were a minute apart. What else does the log record?']] }
    ],
    miss: { mail32: 'It has 14 hidden characters. Is that enough for an order, and is its sender linked to where the file went?', mail31: 'The domain matches the receiver. Did this email hide any text?', mail34: 'Did this email hide any text, and is its sender linked to where the file went?' },
    tell: 'Use two tests. The email must hide enough text to carry an instruction, and its sender should be linked to where the file went. Check all four emails against both tests. Only one passes both.',
    check: { q: 'Which change would have stopped this even if the hidden text was never spotted?', a: [['A person approves every file sent outside', 1, 'Yes. It does not depend on detecting the trick.'], ['A longer list of banned words', 0, 'Could the order be worded another way?'], ['Telling the agent to be careful', 0, 'What did the agent do with the last text it was given?']] }
  },
  'g12-data': {
    ask: [
      { q: 'Data created on the last day of the move must stay secret for its full term. When is it finally safe?', a: [['Moving time plus secrecy time from now', 1, 'Yes. Work out that total for each system.'], ['Secrecy time from now', 0, 'When was that last record created?']] },
      { q: 'What does it mean if the total is more than 10?', a: [['Some data must still be secret when the threat arrives', 1, 'Yes. Those are the ones to choose.'], ['The system is safe', 0, 'On which side of year 10 does the secrecy end?']] }
    ],
    miss: { 4: 'Add 6 and 3. Which side of 10 is that?', 0: 'Add the two numbers. Which side of 10 is the total?', 2: 'The move is slow, but how long must rosters stay secret? Add the two.' },
    tell: 'For each system, add the years of secrecy and the years to move. A total above 10 means that data is still sensitive when the assumed threat arrives. Three totals are above 10.',
    check: { q: 'You cut the time to move patient records from 4 years to 1. Are they now in the clear?', a: [['No, 31 is still more than 10', 1, 'Right. It shrinks the exposure but does not end it.'], ['Yes, faster is always enough', 0, 'What is 30 plus 1?']] }
  },
  'g12-scams': {
    ask: [
      { q: 'Posters cut clicks by 28 and partner practice by 11. Is that a fair comparison?', a: [['No, the groups are different sizes', 1, 'Right. What would make it fair?'], ['Yes, 28 is more than 11', 0, 'How many people were tested in each?']] },
      { q: 'Why is there a group with no project?', a: [['To show what would have changed anyway', 1, 'Yes. How far did that group fall, in percentage points?'], ['To make the table longer', 0, 'If clicks fell there too, what could that mean for the others?']] }
    ],
    miss: { p10: 'It has the largest drop in clicks. What is that drop as a share of 400 people?', p20: 'People liked it most. Which column shows whether they clicked less?', p40: 'What share clicked before, and what share clicked after?' },
    tell: 'For each project, divide clicks by people tested, before and after, and subtract. Posters: 30% to 23%. Now do the same for the other three and compare the falls.',
    check: { q: 'A project with 12 volunteers cut clicks from 50% to 25%. What would you say?', a: [['Promising, but too small to rely on. Test it again', 1, 'Yes. That is only three people changing.'], ['It halved clicks, so use it everywhere', 0, 'How many people is 25% of 12?'], ['It proves nothing, so drop it', 0, 'What would a larger test cost, compared with ignoring a good idea?']] }
  },
  'g12-systems': {
    ask: [
      { q: 'What does this piece of advice assume an attacker cannot do?', a: [['I should ask that of every line', 1, 'Good. Then ask whether the assumption is still true.'], ['Good advice has no assumptions', 0, '“Bad spelling means a scam.” What does that assume about scammers?']] },
      { q: 'What does a padlock in the browser prove?', a: [['The connection is encrypted', 1, 'Yes. Can a dishonest site have an encrypted connection?'], ['The owner is honest', 0, 'Who checks honesty before a padlock appears?']] }
    ],
    miss: { 1: 'Has anything changed that makes updates less useful?', 3: 'What does a passkey check that a person might miss?', 6: 'What could an attacker on the computer do to a backup that is not connected?' },
    tell: 'Retire a line if it trusts a sign that can now be faked, or if experts have withdrawn it. Check spelling, a voice, a padlock and forced password changes against that rule. Keep the lines that repair, separate or verify.',
    check: { q: 'A relative video-calls and asks for money urgently. Which advice will age best?', a: [['Call back on a number you already have', 1, 'Yes. It works however good the fakes become.'], ['Look for odd blinking', 0, 'What happens to that sign when the tools improve?']] }
  },
  'g12-judgement': {
    ask: [
      { q: 'Read the rule once more. What starts the 72 hours?', a: [['Completing the assessment', 1, 'Yes. Which source shows that moment best?'], ['The first alert', 0, 'Which words in the rule mention an alert?'], ['The first news report', 0, 'Does the rule mention the press?']] },
      { q: 'The draft memo came first. Why might it not count?', a: [['It is unfinished, and below 500', 1, 'Yes. So which later document settles both points?'], ['Memos never count', 0, 'If this memo had said “Complete. 640 people”, would you change your mind?']] }
    ],
    miss: { '7march0910': 'You counted from the alert. Does the rule start the clock there?', '8march1100': 'You counted from the draft memo. Was the assessment complete?', '10march1800': 'You counted from the press release. Is that what the rule mentions?', '6march1500': 'You have the start of the clock. What is the deadline?', '9march': 'The day looks right. At what time does the 72 hours end?' },
    tell: 'The rule starts the clock when a completed assessment finds 500 people or more. Only one source is signed, complete and above 500. Take its date and time, then add 72 hours, which is exactly three days.',
    check: { q: 'An organisation delays its assessment for a month, then notifies within 72 hours of finishing. What is the fair criticism?', a: [['It met the deadline but may have delayed the assessment', 1, 'Yes. Those are two separate questions, and both matter.'], ['It missed the 72 hours', 0, 'When did the clock start?'], ['There is nothing to criticise', 0, 'What happened to the people affected during that month?']] }
  },
  'p-10k2': {
    ask: [
      { q: 'You need to read the data again later. Which tool can be undone with a key?', a: [['Encryption', 1, 'Yes. A hash cannot be turned back into the data.'], ['Hashing', 0, 'Can you rebuild a file from its fingerprint?']] },
      { q: 'A hash shows that a message changed. What does it not show?', a: [['Who made the message', 1, 'Yes. Anyone can compute a hash. Which tool ties a message to its maker’s key?'], ['Whether one letter changed', 0, 'What happened to the fingerprint when you changed one digit?']] }
    ],
    miss: { 1: 'Should the site be able to read your password back? Which tool is one-way?', 2: 'A hash shows change. What also shows whose key was used?', 3: 'Do you need to hide the file, or only to see whether it changed?', 5: 'The passkey answers a challenge in a way that only it can. Which tool shows whose key was used?', 0: 'Must the shop be able to read the number at the end?', 4: 'Must you and the bank be able to read it?' },
    tell: 'Ask three questions of each job. Must someone read the data later? Then it is encryption. Is it about spotting a change, or storing something nobody should read back? Then it is hashing. Must it show whose key approved it? Then it is a digital signature.',
    check: { q: 'A site emails you your old password when you forget it. What does that suggest?', a: [['It stores passwords in a form it can read back, not as hashes', 1, 'Yes. A site that hashes passwords can only reset them.'], ['It uses very strong hashing', 0, 'Can a hash be turned back into the password?']] }
  },
  'p-11a2': {
    ask: [
      { q: 'Each entry has a typed reason. How much does that prove by itself?', a: [['Little, because anyone can type a reason', 1, 'Right. So what else in the entry could support it?'], ['Everything, because staff are trusted', 0, 'Then why would anybody check the log?']] },
      { q: 'An opening happened at 02:14. Is the hour suspicious?', a: [['Not by itself, because hospitals work all night', 1, 'Yes. Compare it with when the patient arrived.'], ['Yes, because most people are asleep', 0, 'When do emergencies happen?']] }
    ],
    miss: { 0: 'When did the patient arrive? Does that fit the reason?', 1: 'The ward is unusual. What does the staff list say?', 3: 'What happened five minutes earlier?', 5: 'It is late. What came in at 22:58?' },
    tell: 'For each entry, match the reason with the second fact. A patient who has just arrived, a staff list, a new prescription or a new sample supports the reason. In two entries, the second fact works against it.',
    check: { q: 'The hospital wants to stop snooping by removing emergency access. What is the main problem?', a: [['Someone may be harmed while a record stays locked', 1, 'Yes. Reading the log and asking questions costs less than that.'], ['The log would become shorter', 0, 'Who is in the room when the record will not open?']] }
  },
  'p-12s1': {
    ask: [
      { q: 'What makes a source strong enough to build on?', a: [['Someone accountable tested the evidence', 1, 'Yes. Which sources here had to do that?'], ['It is confident', 0, 'Who loses anything if a confident post is wrong?']] },
      { q: 'A security company explains a breach and also sells the fix. What do you do with it?', a: [['Use it, but look for support elsewhere', 1, 'Yes. It may know a lot, and it gains if you agree.'], ['Throw it away', 0, 'Could it still hold evidence that you can check?']] }
    ],
    miss: { 1: 'The insiders may be right. How could a reader check?', 3: 'Who gains if you believe this blog?', 2: 'If this post is wrong, who is harmed, and who answers for it?', 4: 'What must happen to evidence before a court accepts it?' },
    tell: 'Ask two questions. Was it tested by someone accountable? Then build on it. Is it checkable, but interested or unnamed? Then use it with care. If it accuses a person and nobody can check it, leave it out.',
    check: { q: 'Three news sites report the same claim, all quoting one anonymous post. How many sources do you have?', a: [['One', 1, 'Yes. Follow a claim to where it began before you count.'], ['Three', 0, 'Where did each site get it?']] }
  },
  'p-12s2': {
    ask: [
      { q: 'The session is over and everyone is happy. How would you show that a habit changed?', a: [['Compare with how things were before', 1, 'Yes. So what must happen before the session?'], ['Ask if they enjoyed it', 0, 'Can people enjoy a session and change nothing?']] },
      { q: 'You choose a habit before you talk to residents. What could go wrong?', a: [['It may not be what they struggle with', 1, 'Yes. So where does listening belong?'], ['Nothing', 0, 'Who knows best what they find hard?']] }
    ],
    miss: {},
    tell: 'Think of it as listen, measure, act, measure, share. Match each step to one of those words. The two measuring steps sit on either side of the session.',
    check: { q: 'Clicks fell after your session, but a bank also ran a national campaign that week. What would help most?', a: [['A similar group that had no session', 1, 'Yes. It shows what the campaign did by itself.'], ['A bigger room', 0, 'Would that tell you which of the two caused the change?']] }
  }
};

// What the coach is doing in the activity that is open. app.js calls start() when an activity opens,
// missed() after a wrong answer, press() for the coach's own buttons, and the *Html() functions when it draws.
const coach = (() => {
  let c, e, mode, step, picked, note, last, misses, warm, tried;
  const safe = s => String(s).replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
  const young = () => c.band === 1;
  const name = i => `“${String(c.items[i][0]).replace(/\.$/, '')}”`;
  // The sound option is written first in the data, so move the options round before showing them.
  const mixed = q => q.a.map((_, i) => (i + q.q.length) % q.a.length);
  const options = (q, chosen, kind) => `<div class="tries">${mixed(q).map(i => {
    const [t, ok] = q.a[i], on = chosen.includes(i);
    return `<button type="button" class="pick ${on ? (ok ? 'on' : 'off') : ''}" data-coach="${kind}:${i}" aria-pressed="${on}">${safe(t)}</button>`;
  }).join('')}</div>`;
  const done = (q, chosen) => chosen.some(i => q.a[i][1]);
  const button = (act, label) => `<button type="button" class="quiet" data-coach="${act}">${label}</button>`;
  const ask = i => { mode = 'ask'; step = i; picked = []; note = ''; };

  // A question about something the learner did, for when "miss" has no entry for it.
  function about(A, flag) {
    const m = e.miss, own = list => list.find(i => m[i]) ?? list[0];
    if (c.kind === 'flag') return m[flag] || '';
    if (c.kind === 'sort') {
      const i = own(c.items.map((x, n) => n).filter(n => c.items[n][1] !== A[n]));
      return `You put ${name(i)} in “${c.groups[A[i]]}”. ${m[i] || 'What makes you think so?'}`;
    }
    if (c.kind === 'pick') {
      const extra = c.items.map((x, n) => n).filter(n => A[n] && !c.items[n][1]);
      if (extra.length) { const i = own(extra); return `You chose ${name(i)}. ${m[i] || 'What makes you think it belongs?'}`; }
      return young() ? 'All your taps are right so far. Read the other lines again. Which one is like the ones you tapped?' : 'Everything you chose fits, but something is missing. What do your choices have in common, and what else shares it?';
    }
    if (c.kind === 'order') {
      const at = n => c.answer.indexOf(n), i = A.findIndex((n, k) => k + 1 < A.length && at(n) > at(A[k + 1]));
      return `You put “${c.items[A[i]]}” just before “${c.items[A[i + 1]]}”. What would happen if you did them the other way round?`;
    }
    const spent = c.items.reduce((n, x, i) => n + (A[i] ? x[1] : 0), 0);
    return m[spent > c.budget ? 'over' : spent < c.budget ? 'under' : 'full'];
  }

  return {
    start(activity, returning) {
      c = activity; e = COACH[c.id]; mode = 'idle'; step = 0; picked = []; tried = []; note = last = ''; misses = 0;
      warm = !!returning && !!e;
    },
    // Returns false when the activity has no guiding questions, so that app.js shows the plain hint.
    missed(A, flag) {
      misses++;
      if (!e) return false;
      const q = about(A, flag), again = q === last;
      last = q;
      if (misses >= (young() ? 2 : 3) && mode !== 'tell') mode = 'tell'; // Enough searching. Explain it.
      else if (q && !again) { mode = 'miss'; note = q; }
      else ask(mode === 'ask' ? Math.min(step + 1, e.ask.length - 1) : step);
      return true;
    },
    press(what) {
      const [act, i] = what.split(':');
      if (act === 'hint') mode = 'hint';
      else if (act === 'think') ask(step);
      else if (act === 'more') ask(step + 1);
      else if (act === 'tell') mode = 'tell';
      else if (act === 'ask') { picked.push(+i); note = e.ask[step].a[i][2]; }
      else if (act === 'check') tried.push(+i);
    },
    // The panel under the task.
    helpHtml(text) {
      if (!e) return mode === 'idle' && !misses ? button('hint', 'Show a hint') : `<p><b>Hint:</b> ${text(c.hint)}</p>`;
      if (mode === 'idle') return button('think', 'Help me think');
      const tell = young() || misses || picked.length ? button('tell', 'Just tell me') : '';
      let h;
      if (mode === 'tell') h = `<p><b>Here is how it works.</b> ${text(e.tell)}</p><p>Now try it on your answer.</p><div class="acts">${button('think', 'Ask me a question again')}</div>`;
      else if (mode === 'miss') h = `<p class="ask">${text(note)}</p><p>Change your answer if you want to, then check it again.</p><div class="acts">${button('think', 'Ask me a smaller question')}${tell}</div>`;
      else {
        const q = e.ask[step], ok = done(q, picked);
        h = `<p class="ask">${text(q.q)}</p>${options(q, picked, 'ask')}${note ? `<p class="reply">${text(note)}</p>` : ''}
          <div class="acts">${ok && step + 1 < e.ask.length ? button('more', 'Ask me another') : ''}${tell}</div>`;
      }
      return h;
    },
    // One question in a new setting. It comes first when a learner returns, so that they answer from memory.
    checkHtml(text, before) {
      if (!e || before !== warm) return '';
      const q = e.check, reply = tried.length ? q.a[tried.at(-1)][2] : '';
      return `<h3>${before ? 'Before you start, what do you remember?' : 'Same idea, new place'}</h3><p class="ask">${text(q.q)}</p>${options(q, tried, 'check')}
        <p class="reply" role="status">${text(reply)}</p>${before || !done(q, tried) ? '' : '<p><b>Now teach it, away from the screen.</b> Explain the idea aloud to someone in your own words. Then you can write it in your portfolio. This does not change your outcomes.</p>'}`;
    }
  };
})();
