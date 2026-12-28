# Cyber news pathway

A cybersecurity learning pathway for grades 1 to 12, led by recent news. The site has one toggle with three views that share the same outcomes:

- **Learning pathway:** outcomes for each grade, and a four-step news lesson for each story.
- **CTF game:** 20 simulated capture the flag challenges, five for each grade band.
- **Cyber professional:** Nadia, a student, imagines one day in her future job as an incident responder. Students make up to ten decisions with her, then read her advice on getting started.

Nadia leads the whole site. She grows up with the chosen grade, from grade 1 to grade 12.

Open `index.html` in a browser. There is nothing to install or build.

This is a design draft that has not yet been tried in classrooms.

## Files

| File | What it holds |
| --- | --- |
| `curriculum/k12-news-led-cybersecurity-pathway.md` | The full pathway, research and sources |
| `outcomes.js` | The 73 learning outcomes |
| `stories.js` | News stories, mapped to grade bands and outcomes |
| `challenges.js` | CTF challenges |
| `practice.js` | Ten short activities for outcomes that the CTF game and Nadia’s day do not cover |
| `day.js` | Nadia’s introduction for each grade, her imagined day and her advice |
| `images/` | Nadia’s 12 portraits (`nadia-1.webp` to `nadia-12.webp`), small faces for the grade buttons, and one photograph for each scene, named by its `id` in `day.js` |
| `images/preview.jpg`, `favicon.*`, `apple-touch-icon.png` | Link preview picture for chat apps, and the site icon |
| `curriculum/life-as-a-cybersecurity-professional.md` | Plan and teacher guide for Nadia’s day |
| `app.js`, `style.css`, `index.html` | The site |

## Add a news story

1. Copy a block in `stories.js` and give it a new `id`.
2. Write only confirmed facts in `known`, and put open questions in `unknown`.
3. For each suitable grade band, add a question, a task and outcome codes.
4. Set `read` to the date you checked the source.

## How outcomes are ticked

An outcome is ticked only when the learner has finished every activity linked to it. There is no manual tick. Activities are linked by the outcome codes in `challenges.js`, `practice.js` and `day.js`. News lessons happen in class, so the site cannot detect them and they do not count.

If you add an outcome, link at least one activity to it, or it can never be ticked. If you link a new activity to an outcome, learners who had completed it will need to do the new activity too.

## Limits

- A tick shows that the learner finished the simulated activities. It does not prove a real-world skill, such as setting up two-step login on their own account.

- Progress is saved only in each student's browser. There are no accounts and no class scoreboard.
- Challenge answers can be found in the page's code, so use the game for practice and not for graded tests.
- All messages, logs and accounts in the challenges and in Nadia’s day are invented. So are Nadia, her team and the organisations they protect.
- Nadia is not a real child. Her portraits and the photographs of places and objects were made with AI (Google Nano Banana).
