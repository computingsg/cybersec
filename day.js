// "Cyber professional" view: Nadia, a student in the chosen grade, imagines one working day as an incident responder.
// Nadia, her teammates, the organisations, logs and messages are invented. "real" links the published source behind each scene.
// "levels" holds the telling for each reading level: 1 = grades 1-3, 2 = grades 4-6, 3 = grades 7-12.
// Leave a level out when the scene does not suit that age. "pro" is an extra task shown for grades 10-12.
// Each option is [what she could do, 1 if it is the sound choice, what she thinks when she tries it].
const KINDS = {
  build: 'Before an incident', watch: 'Watching for one', respond: 'During an incident', teach: 'Helping others', learn: 'After an incident'
};
// {g} is replaced by the chosen grade.
const NADIA = {
  1: ['Hello, I’m Nadia! I’m in Grade {g}. When I grow up, I want to be a cyber helper.', 'Today I’m playing pretend. In my story I look after the computers at a clinic and some schools. Come and spend the day with me. I’ll tell you what I’m thinking.'],
  2: ['I’m Nadia, and I’m in Grade {g}. One day I want to be a cyber defender, so I’m imagining a whole day in that job.', 'In my story, my team looks after the computers of a clinic, some schools and a small company. Real defenders don’t keep fixed hours, so the phone can wake me at night. I’ll think out loud, and you can help me choose.'],
  3: ['I’m Nadia, and I’m in Grade {g}. I want to become an incident responder, so I read about what they do and imagined one working day of my own.', 'In this day I’m already grown up and trained. My team defends a clinic group, a few schools and a small engineering firm, and I’m on call, so the day starts when it starts. People picture the job as fighting hackers. The part I want most is quieter: closing doors before anyone tries them, and asking “how do we know that?” Make the calls with me.']
};
// What Nadia says beside her portrait in the learning pathway. Each line follows an outcome for that grade.
const SAYS = {
  1: 'If something on a screen feels wrong, I stop and tell a grown-up.',
  2: 'I pause before I tap. Pausing is my superpower!',
  3: 'My friend got tricked by a message. I said, “It’s not your fault. Let’s tell someone.”',
  4: 'That headline surprised me, so I’m checking it before I share it.',
  5: 'I like looking closely at things. I ask first if they aren’t mine.',
  6: 'I turned the extra lock on. It takes five more seconds, and it’s worth it.',
  7: 'I write down what we know and what we’re only guessing.',
  8: 'I want to know how everything works, and I know where the line is.',
  9: 'I changed my mind today, because the evidence changed.',
  10: 'I only test systems I have permission to test. That’s what makes it a skill people can trust.',
  11: 'I can say “I’m not sure yet” and still help the room decide.',
  12: 'I started by protecting my own account. Now I help protect my community.'
};
const REST = { from: '04:10', to: '10:30', text: 'Asleep. Farid has the on-call phone.' };
const DAY = [
  {
    id: 'pager', time: '02:40', kind: 'respond', title: 'The phone rings in the dark',
    log: ['02:31  ext-aircon  VPN login OK', '       from a new location', '       last used 214 days ago', '02:33  FILES-01    denied', '02:34  PAYROLL-01  denied', '02:36  BOOKING-02  let it in', '02:38  ALERT  many servers tried'],
    real: ['A 2026 roundup describes attackers entering two Singapore organisations through unused remote-access accounts.', 'Roundup of Singapore cases', 'https://www.sgai.sg/en/blog/singapore-data-breaches-2026-how-they-happened'],
    levels: {
      1: {
        think: ['Ring, ring! It is night. My phone woke me up.', 'Someone is using an old key to get into the clinic’s computer. The key belonged to a helper who left long ago.', 'I feel a bit worried. I take a slow breath. Then I can think.'],
        ask: 'What should I do first?',
        options: [['Go back to sleep and look at it again in the morning', 0, 'The stranger would have all night to look around. I need to act now.'], ['Stop the old key from working and call the clinic', 1, 'Yes. The stranger is locked out, and the clinic knows what happened.'], ['Turn off every computer in the clinic, to be safe', 0, 'The night nurse needs her computer. I should stop only the part that is in trouble.']],
        after: 'A breath helps me think. Then I stop the harm and tell someone.', tip: 'If something on a screen feels wrong, stop and tell a grown-up you trust. You will not be in trouble.', codes: ['1A1', '1K2']
      },
      2: {
        think: ['My phone buzzes at 2.40 in the morning. I sit up and take one slow breath before I read it.', 'An account that belonged to an air-con repair company has just logged in to the clinic. Nobody has used it for 214 days. Why would an air-con company need the booking computer at this hour?', 'I don’t know who it is yet. I do know it is still happening.'],
        ask: 'What do I do first?',
        options: [['Block the account, cut off that computer and call the clinic', 1, 'That stops the harm and keeps the rest of the clinic working. The records of what happened are still there for me to read.'], ['Wipe the booking computer clean, so that nothing bad is left on it', 0, 'That would also wipe the clues. I would never learn what the visitor did.'], ['Wait until morning, when I am less tired and can think clearly', 0, 'Every minute gives the visitor more time. I can be tired and still follow my plan.']],
        after: 'I follow a plan that we wrote on a calm day. At 4.10 Farid takes over, and I go back to sleep. Rest is part of the job.', tip: 'Make your own plan now: stop, secure the account, save the evidence, tell someone.', codes: ['6S2', '4A2', '6K1']
      },
      3: {
        think: ['02:40. The phone, not the alarm. Heart going. One breath, then read it twice.', 'What do I know? An air-con contractor’s account, silent for 214 days, logged in from somewhere new and is knocking on one server after another. BOOKING-02 let it in.', 'What don’t I know? Who it is, how they got the password, and what they have seen. I can’t answer those from bed, and I don’t need to yet. What can I stop right now without destroying the evidence?'],
        ask: 'What is my first move?',
        options: [['Wipe BOOKING-02 and rebuild it from a clean copy, so that the clinic can open on time', 0, 'Tempting, because it feels decisive. But it erases the memory and logs that show what was taken. And the account would still work.'], ['Keep watching quietly for an hour, to learn more about who the intruder is', 0, 'Watching can be a deliberate choice, but it needs a plan and approval. Here patient bookings are exposed, and an intruder who is left alone can go further.'], ['Block the account and its session, isolate BOOKING-02, keep the logs, ring the manager', 1, 'Contained, with the evidence intact. The duty manager moves the night team to paper bookings. I write down each step with its time, because I won’t remember it at noon.']],
        after: 'By 04:10 it is contained. I hand over to Farid with what we know, what we don’t and what comes next. Then I sleep, because a tired responder makes a second incident.', tip: 'If one of your own accounts is taken over, change the password from a clean device, sign out every session, and check the recovery email and phone number.', codes: ['9S2', '8K2', '11K1'],
        pro: 'Write the 04:10 handover note in under 100 words. Separate what is confirmed, what is suspected and what must happen next.'
      }
    }
  },
  {
    id: 'triage', time: '10:30', kind: 'watch', title: 'Four alerts, one first cup of tea',
    table: { head: ['Alert', 'What it says', 'What else I can see'], rows: [['A', '312 connection attempts from one address', 'The firewall blocked every one'], ['B', 'Staff login from Jakarta', 'She used her passkey, and her calendar shows a work trip'], ['C', 'New rule sends all of a teacher’s email to an outside address', 'Made at 09:52, during a class that he was teaching'], ['D', 'Backup of the art room printer list failed', 'Failed once, and the last good copy is from yesterday']] },
    real: ['Security teams describe written handovers and a daily call before anyone starts sorting alerts.', 'Redscan: a day in the life of a SOC analyst', 'https://www.redscan.com/news/a-day-in-the-life-of-a-soc-analyst/'],
    levels: {
      2: {
        think: ['I started late today, because I worked in the night. Farid tells me what happened while I slept. We call that a handover.', 'Now there are four alerts on my screen. An alert means “please look”. It does not always mean danger.', 'The biggest number is not always the biggest problem.'],
        ask: 'Which alert do I open first?',
        options: [['A: 312 tries to connect from one address', 0, 'It is a big number, but the firewall stopped all 312. I can look at it later.'], ['B: a staff login from Jakarta, far away', 0, 'I checked. She is on a work trip and used her own passkey. It fits.'], ['C: a teacher’s email goes to a stranger', 1, 'This one worries me. He was teaching at 9.52, so who made that rule?'], ['D: the backup of a printer list failed', 0, 'Backups matter, but this one failed once and yesterday’s copy is fine.']],
        after: 'I ring the teacher. He didn’t make the rule. We remove it, change his password and check what was sent.', tip: 'Look at who can get into your accounts. With an adult, check for devices or apps you don’t recognise.', codes: ['4A1', '5S1']
      },
      3: {
        think: ['10:30, and I’m only starting now. I slept until nine, and that is allowed. Farid’s handover tells me what is done and what is still open, so I don’t have to redo his night.', 'Four alerts. The loudest one is rarely the worst one. For each, I ask three things: did it succeed, does it fit what this person normally does, and what happens if I leave it for an hour?', 'I also check myself. If I expect a boring morning, I’ll see one.'],
        ask: 'Which alert do I open first?',
        options: [['A: 312 connection attempts from one address', 0, 'Loud, but every attempt was blocked. I’ll note the address and move on.'], ['B: the staff login from Jakarta', 0, 'It looks odd until I add context. A passkey and a booked trip explain it, so I record why I closed it.'], ['C: the email forwarding rule', 1, 'It succeeded, it doesn’t fit, and it is leaking right now. Someone who gets into a mailbox often adds a quiet rule like this to keep reading.'], ['D: the failed printer list backup', 0, 'Worth a ticket today. One failure with a good copy from yesterday can wait an hour.']],
        after: 'I phone the teacher instead of emailing him, because somebody else may be reading his mail. He didn’t make the rule. We remove it, end every session, reset the login and check what left.', tip: 'Open your own email settings and look for forwarding rules and connected apps you don’t recognise.', codes: ['9A1', '7K2', '10S2'],
        pro: 'Write a detection rule in plain words that would catch alert C. Then name one innocent case that would trigger it, and say how you would tell them apart.'
      }
    }
  },
  {
    id: 'patch', time: '11:45', kind: 'build', title: 'Fixing a door nobody has tried yet',
    real: ['The Cyber Security Agency of Singapore asks leaders to fix weaknesses that are being used in attacks first, and to isolate systems that cannot be patched yet.', 'Open letter, 23 December 2026', 'https://www.csa.gov.sg/news-events/press-releases/open-letter-from-the-commissioner-of-cybersecurity-to-leaders-of-organisations-in-singapore-on-the-cyber-threat/'],
    levels: {
      1: {
        think: ['Good news! The people who made our computer system found a weak spot. They sent a fix, called an update.', 'Nobody has got in through it. I want to mend it before anyone tries.', 'But the doctors are using the computers right now.'],
        ask: 'What should I do?',
        options: [['Forget about it, because nothing bad has happened yet', 0, 'A hole in the fence is easier to mend before the dog runs out.'], ['Fix it right now, and tell nobody so they don’t worry', 0, 'The doctors’ screens would go blank! That would be a horrible surprise.'], ['Tell the clinic, then fix it when it closes today', 1, 'Yes. The clinic is ready, and the weak spot is mended tonight.']],
        after: 'Most of my work is mending things before they break.', tip: 'When a tablet asks for an update, show a grown-up. Updates mend weak spots.', codes: ['3A2', '3K2']
      },
      2: {
        think: ['There’s an update for the box that lets clinic staff work from home. It mends a weak spot that attackers are already using in other places.', 'Nobody has attacked ours. This is my favourite kind of work, because if I do it well, nothing happens.', 'The update takes the box offline for 20 minutes, and the clinic is busy until 6.'],
        ask: 'When do I fix it?',
        options: [['Limit who can reach the box, warn the clinic, update it tonight', 1, 'The door is nearly shut for the afternoon and mended by night. And nobody gets a surprise.'], ['Wait nine days for our usual update day, when everyone expects it', 0, 'Nine days is a long time when attackers already know the trick.'], ['Update it this minute, before anyone can use the weak spot', 0, 'A doctor could lose a patient’s notes halfway through. Safe also means working when people need it.']],
        after: 'I save a copy of the settings first. If the update goes wrong, I can go back.', tip: 'Turn on automatic updates with an adult, and back up your files before a big update.', codes: ['5A2', '6A1', '6S1']
      },
      3: {
        think: ['The advisory says attackers are using this flaw, and we run the same remote-access box. No sign that anyone has tried ours. I checked twice.', 'If I do this well, nothing happens and nobody notices. I’ve made peace with that. The best incident is the one we never have.', 'The patch means 20 minutes offline. The clinic sees patients until six. The next maintenance window is in nine days. So how do I weigh a likely attack against a certain interruption?'],
        ask: 'What do I recommend?',
        options: [['Keep to the maintenance window in nine days, because the clinic has planned around it', 0, 'Reasonable for an ordinary flaw. For one already used in attacks, nine days is a gift to the attacker.'], ['Restrict access now, then back up and patch at 18:30, as agreed with the clinic', 1, 'Risk drops within minutes and disappears tonight. The clinic keeps seeing patients, and I can roll back if the patch misbehaves.'], ['Patch at once, because the flaw is in use, and explain to the clinic afterwards', 0, 'It closes the hole and burns trust. If a doctor is cut off mid-consultation, I’m the outage. Next time they won’t tell me when something looks odd.']],
        after: 'I send the clinic manager three lines: what I need, how long it takes and why it can’t wait. No jargon. It is 11:52 when she agrees.', tip: 'Update the things that face the internet first: your phone, browser and home router.', codes: ['8K1', '10K1', '11A2', '11S2'],
        pro: 'The clinic manager says no to tonight. Write your reply. Give the risk in everyday words, one safer compromise and who should make the decision.'
      }
    }
  },
  {
    id: 'deepfake', time: '13:10', kind: 'respond', title: 'The director on the screen',
    log: ['Meeting invite', 'From:     Director Goh <office@goh-director.example>', 'Subject:  Private. Join now, camera on', '', 'We are buying a company. Please send the first payment', 'within the hour. Tell nobody, not even your manager.'],
    real: ['In March 2025, a finance director in Singapore sent US$499,000 after a video call with deepfaked executives. He reported it quickly, and the police traced and withheld the money.', 'Mothership report', 'https://mothership.sg/2025/04/finance-director-scammed-deepfake/'],
    levels: {
      1: {
        think: ['It’s lunch time. My friend Wei Jie runs over. “The boss is on my screen! She wants me to send money, and I have to keep it secret!”', 'It looks like the boss. It sounds like the boss.', 'But computers can make pretend faces and voices.'],
        ask: 'How can we check?',
        options: [['Hang up and call the boss on her real number', 1, 'She answers. “I didn’t call you!” It was a trick, and we caught it.'], ['Look very hard at the face to see if it is real', 0, 'Pretend faces can look just right. Looking isn’t enough.'], ['Do it quickly, because she is the boss', 0, 'Hurry and secrets are warning signs. A real boss lets you check.']],
        after: 'I tell Wei Jie, “Well done for asking me.”', tip: 'Pick a secret family word. If a call feels strange, ask for the word.', codes: ['2K1', '2S2', '3S2']
      },
      2: {
        think: ['I’m halfway through my noodles when Wei Jie from the finance team comes over, looking pale. Our director is on a video call. She wants a payment within the hour, and it has to be secret.', 'The face is right and the voice is right. But AI can copy both.', 'So I stop asking “does it look real?” and ask “how can we check?”'],
        ask: 'What should Wei Jie do?',
        options: [['Ask the person on the call to prove that she is the director', 0, 'A scammer can have answers ready. We need a way to check that the caller doesn’t control.'], ['Watch for strange blinking or blurry edges around her face and hair', 0, 'Old fakes had those mistakes. Good ones don’t, so a clean picture proves nothing.'], ['Hang up and ring the director on the number in our staff list', 1, 'She picks up from a taxi. She has never heard of this payment.']],
        after: 'No money was sent. I thank Wei Jie in front of the team, because asking was the brave part.', tip: 'Hang up and call back on a number you already have. It works for calls from “the bank”, “the school” and “a friend”.', codes: ['4K1', '4S1', '4A1']
      },
      3: {
        think: ['Lunch, ten past one. Wei Jie from finance puts his phone on the table with the call on mute. Our director wants a payment within the hour, and he mustn’t tell his manager.', 'Urgency, authority, secrecy. That is the whole recipe in one message. The face is convincing, and I notice how much I want to believe it.', 'I don’t need to win an argument about whether the video is fake. I need a check that the caller can’t control.'],
        ask: 'What do I tell Wei Jie?',
        options: [['Study the video for glitches, such as odd blinking or lips out of step', 0, 'Spotting flaws is a losing race, because the fakes keep improving. A perfect picture would not prove anything.'], ['End the call and ring the director on the number in the staff directory', 1, 'A second channel that we chose. She answers from a taxi and has no idea what we’re talking about.'], ['Ask the caller something that only the real director would know', 0, 'Better than nothing. But much of what “only she” knows is online or in old emails, and the caller stays in control.']],
        after: 'Nothing was sent. If it had been, the first call would be to the bank and the second to the police, within minutes. We save the invite, warn the other teams and thank Wei Jie in public.', tip: 'Agree on a check with family and friends now: any request for money or codes gets a call back on a known number.', codes: ['7K1', '7S1', '8A2', '12K2'],
        pro: 'Design a payment rule for a 30-person firm that would stop this scam even if the staff member were completely fooled. What does the rule cost on a normal day?'
      }
    }
  },
  {
    id: 'hunt', time: '14:10', kind: 'build', title: 'No alarm has rung, so I go looking',
    table: { head: ['Account', 'Last used', 'Two-step login', 'Remote access', 'Notes'], rows: [['ext-lift', '240 days ago', 'No', 'Yes', 'Lift company, contract ended in March'], ['n.lim', '96 days ago', 'Yes', 'Yes', 'Nurse, on parental leave until February'], ['job-backup', 'Last night', 'No', 'No', 'Runs the nightly backup'], ['it-admin-2', 'Today', 'Yes', 'Yes', 'Farid’s administrator account']] },
    real: ['The US standards agency NIST treats governing, identifying and protecting as the preparation that supports every incident response.', 'NIST SP 800-61 Revision 3', 'https://csrc.nist.gov/pubs/sp/800/61/r3/final'],
    levels: {
      1: {
        think: ['Remember the old key from last night? I wonder if there are more old keys.', 'Nobody asked me to look. I’m looking because I’m curious.', 'I found three keys. Let’s see who has them.'],
        ask: 'Which key should I take back?',
        options: [['The key of a nurse who is at home with her new baby', 0, 'She is coming back soon. I’ll keep it safe for her.'], ['The key of a lift mender who stopped working here', 1, 'Yes. He doesn’t need it any more, and a stranger could find it.'], ['The key that Farid used today to open the store room', 0, 'Farid needs it to do his work.']],
        after: 'I found a problem before it hurt anyone. That feels great.', tip: 'With a grown-up, find an old game or app you don’t use, and close it.', codes: ['1K2', '3K2']
      },
      2: {
        think: ['No alarm is ringing. I’m looking anyway. We call this hunting.', 'Last night’s visitor used an old account that nobody had closed. My guess is that it wasn’t the only one.', 'A good hunt starts with a guess you can test. So I make a list.'],
        ask: 'Which account do I close first?',
        options: [['n.lim, unused for 96 days', 0, 'She is on leave and coming back. Unused doesn’t always mean unwanted. I’ll ask her manager about a pause.'], ['job-backup, which has no two-step login', 0, 'Careful! That one makes our backups every night. Closing it would leave us with no copies.'], ['ext-lift, unused for 240 days', 1, 'The company left in March, the account can still get in from outside, and it has no second lock. That’s the one.']],
        after: 'I switch it off but don’t delete it yet. If I’m wrong, I can switch it back on.', tip: 'List the accounts you no longer use. Close one this week with an adult.', codes: ['6A1', '5K1', '4K2']
      },
      3: {
        think: ['14:10. Nothing is on fire, so this is the most valuable hour of my day.', 'My hypothesis: if one contractor account was forgotten, others were too. If I’m right, I’ll find accounts with no recent use, no owner and a way in from outside. If I’m wrong, I’ll have a clean list. Both are useful.', 'Careful, though. “Unused” is a clue and not a verdict. Real people are behind these rows.'],
        ask: 'Which account do I disable first?',
        options: [['ext-lift', 1, 'Contract over, open to the internet and only a password in the way. Same shape as last night’s. I ring the building manager to confirm, then disable it.'], ['n.lim', 0, 'Ninety-six days of silence, but there’s a reason and a second factor. I ask her manager about suspending it until February.'], ['job-backup', 0, 'No second factor looks bad until I see what it does. It’s a machine account with no remote access. Disabling it would quietly stop our backups. I’ll limit what it can touch instead.'], ['it-admin-2', 0, 'Powerful, but in use, owned and protected. The question there is whether Farid needs that much power every day.']],
        after: 'I disable, and don’t delete, so I can undo it if I’m wrong. Then I check whether ext-lift was used by anyone it shouldn’t have been. It wasn’t. An attack that never happens won’t make the news.', tip: 'Search your email for “welcome” or “verify your account” to find accounts you forgot. Close the ones you don’t need.', codes: ['9K2', '9S1', '10S2', '10A1'],
        pro: 'Turn this hunt into a monthly check. Who runs it, what data does it need, and what would show in six months that it works?'
      }
    }
  },
  {
    id: 'drill', time: '15:15', kind: 'build', title: 'Practising the worst day',
    log: ['DRILL. This is not a real incident.', '', 'Story:     every file on the clinic’s booking computer is locked', 'Backup:    status GREEN, 365 of 365 nights "successful"', 'Restored:  never tried', 'Plan:      saved on the booking computer'],
    real: ['The Cyber Security Agency of Singapore asks organisations to be ready: keep secure backups and test their incident response plans.', 'Open letter, 23 December 2026', 'https://www.csa.gov.sg/news-events/press-releases/open-letter-from-the-commissioner-of-cybersecurity-to-leaders-of-organisations-in-singapore-on-the-cyber-threat/'],
    levels: {
      2: {
        think: ['You have fire drills at school. We have cyber drills. Today we pretend that every file on the booking computer is locked by an attacker.', '“No problem,” says the clinic manager. “We have backups. The light has been green all year.”', 'Green is nice. But has anyone ever tried to get a file back?'],
        ask: 'What do we do next in the drill?',
        options: [['Trust the green light, because it says that every copy was made', 0, 'The light says that copies were made. It doesn’t say that they work.'], ['Get one day of bookings back from the backup, and time it', 1, 'It works, but it takes three hours and not the 20 minutes everyone expected. Better to learn that today.'], ['Buy a second backup machine, in case the first one breaks', 0, 'Maybe later. Two backups that nobody has tested are still a guess.']],
        after: 'We also find that our emergency plan was saved on the locked computer. Oops! We print it and laugh about it.', tip: 'Back up one important file. Then open the copy to prove that it works.', codes: ['6S1', '6K2']
      },
      3: {
        think: ['Once a quarter we rehearse the worst day. The clinic manager, the head nurse, Farid and I sit around a table, and I read out the bad news: every booking file is encrypted.', '“We have backups,” says the manager. “Green for a year.” I like her confidence. I’d like evidence more.', 'The point isn’t to catch her out. I want us to find the holes together, while the biscuits are still on the table and no patient is waiting.'],
        ask: 'What should we do next?',
        options: [['Restore yesterday’s bookings to a spare machine, and time it', 1, 'It works, and it takes three hours. Everyone had assumed 20 minutes. So the head nurse plans for a morning on paper.'], ['Accept the green status, and discuss whether to pay a ransom', 0, 'That debate matters, but it changes completely once we know whether we can recover. Test first.'], ['Write a longer response plan that covers every kind of attack', 0, 'Nobody reads page 40 at 3 a.m. A short plan that people have practised beats a long one that they haven’t.']],
        after: 'The best find was embarrassing. The response plan was stored on the machine we had just pretended to lose. Now there’s a printed copy at the front desk. That cost us 20 cents.', tip: 'Test one backup of your own. Restore a file on a different device and check that it opens.', codes: ['10K1', '11S1', '11K1'],
        pro: 'Write a 30-minute drill for your school losing its learning platform in exam week. Include two surprises to announce halfway through, and one thing to measure.'
      }
    }
  },
  {
    id: 'school', time: '16:20', kind: 'teach', title: 'A question after the school talk',
    real: ['SingCERT, Singapore’s emergency response team for cyber incidents, encourages anyone who finds a suspected weakness to report it to the system’s owner first.', 'SingCERT disclosure policy', 'https://www.csa.gov.sg/Tips-Resource/Resources/singcert/singcert-vulnerability-disclosure-policy'],
    levels: {
      2: {
        think: ['I’m at a school this afternoon, talking about passwords. Afterwards a girl waits until everyone has gone.', '“I changed one number in the web address of my report,” she whispers, “and I saw someone else’s report. Am I in trouble?”', 'She looks frightened. I remember feeling like that. What I say next decides whether she ever tells an adult again.'],
        ask: 'What should I tell her?',
        options: [['“Show me! Try some more numbers, so we know how big the hole is”', 0, 'Each new number opens another child’s private report. We must not look.'], ['“Don’t tell anyone, and forget about it, so you stay out of trouble”', 0, 'Then the hole stays open, and she carries the worry alone.'], ['“Thank you. Stop there, and let’s tell your teacher together”', 1, 'She breathes out. We find her teacher, and the school closes the page before dinner.']],
        after: 'Finding it by accident was not wrong. Looking at more on purpose would be.', tip: 'If you see something private by accident: stop, don’t copy or share it, and tell an adult.', codes: ['5A1', '4A2']
      },
      3: {
        think: ['Forty students, one slow projector and very good questions. Afterwards a girl of about 14 hangs back.', '“I changed one digit in the address of my results page, and someone else’s results came up. Is that hacking?”', 'It’s a real weakness: the site checks that she is logged in but not that the report is hers. She has good instincts. I want to protect the students in those reports, and I want to protect her.'],
        ask: 'What do I advise?',
        options: [['“Stop now, save nothing, note the page and time, and let’s tell your teacher together”', 1, 'It gives the school what it needs to fix the page, and it shows that she acted in good faith.'], ['“Try a few more pages first, so that we can prove to the school how serious this is”', 0, 'One accidental page is enough to report. Opening more is looking at private data without permission, and that can break the law, whatever her reasons.'], ['“Post about it without naming anyone, so that the school has to act quickly”', 0, 'Publicity before a fix tells everyone where the hole is. The students in those reports would pay for it.']],
        after: 'The school takes the page down within the hour. I tell her that curiosity plus permission is a career, and that there are places built for practising. She asks for the list. It’s further down this page.', tip: 'Practise only on systems built for it, or where the owner has given you written permission.', codes: ['8A1', '10A1', '11K2', '8K3'],
        pro: 'Write the report to the school in five sentences: what you saw, where, when, what you did not do, and how to reach you. Leave out any student’s details.'
      }
    }
  },
  {
    id: 'notice', time: '17:25', kind: 'respond', title: 'What do we tell the families?',
    log: ['Call with the school’s survey supplier, 17:05', '', 'CONFIRMED   Parents’ names and phone numbers were viewed', 'CONFIRMED   Marks and medical notes are on another system', 'UNKNOWN     How the intruder got in', 'UNKNOWN     Whether anything was copied', 'NEXT        Supplier will update us at 20:00'],
    real: ['Maybank Singapore’s December 2026 notice gives confirmed numbers and says the investigation is continuing. It also reminds customers never to share passwords, PINs or one-time codes.', 'Maybank notice, read 28 December 2026', 'https://www.maybank2u.com.sg/en/personal/about_us/important-notices/2026/update-temporary-unavailability-maybank2u-online-banking.page'],
    levels: {
      3: {
        think: ['My phone again. A survey supplier that one of our schools uses has had an intruder. Our systems are fine, but our families’ details were on theirs.', 'The principal wants to write to parents tonight, and she wants to say everything is all right. I understand why. I’d love to say it too.', 'But scammers read the news as well. By tomorrow, someone may phone these parents and pretend to be the school. The parents need something they can use.'],
        ask: 'Which message do we send?',
        options: [['“Your child’s data is completely safe. Our experts have checked every system, and there is no cause for concern.”', 0, 'We don’t know that, and it isn’t true for the phone numbers. If we correct it tomorrow, nobody will believe the correction.'], ['Nothing yet. We wait until the supplier finishes its investigation, so that every detail we send is certain', 0, 'That could take weeks. Meanwhile parents can’t protect themselves from a scam call they aren’t expecting.'], ['“Names and phone numbers were viewed, but not marks. We don’t yet know how. Be wary of calls. Next update: 9 pm.”', 1, 'Confirmed facts, honest gaps, one thing to do and a time for the next update. The principal reads it aloud and nods.']],
        after: 'We check the reporting duties with the school’s data protection officer. Then we translate the message, because a warning that people can’t read protects nobody.', tip: 'After a leak, expect scams that quote your real details. A caller who knows your name has proved nothing.', codes: ['11A1', '9A2', '11S1', '12K1'],
        pro: 'It is 9 pm, and the supplier has told you nothing new. Write the update anyway.'
      }
    }
  },
  {
    id: 'mum', time: '19:45', kind: 'teach', title: 'Dinner, and Mum’s phone',
    log: ['HARBOUR BANK: Your account is locked after the attack.', 'Restore it within 30 minutes:', 'harbour-bank-restore.example'],
    real: ['Singapore’s ScamShield Helpline, 1799, runs 24 hours a day. It helps people check for scams and directs victims to their bank.', 'ScamShield Helpline', 'https://www.scamshield.gov.sg/check-for-scams/scamshield-helpline/'],
    levels: {
      1: {
        think: ['I’m home! Mum made soup. But she looks sad.', '“A message said my bank was locked,” she says. “I typed my password. I feel so silly.”', 'Mum is clever and kind. A tricky message can fool anyone.'],
        ask: 'What should I say?',
        options: [['“How could you do that? You know about these messages!”', 0, 'Now she feels worse. Next time she might not tell me.'], ['“Don’t worry. Let’s eat first and fix it tomorrow morning”', 0, 'The soup can wait. The bank needs to know now.'], ['“Thank you for telling me. Let’s call the bank together”', 1, 'Mum smiles. We use the number on the back of her card, and the bank keeps her money safe.']],
        after: 'We fixed it because she told me quickly.', tip: 'If a friend gets tricked, be kind. Say, “It’s not your fault. Let’s tell someone.”', codes: ['3A1', '1A1']
      },
      2: {
        think: ['Home at last, and dinner is ready. Then Mum turns her phone face down. I know that look.', 'She got a message saying her bank account was locked. She opened the link and typed her password. That was ten minutes ago.', 'I fix this for strangers all day. With Mum I have to be just as calm.'],
        ask: 'What do we do first?',
        options: [['Call the bank on the number printed on her card', 1, 'The bank blocks online access while we are on the phone. Speed matters most.'], ['Reply to the message and tell them to stop', 0, 'That tells the scammers that a real person is there. They won’t stop.'], ['Delete the message so that nobody else in the family taps it', 0, 'We’ll need it as evidence. Take a screenshot first, and call the bank before that.']],
        after: 'Next we change the password, starting with any other account that used the same one. Then Mum shows her friends the message so they know. She is a teacher now too.', tip: 'Find your family’s bank number on a card tonight, and save it in your phones with an adult.', codes: ['6S2', '6A2', '4K1']
      },
      3: {
        think: ['19:45. Dinner. The clinic patch went in at 18:30 without a hitch, and I haven’t looked at my phone for eleven minutes. A record.', 'Then Mum says, very lightly, “I think I did something stupid.” A locked-account message, a link, her password and the code that came after it. Ten minutes ago.', 'The code changes things, because someone may be in her account right now. And she isn’t stupid. This message was built to work on a worried person after a frightening headline.'],
        ask: 'What comes first?',
        options: [['Work out exactly how she was fooled, so that it cannot happen again', 0, 'Useful later. Right now it costs minutes, and it sounds like blame.'], ['Change her email password first, because all her other accounts depend on it', 0, 'A good second step. But the money is at risk first, and only the bank can block a transfer.'], ['Ring the bank’s hotline on the number on her card, and ask for a block', 1, 'Blocked in four minutes. The bank checks for transfers and finds none.']],
        after: 'Then we change the password everywhere she reused it, keep a screenshot and make a report. I tell her about the people who don’t say anything until it’s too late. “You told me in ten minutes,” I say. “That’s what saved it.”', tip: 'In Singapore, call your bank first, then report it to the police. If you’re not sure that something is a scam, call 1799 at any hour.', codes: ['8A2', '7K2', '12A1', '7S1'],
        pro: 'Plan a 15-minute session for grandparents at a community club. Choose the one habit you want them to keep, and decide how you’ll check a month later that it stuck.'
      }
    }
  },
  {
    id: 'review', time: '21:30', kind: 'learn', title: 'Before I close the laptop',
    real: ['NIST’s 2025 guidance says lessons should often be shared as soon as they are found, without waiting for recovery to finish.', 'NIST SP 800-61 Revision 3', 'https://csrc.nist.gov/pubs/sp/800/61/r3/final'],
    levels: {
      2: {
        think: ['One last job. I write down what we learned from the night alarm, while I still remember it.', 'I could write “someone forgot to close the air-con account”. But who? And why was it so easy to forget?', 'I want to fix the reason, so it can’t happen again next year.'],
        ask: 'What do I write at the top?',
        options: [['The name of the person who forgot, so that everyone knows what went wrong', 0, 'Then people would hide their mistakes, and we’d find out later and later.'], ['“Closing old accounts was nobody’s job. Now it is Priya’s, every month”', 1, 'It names the gap, a person and a date. That can really change something.'], ['“All fixed. The stranger is locked out, so there is nothing to change”', 0, 'We fixed last night. We haven’t fixed next time.']],
        after: 'I read for twenty minutes about something new. Then the phone goes to Farid, and I go to bed.', tip: 'After a mistake, ask “what made that easy to do?” Then change that thing.', codes: ['4A2', '5A2']
      },
      3: {
        think: ['21:30. Tea, laptop, twenty minutes. I write up last night while it’s fresh, because next week I’ll remember a tidier story than the true one.', 'What worked? The alert, the plan, the paper bookings. What didn’t? An account sat open for 214 days, and none of us knew.', 'It would be easy to name the person who missed it. I missed it too. So what let all of us miss it?'],
        ask: 'What goes at the top of the review?',
        options: [['“The contractor account was left open through human error. Everyone must be more careful”', 0, 'True, and useless. It tells people to be more careful and changes nothing.'], ['“No incident. The intruder was contained within the hour, thanks to a fast response”', 0, 'I’m proud of that. But it hides the part we need to fix.'], ['“Nobody owned contractor accounts. Priya will review them monthly from Friday”', 1, 'A cause, an owner and a date. I send it to the other schools tonight, because they may have the same gap.']],
        after: 'Then twenty minutes for me. Tonight it’s how passkeys fail. Next year it will be something else, because this job never runs out of things to learn. Farid takes the phone. Lights out.', tip: 'Keep a “what I learned” log. One honest line a day beats a perfect notebook that you give up on.', codes: ['12A2', '11K1', '8A2'],
        pro: 'Write a one-page review of the night incident with no names in it. End with three actions, each with an owner and a date.'
      }
    }
  }
];

// Nadia's advice. "start" is keyed by grade band. Links were read on 28 December 2026.
const ADVICE = {
  start: {
    1: { say: 'You can start being a cyber helper today. You don’t need a computer.', steps: ['Ask “how does that work?” a lot.', 'Make a secret code with a friend, and see if someone can crack it.', 'Do puzzles and mazes, and try again when they go wrong.', 'Teach someone at home “stop, leave it, tell”.'] },
    2: { say: 'I started by wanting to know how things work. That’s still my favourite part.', steps: ['Play the CTF challenges on this site, and explain one to a friend.', 'Learn a little coding, such as Scratch. Then change a program to see what breaks.', 'Join your school’s computing or infocomm club, or ask a teacher to help start one.', 'Be your family’s update helper: one device, once a month, with an adult.'] },
    3: { say: 'You don’t have to be a genius or a gamer. Get curious about how ordinary things work, then ask how they could fail.', steps: ['Learn the ground floor first: how networks, operating systems and simple Python programs work.', 'Solve beginner puzzles at <a href="https://cylabacademy.org/learners.html">CyLab Security Academy</a>. It is free and needs no experience.', 'In Singapore, look at the <a href="https://www.csa.gov.sg/our-programmes/talents-skills-development/sg-cyber-talent/sg-cyber-youth/youth-cyber-exploration-programme">Youth Cyber Exploration Programme</a>, a boot camp for secondary, junior college and ITE students. It has a girls-only camp.', 'Write up each puzzle you solve, including where you got stuck.'] },
    4: { say: 'Nobody will ask whether you know everything. They’ll ask how you think, what you tried and whether they can trust you.', steps: ['Get comfortable in Linux with <a href="https://overthewire.org/wargames/bandit/">Bandit</a>, a game for absolute beginners. Then try the <a href="https://cylabacademy.org/learners.html">CyLab Security Academy</a> challenges.', 'Build a practice lab from old or virtual machines that you own, and break only those.', 'In Singapore, the <a href="https://www.csa.gov.sg/our-programmes/talents-skills-development/sg-cyber-talent/sg-cyber-youth/advanced-youth-cyber-exploration-programme">Advanced Youth Cyber Exploration Programme</a> follows on from the first boot camp.', 'Keep a public folder of write-ups, and help with cyber safety in your community. Both show how you work.', 'Compare routes: a diploma, a degree, or a move from another job. Ask people who took each one.'] }
  },
  care: 'Before you join any site or programme, check its age rules and ask a parent or teacher.',
  doors: [['Investigate', 'if you love working out what happened'], ['Build and fix', 'if you like making things that last'], ['Test, with permission', 'if you always ask “what if I tried this?”'], ['Teach and write', 'if you can make hard things clear'], ['Set rules and weigh risks', 'if you care about fairness and the law'], ['Design', 'if you want safe choices to be the easy ones']],
  habits: [['Every week, read one incident report.', 'Ask, “Could that happen here, and would we notice?”'], ['Every week, practise for half an hour.', 'Small and steady beats one heroic weekend.'], ['Every month, teach one person one thing.', 'You find out what you really understand.'], ['Every year, cross out something you believed.', 'Some safety advice from five years ago is wrong now. That’s normal in this field.']]
};
