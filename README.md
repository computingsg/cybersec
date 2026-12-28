# Cyber news pathway

A cybersecurity learning pathway for grades 1 to 12, led by recent news. The site has one toggle with three views that share the same outcomes:

- **Learning pathway:** outcomes for each grade, and a four-step news lesson for each story.
- **CTF game:** 20 simulated capture the flag challenges, five for each grade band.
- **Cyber professional:** a first-person day with Nadia, an incident responder. Students make ten decisions with her, then read her advice on getting started.

Open `index.html` in a browser. There is nothing to install or build.

This is a design draft that has not yet been tried in classrooms.

## Files

| File | What it holds |
| --- | --- |
| `curriculum/k12-news-led-cybersecurity-pathway.md` | The full pathway, research and sources |
| `outcomes.js` | The 73 learning outcomes |
| `stories.js` | News stories, mapped to grade bands and outcomes |
| `challenges.js` | CTF challenges |
| `day.js` | Nadia’s day and her advice, told at three reading levels |
| `curriculum/life-as-a-cybersecurity-professional.md` | Plan and teacher guide for Nadia’s day |
| `app.js`, `style.css`, `index.html` | The site |

## Add a news story

1. Copy a block in `stories.js` and give it a new `id`.
2. Write only confirmed facts in `known`, and put open questions in `unknown`.
3. For each suitable grade band, add a question, a task and outcome codes.
4. Set `read` to the date you checked the source.

## Limits

- Progress is saved only in each student's browser. There are no accounts and no class scoreboard.
- Challenge answers can be found in the page's code, so use the game for practice and not for graded tests.
- All messages, logs and accounts in the challenges and in Nadia’s day are invented. So are Nadia, her team and the organisations they protect.
