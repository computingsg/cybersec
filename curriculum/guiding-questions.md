# Guiding learners with questions

How the site helps a stuck learner to think, without handing over the answer. This is a release candidate.

## Where the idea comes from

In November 2026 Jane Street published [socratic-tutor](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md), a set of instructions that turns an AI assistant into a tutor. It is free to reuse under the [MIT licence](https://github.com/janestreet/agent_skills/blob/master/LICENSE.md). We used its method and wrote our own words.

The skill is written for someone who asks an AI to teach them a subject to mastery. Our learners are 6 to 18 years old, and this site has no AI and no server. So we wrote the questions in advance, and the site picks one according to what the learner did.

## What we kept and what we changed

| In the skill | On this site |
| --- | --- |
| Ask one question, then wait | Kept. One question shows at a time. |
| After a wrong answer, ask a narrower question that exposes the mistake | Kept. The question is about the learner's own choice, such as the exact login they picked. |
| Explain directly after two or three failed tries, then test the idea from a new angle | Kept. Grades 1–3 get the explanation after two tries, and grades 4–12 after three. A question in a new setting follows the activity. |
| “Just tell me” skips the questions | Kept as a button. Grades 1–3 see it at once. Others see it after one try. It costs nothing. |
| Review earlier ideas without warning | Changed. A learner who returns to an activity first answers one question from memory. |
| Teach the idea back | Changed. The learner explains it to a person, because the site cannot judge free speech or writing. |
| Diagnose with three to five questions first | Left out. The first answer to the activity shows where the learner is. |
| Levels from 0 to 5 | Left out. The site already has Practised, Stronger and Strongest. The new questions do not affect them. |
| Avoid praise and challenge the learner's answers | Softened. Replies are warm and specific, and say what was sound about the thinking. |

## Where questions are used, and where they are not

Questions work when the learner can reason their way to the answer from what is on the screen. They are a poor fit when a child needs a rule at once, or a fact they could not work out.

**35 activities use guiding questions:**

- Grades 1–3: Know it, have it, are it; What can the toy hear?; Spot the warning signs; Build a passphrase.
- Grades 4–6: all five CTF challenges; The second lock; Does the app need that?; Secret, correct, available.
- Grades 7–9: all five CTF challenges; Three protectors; In, then what?; Audit Kai's accounts; Read the case file; Model the canteen stall.
- Grades 10–12: all ten CTF challenges; Which tool does the job?; Weigh the sources; Plan a project that works.

**10 activities keep a direct hint:**

| Activity | Why |
| --- | --- |
| Stop, leave it, tell | A safety rule. A child in trouble should act on it, not debate it. |
| Whose is it?; May I share this?; Your post, their data | Rules about consent. The answer is always to ask first. |
| Test with permission | A legal line that is not open to discovery. |
| Log in, log out; Who helps the bank?; Follow the photo | A routine and a set of facts. |
| Which law? | Facts of law that a student cannot work out. |
| Worth the wait | A short sorting task for the youngest, where a direct hint is quicker. |

Nadia's day is unchanged. She already thinks aloud after each choice.

In the Play lab, the first “I’m stuck” nudge is a question in 19 of the 20 simulations. The second nudge is still a plain direction, and the third tap still shows how it is done.

## What the evidence says

- In a study of nearly 1,000 high school mathematics students, those who practised with an ordinary AI chat later scored [17% worse in an exam without it](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education). Those whose AI gave hints in place of answers scored about the same as students with no AI. So guiding hints avoided the harm, but did not raise exam scores.
- For complex tasks that are new to a learner, [more guidance is expected to help](https://www.cambridge.org/core/product/309693C5A83EB7485D536B5A2408B22B/core-reader), while simpler tasks suit learners producing their own answers. That is why the direct explanation is never far away, above all for the youngest.
- One [small test of the skill itself](https://agentcraft.dev/en/blog/jane-street-agent-skills-socratic-tutor-test-2026-11/) found that it brought out hidden mistakes that a plain lesson missed. The learner in that test was simulated, so it says little about children.

## For teachers

Use the same moves aloud:

1. Ask about the learner's own answer: “You chose this one. What makes you think so?”
2. If they are stuck, ask something smaller.
3. After two or three tries, explain it plainly.
4. Change the setting and ask again.
5. Have them teach it to someone else.

If a child describes something that has really happened to them, stop asking teaching questions. Listen, and follow your school's safeguarding steps.

## Add questions to an activity

Add an entry to `coach.js` under the activity's `id`. The top of that file explains each part. Keep each question about one thing, and make every reply to a weak choice another question.
