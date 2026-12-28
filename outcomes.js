// Learning outcomes. A code such as 5K2 means grade 5, knowledge, outcome 2.
// Keep in step with curriculum/k12-news-led-cybersecurity-pathway.md
const GRADES = {
  "1": {
    "A": [
      "Tell a trusted adult when something on a screen feels wrong, without fear of blame.",
      "Treat other people’s devices and accounts as theirs. Ask before you use them."
    ],
    "K": [
      "Name things that are private, and who may know them.",
      "Say why a password is like a key."
    ],
    "S": [
      "Act out “stop, leave it, tell”.",
      "Log in to your own account and log out."
    ],
    "apply": "Retell a story with picture cards and point to who helped."
  },
  "2": {
    "A": [
      "Pause before tapping, and see pausing as a strength.",
      "Ask before sharing a photo or fact about someone else."
    ],
    "K": [
      "Know that people and messages online may not be what they seem.",
      "Know that apps, games and toys can store what you say or type."
    ],
    "S": [
      "Sort information into share, ask first and keep private.",
      "Spot two warning signs in a message, such as hurry or secrets."
    ],
    "apply": "Decide what a toy or app in a story should not be told."
  },
  "3": {
    "A": [
      "Be kind to someone who was tricked.",
      "Accept that locks and checks take time because they protect people."
    ],
    "K": [
      "Give examples of proving who you are: something you know, have or are.",
      "Know that banks, hospitals and schools keep facts about us on computers. People work to keep them safe."
    ],
    "S": [
      "Make a long passphrase you can remember, and keep it private.",
      "Check a message another way, such as asking an adult to call."
    ],
    "apply": "Make a class poster with one safe action from a story."
  },
  "4": {
    "A": [
      "Stop and question a surprising message or headline before you believe it or pass it on.",
      "Own up to a mistake quickly, because early reporting limits harm."
    ],
    "K": [
      "Describe common tricks such as phishing, fake prizes and impersonation, and how AI can make them convincing.",
      "Explain why every account needs a different password."
    ],
    "S": [
      "Check a sender, link or request through an official channel.",
      "Find the claim, source and date in a news story."
    ],
    "apply": "Sort a story into facts, claims and unknowns."
  },
  "5": {
    "A": [
      "Use other people’s accounts and data only with permission.",
      "Keep safe habits when nobody is checking, and update them when advice changes."
    ],
    "K": [
      "Explain what a second login step adds.",
      "Explain what a data breach is, and how leaked details make scams more believable."
    ],
    "S": [
      "With an adult, turn on two-step login and review app permissions.",
      "Use a simple cipher and explain what encryption protects."
    ],
    "apply": "List what a scammer could do with the details leaked in a story."
  },
  "6": {
    "A": [
      "Weigh what is easy against what is safe.",
      "Help younger children and older relatives, and do it with respect."
    ],
    "K": [
      "Describe how a device, an app and a company’s server are joined, and where someone could see the data.",
      "Explain why data should stay secret, stay correct and be there when needed. Give everyday examples."
    ],
    "S": [
      "Back up and restore a file, and install an update.",
      "Follow a plan for a suspected scam: stop, secure the account, save evidence, report."
    ],
    "apply": "Write a one-page advice card for a family member."
  },
  "7": {
    "A": [
      "Hold back judgement until facts are confirmed.",
      "Take responsibility for your digital footprint and for data about others."
    ],
    "K": [
      "Explain how scammers use urgency, authority, fear and reward, and how AI scales this.",
      "Compare passwords, one-time codes and passkeys, and how each can fail."
    ],
    "S": [
      "Analyse a suspicious message and record its warning signs.",
      "Compare two reports of one incident, noting source and time."
    ],
    "apply": "Write a 150-word brief: confirmed, claimed, unknown."
  },
  "8": {
    "A": [
      "Stay curious about how systems work while staying within permission and the law.",
      "Challenge victim-blaming, and look past “human error” for causes."
    ],
    "K": [
      "Explain how data travels, and what encryption, firewalls and updates each do.",
      "Explain how malware, including password stealers and ransomware, gets in and what it does.",
      "State the main local laws on unauthorised access and personal data."
    ],
    "S": [
      "Audit your own accounts and devices and fix the three weakest points.",
      "Draw how data flows through a service and mark where it is exposed."
    ],
    "apply": "Draw the data journey in a story and mark the weak points."
  },
  "9": {
    "A": [
      "Persist with unclear evidence and change your mind when it changes.",
      "Ask who is harmed most and who finds it hardest to recover."
    ],
    "K": [
      "Classify attackers by motive, method and target.",
      "Explain weaknesses such as poor access control and insecure suppliers, and why defences are layered."
    ],
    "S": [
      "Build a simple threat model: assets, threats, weaknesses, safeguards.",
      "Investigate a fictional case from prepared logs and write a timeline."
    ],
    "apply": "Threat-model a fictional organisation like the one in a story."
  },
  "10": {
    "A": [
      "Use security knowledge only when authorised, and disclose weaknesses responsibly.",
      "Handle evidence and personal data with professional care."
    ],
    "K": [
      "Explain risk as likelihood and impact, and controls that prevent, detect and respond.",
      "Explain encryption, hashing and digital signatures in logins and payments."
    ],
    "S": [
      "Test a purpose-built practice system with written permission and report the findings.",
      "Analyse sample logs in a spreadsheet or code to find unusual activity."
    ],
    "apply": "Rate the risks in a story and propose one control of each type."
  },
  "11": {
    "A": [
      "State how confident you are and what you do not know.",
      "Weigh security against access, privacy, cost and inclusion."
    ],
    "K": [
      "Explain the incident response cycle and the roles of the organisation, regulator, police and national cyber agency.",
      "Explain common web and cloud weaknesses, such as broken access control, misused sessions and unpatched software, and how to reduce them."
    ],
    "S": [
      "Run a tabletop exercise and draft the public notice.",
      "Choose controls for an organisation on a fixed budget and justify them."
    ],
    "apply": "Role-play the first 48 hours of an incident."
  },
  "12": {
    "A": [
      "Contribute to protecting your community.",
      "Commit to learning as threats change."
    ],
    "K": [
      "Evaluate laws and duties: who must notify, who should bear losses.",
      "Evaluate new risks and defences, including AI agents and post-quantum cryptography."
    ],
    "S": [
      "Write an evidence-based incident analysis or policy brief from several sources.",
      "Design, run and evaluate a cyber safety project for a real audience."
    ],
    "apply": "Brief a decision-maker on what should change."
  }
};
