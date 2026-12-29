// News stories. To add one, copy a block, change the facts and link, and set "read" to the date you checked them.
// "bands" maps each grade band (1 = grades 1-3, 2 = 4-6, 3 = 7-9, 4 = 10-12) to a task and its outcome codes.
// "also" is an optional second source, for tasks that compare two reports.
// "practice" is an optional list of practice.js ids that go with the story. The lesson offers the ones for its grade band.
// "versus" is an optional comparison with another kind of organisation: a title, three column heads and rows. Grades 1-3 do not see it.
// Leave a band out when the story does not suit that age.
const STORIES = [
  {
    id: 'ihh', title: 'Hospital group restricts its websites', when: 'December 2026', read: '29 December 2026',
    url: 'https://www.malaymail.com/news/singapore/2026/12/29/ihh-healthcare-restricts-access-to-four-singapore-hospital-websites-as-cybersecurity-precaution/248852', source: 'Malay Mail report, corrected version',
    also: { url: 'https://sg.news.yahoo.com/gleneagles-mount-elizabeth-parkway-east-050608386.html', source: 'an earlier report on Yahoo News' },
    simple: 'A group that runs hospitals found that someone had looked at messages people typed on some of its websites. It closed some web pages to keep them safe. Doctors and nurses are still looking after people.',
    known: ['On 29 December, IHH Healthcare said that a security review had found unauthorised access to some of its group’s websites.', 'The access involved some information that people had typed into contact and feedback forms, and details of the company and its doctors that were already public.', 'The websites of Gleneagles, Mount Elizabeth, Mount Elizabeth Novena and Parkway East hospitals were restricted as a precaution. The group says these four were not breached.', 'Online booking, enquiries and feedback have been disrupted since 25 December. The group says care at its hospitals and clinics continues as normal.', 'It says it will never ask for passwords, one-time passwords or bank login details.'],
    unknown: ['How many people are affected', 'Which websites were accessed, and how', 'Who did it', 'When online booking will return'],
    versus: { title: 'Why a hospital is different from a bank', head: ['', 'A bank', 'A hospital'], rows: [
      ['What people could lose', 'Mostly money and privacy', 'Privacy, and care at the time they need it'],
      ['Putting it right', 'A bank can pay money back and replace a card', 'Nobody can make a health record secret again, or give back lost treatment time'],
      ['Switching off', 'It can close online banking for a while', 'Care cannot stop, so staff need paper, phones and spare systems'],
      ['Who gets in', 'It can refuse and make you wait', 'In an emergency, staff must see a record at once, so checks also come afterwards'],
      ['What a scammer may send', '“Restore your account”', '“About your appointment” or “pay this hospital bill”']
    ] },
    practice: ['p-3k2', 'p-5k2', 'p-9a2', 'p-11a2'],
    bands: {
      1: { ask: 'The web page is closed. How can people still get help from the hospital?', make: 'Act out a hospital day when the computers are resting. Use paper, voices and a phone to help a teddy bear see the doctor.', codes: ['3A2', '3K2', '1K1'] },
      2: { ask: 'What still works when a hospital’s website is closed, and what does not?', make: 'Make a two-column chart: “needs the website” and “works without it”. Then write a safe way to change an appointment, using a phone number you already had.', codes: ['6K2', '4S1', '5K2'] },
      3: { ask: 'Does “the website is down” mean “the website was breached”?', make: 'Compare the two reports. The Malay Mail one carries a correction. Write what each headline makes you believe, then a fair headline of your own.', codes: ['7A1', '7S2', '9A2'] },
      4: { ask: 'How should a hospital’s plan differ from a bank’s?', make: 'Run a tabletop exercise twice, for a bank and for a hospital that each lose their systems for two days. Compare what you would switch off, who you would tell first and what could never be put right.', codes: ['11A2', '11K1', '11S1', '10K1'] }
    }
  },
  {
    id: 'maybank', title: 'Maybank Singapore cyberattack', when: 'December 2026', read: '29 December 2026',
    url: 'https://www.maybank2u.com.sg/en/personal/about_us/important-notices/2026/update-temporary-unavailability-maybank2u-online-banking.page', source: 'Maybank notice',
    simple: 'Some people’s bank accounts were used without their permission. The bank closed its website while helpers find out what happened. The bank says it will pay people back.',
    known: ['Unusual activity was detected on 24 December, and web banking has been restricted since 25 December.', 'About 1,160 customers had unauthorised activity. Of these, 138 had transfers totalling S$227,000.', 'The bank says it will reimburse customers who had unauthorised transfers.', 'The bank warned of scam messages that offer to restore access.'],
    unknown: ['How the accounts were accessed', 'Who did it', 'Whether money was recovered'],
    bands: {
      1: { ask: 'Who is helping?', make: 'Match the helpers (bank staff, police, cyber experts) to what they do. Then act out telling an adult about a strange message.', codes: ['1A1', '3K2', '3S2'] },
      2: { ask: 'What might scammers send next?', make: 'Sort the facts into confirmed and unknown. Then check a “restore your account” message against the bank’s official contact details.', codes: ['4A1', '6K2', '4S1'] },
      3: { ask: 'What failed, and do we know why?', make: 'Compare the bank’s notice with a news report. Draw three possible causes, and list the evidence that would support or rule out each one.', codes: ['7A1', '9K2', '7S2'] },
      4: { ask: 'What should change?', make: 'Role-play the bank, regulator, police and customers over the first 48 hours. Draft a public notice, then debate who should bear losses.', codes: ['11A1', '11K1', '12K1', '11S1'] }
    }
  },
  {
    id: 'blackboard', title: 'Blackboard learning platform goes offline', when: 'December 2026', read: '29 December 2026',
    url: 'https://www.blackboard.com/outage-updates', source: 'Blackboard notice',
    also: { url: 'https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026', source: 'CASRAI report, 27 December' },
    simple: 'A website that many students use for lessons was switched off to keep it safe. The company found a problem with how people sign in, and most schools can use the site again.',
    known: ['The platform was taken offline worldwide on 26 December as a precaution.', 'Blackboard says a sign-in configuration problem let someone into a limited number of customers’ systems without permission.', 'It says data was accessed without permission at those customers, and not at others.', 'On 27 December it expected to restore the service in 24 to 36 hours. On 28 December it said everyone was back except the small number of affected customers.', 'Some universities set up temporary copies of course material.'],
    unknown: ['Who got in', 'Which data was accessed', 'How many institutions were affected'],
    bands: {
      2: { ask: 'What would you still have if your school platform vanished today?', make: 'List your three most important school files, back one up, then restore it to prove the backup works.', codes: ['6A1', '6K2', '6S1'] },
      3: { ask: 'Who is harmed most when a shared service stops?', make: 'Compare two reports of the outage. Note what each one confirms, and when it was updated.', codes: ['9A2', '9K2', '7S2'] },
      4: { ask: 'Was switching everything off the right call?', make: 'Run a tabletop exercise for a school that loses its platform a week before exams, and draft the message to families.', codes: ['11A2', '11K1', '11S1'] }
    }
  },
  {
    id: 'pools', title: 'Singapore Pools customer data leak', when: 'December 2026', read: '29 December 2026',
    url: 'https://sg.news.yahoo.com/singapore-pools-becomes-latest-victim-103000959.html', source: 'Yahoo News Singapore report',
    also: { url: 'https://theedgemalaysia.com/node/831343', source: 'The Edge Malaysia report' },
    simple: '',
    known: ['Singapore Pools, a lottery company, found the incident on 26 December and announced it on 29 December.', 'Someone without permission accessed the data of about 494,000 people in a system that checks customers’ identities.', 'The data included names, ID numbers, home addresses, dates of birth and nationalities, and about 500 supporting documents.', 'Customers who signed up with Singpass, the national digital identity, were not affected.', 'The company says it found no evidence that betting accounts, passwords or balances were compromised.', 'It said it would tell affected customers by email only, and would not phone, send an SMS or ask for personal information.'],
    unknown: ['How the system was entered', 'Who did it', 'Whether the data has been misused'],
    bands: {
      2: { ask: 'A caller knows your birthday. What does that prove?', make: 'Give everyone a made-up character card with a birth month. One person plays the scammer and guesses a single month for the whole class. Count the lucky hits, compare them with 1 in 12, then try again with a “leaked” list.', codes: ['4A1', '5K2', '4S1'] },
      3: { ask: 'Which is easier to guess: a birthday or a random number?', make: 'Compare the two reports and note what each one confirms. Then work out the chance of guessing a four-digit PIN in three tries: first if it was picked at random, then if it is a birthday on a leaked list.', codes: ['7A1', '9K2', '7S2'] },
      4: { ask: 'After a leak, an alarm flags a login. How sure can we be that it is a thief?', make: 'In a spreadsheet, model 10,000 logins of which 20 are by thieves. Work out what share of alarms are real, then change one number at a time. Write three sentences of advice to the company, and say how confident you are.', codes: ['11A1', '10K1', '10S2'] }
    }
  },
  {
    id: 'nhg', title: 'NHG Health data breach', when: 'December 2026', read: '29 December 2026',
    url: 'https://www.asiaone.com/singapore/nhg-data-breach', source: 'AsiaOne report',
    simple: 'Someone looked at a list of people’s names and phone numbers kept by a health group. Doctors’ notes were kept somewhere else and were not seen.',
    known: ['Personal details of about 1.1 million people were accessed in a customer system.', 'The system was entered three times in August and September 2026. This was found on 22 December.', 'The details included names, contact details, ID numbers, age and administrative codes for chronic diseases.', 'Patient medical records and bank details were held separately and were not accessed.', 'Early findings point to a weakness linked to a vendor’s survey service and a misused session key.', 'Investigators have reported no evidence so far that data was changed or taken out.'],
    unknown: ['Who was responsible', 'Whether the data has been misused'],
    bands: {
      1: { ask: 'What is private?', make: 'Sort picture cards into share, ask first and keep private.', codes: ['2A2', '1K1', '2S1'] },
      2: { ask: 'How could leaked details make a scam more believable?', make: 'List what a scammer could write using only the leaked details. Then list the signs that would still give it away.', codes: ['4A1', '5K2', '4S1'] },
      3: { ask: 'Where did the data travel?', make: 'Draw the journey from patient to clinic to outside supplier. Mark each place where the data is exposed.', codes: ['9A2', '9K2', '8S2'] },
      4: { ask: 'What data did the supplier really need?', make: 'Rate the risks of using an outside supplier, and justify three controls on a fixed budget.', codes: ['10A2', '11K2', '11S2'] }
    }
  },
  {
    id: 'alert', title: 'Singapore raises its cyber alert level', when: 'December 2026', read: '29 December 2026',
    url: 'https://www.csa.gov.sg/news-events/press-releases/open-letter-from-the-commissioner-of-cybersecurity-to-leaders-of-organisations-in-singapore-on-the-cyber-threat/', source: 'Cyber Security Agency letter',
    simple: 'The people who look after Singapore’s computers asked everyone to be extra careful.',
    known: ['The alert level was raised on 23 December after a surge in incidents.', 'Many incidents came from preventable weaknesses such as unpatched software and weak access controls.', 'The agency says AI has made attacks faster and cheaper.'],
    unknown: ['How long the raised level will last'],
    bands: {
      2: { ask: 'Which safe habit can you update today?', make: 'Install one update with an adult, then teach a family member how to do it.', codes: ['5A2', '6A2', '6S1'] },
      3: { ask: 'Why do known weaknesses stay open?', make: 'Threat-model a small fictional shop: assets, threats, weaknesses, safeguards.', codes: ['8A2', '9K2', '9S1'] },
      4: { ask: 'What should a leader fix first?', make: 'Turn the letter’s advice into a one-page plan for a school, with controls that prevent, detect and respond.', codes: ['12A1', '10K1', '11S2'] }
    }
  },
  {
    id: 'vaud', title: 'Teenager suspected in Swiss school platform intrusion', when: 'October 2026', read: '29 December 2026',
    url: 'https://www.vd.ch/actualites/actualite/news/26762-intrusion-dans-la-plateforme-de-support-informatique-de-lenseignement-postobligatoire-un-mineur-interpelle', source: 'Canton of Vaud (in French)',
    simple: '',
    known: ['A support platform serving about 38,000 students and 3,500 teachers was accessed without permission.', 'Police questioned a 16-year-old suspect and seized his computer equipment.', 'The juvenile court is handling the case.'],
    unknown: ['Whether data was passed to anyone else', 'What the court will decide'],
    bands: {
      3: { ask: 'Where is the line between curious and criminal?', make: 'Sort ten actions into allowed, allowed with permission and never. Check your answers against your local law.', codes: ['8A1', '8K3', '9K1'] },
      4: { ask: 'What should you do if you find a weakness by accident?', make: 'Write a responsible disclosure message to a fictional school, and explain what you would not do.', codes: ['10A1', '12K1', '10S1'] }
    }
  },
  {
    id: 'bandai', title: 'Teenager arrested over an anime streaming attack', when: 'July 2026', read: '29 December 2026',
    url: 'https://www.tokyoreporter.com/japan-news/saitama-boy-15-used-chatgpt-to-hack-bandai-anime-streaming-site-force-46000-unsubscriptions/', source: 'Tokyo Reporter',
    simple: '',
    known: ['Tokyo police arrested a 15-year-old over 46,812 cancelled memberships.', 'He allegedly used ChatGPT to build the program.', 'The service was suspended for a time.'],
    unknown: ['The final legal outcome'],
    bands: {
      3: { ask: 'Does using an AI tool change who is responsible?', make: 'Classify the case by motive, method and target. Then compare two reports and note where they differ.', codes: ['8A1', '9K1', '7S2'] },
      4: { ask: 'How should AI companies and schools respond?', make: 'Write a short policy brief with two options and the trade-offs of each.', codes: ['11A2', '12K2', '12S1'] }
    }
  },
  {
    id: 'roblox', title: '610,000 stolen Roblox accounts', when: 'April 2026', read: '29 December 2026',
    url: 'https://www.bleepingcomputer.com/news/security/hackers-arrested-for-hijacking-and-selling-610-000-roblox-accounts/amp/', source: 'BleepingComputer report',
    simple: 'Some players downloaded a pretend game helper. It secretly copied their passwords.',
    known: ['Ukrainian police arrested three people over more than 610,000 hijacked accounts.', 'Password-stealing malware was disguised as a tool to improve the game.', 'Accounts were sorted by value and sold.'],
    unknown: ['Whether others were involved', 'Everyone who was affected'],
    bands: {
      1: { ask: 'Who should you ask before you download something?', make: 'Act out finding a “free game helper”: stop, leave it, tell.', codes: ['2A1', '1K2', '1S1'] },
      2: { ask: 'What opens if one password is stolen?', make: 'Check, with an adult, that your game and email passwords are different. Turn on two-step login.', codes: ['6A1', '4K2', '5S1'] },
      3: { ask: 'Was the game company breached, or were players’ devices infected?', make: 'Compare a headline with the police account. Then audit your own accounts and fix the three weakest points.', codes: ['7A1', '8K2', '8S1'] }
    }
  },
  {
    id: 'bondu', title: 'AI plush toy exposes children’s chats', when: 'February 2026', read: '29 December 2026',
    url: 'https://www.malwarebytes.com/blog/news/2026/02/an-ai-plush-toy-exposed-thousands-of-private-chats-with-children', source: 'Malwarebytes report',
    simple: 'A talking toy saved what children said to it. Strangers could have read it. Two researchers told the company, and the company fixed it.',
    known: ['About 50,000 chat transcripts could be read by anyone with a Google account.', 'They included names, birth dates and family details.', 'The company took the page offline within minutes of being told, then added login checks.', 'The company says it saw no evidence that anyone else looked.'],
    unknown: ['Whether anyone else read the chats'],
    bands: {
      1: { ask: 'What should you not tell a toy?', make: 'Draw a talking toy with two speech bubbles: one thing that is fine to say, and one thing to keep private.', codes: ['2A2', '2K2', '2S1'] },
      2: { ask: 'Where do the toy’s words go?', make: 'Draw the path from toy to app to company server, and mark where someone could look.', codes: ['6A1', '6K1', '5S1'] },
      3: { ask: 'Who should have checked this?', make: 'Draw the data flow and write three questions a parent should ask before buying a connected toy.', codes: ['7A2', '9K2', '8S2'] }
    }
  },
  {
    id: 'scams', title: 'Singapore scam figures', when: 'First half of 2026', read: '29 December 2026',
    url: 'https://www.police.gov.sg/docs/spf/SPF/Media-Room/Statistics/Mid-Year-Scam-and-Cybercrime-Brief-2026/Mid-Year-Scam-and-Cybercrime-Brief-2026.pdf', source: 'Singapore Police Force brief',
    simple: 'Some people send tricky messages to take money. Being tricked can happen to anyone, and telling someone quickly helps.',
    known: ['There were 16,821 scam cases, with losses of about S$410.6 million.', 'People aged 19 and below were 6.6% of victims.', 'Their top scam types were e-commerce, phishing and job scams.'],
    unknown: ['How many cases were never reported'],
    bands: {
      1: { ask: 'How can we be kind to someone who was tricked?', make: 'Practise two kind sentences to say to a friend who was tricked.', codes: ['3A1', '2K1', '2S2'] },
      2: { ask: 'What would you tell an older relative?', make: 'Write a one-page advice card with one warning sign, one check and one number to call.', codes: ['6A2', '4K1', '6S2'] },
      3: { ask: 'Which feelings do scammers use?', make: 'Collect three teacher-approved scam messages. Label the urgency, authority, fear or reward in each.', codes: ['8A2', '7K1', '7S1'] },
      4: { ask: 'What would lower these numbers?', make: 'Design a campaign for one age group, run it, and measure what changed.', codes: ['12A1', '10K1', '12S2'] }
    }
  }
];
