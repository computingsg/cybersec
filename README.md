# Cyber news pathway

A cybersecurity learning pathway for grades 1 to 12, led by recent news. The site has one toggle with five views that share the same outcomes:

- **Play lab:** where every learner starts. Five big questions, each with one small simulation for each grade band, 20 in all.
- **Learning pathway:** outcomes for each grade, and a four-step news lesson for each story.
- **CTF game:** 25 simulated capture the flag challenges: five for each grade band, and five more for grade 12.
- **Cyber professional:** Nadia, a student, imagines one day in her future job as an incident responder. Students make up to ten decisions with her, then read her advice on getting started.
- **My portfolio:** the outcomes and the student's own explanations, saved as a file that the student keeps.

Learners pick their own grade once. All five views then stay on that grade and suggest one next step. Other grades are folded away under “Other grades” and “Explore flags for other grades”. Exploring one never changes the learner's own grade, and a button leads back.

Nadia leads the whole site. She grows up with the chosen grade, from grade 1 to grade 12.

Open `index.html` in a browser. There is nothing to install or build.

This is a release candidate.

## Files

| File | What it holds |
| --- | --- |
| `curriculum/k12-news-led-cybersecurity-pathway.md` | The full pathway, research and sources |
| `outcomes.js` | The 73 learning outcomes |
| `stories.js` | News stories, mapped to grade bands and outcomes |
| `challenges.js` | CTF challenges. Add `grade` to one to give it a row for that grade alone. A typed answer is stored as a hash, and `alt` lists the hashes of other forms that are also accepted |
| `practice.js` | Twenty-four short activities for outcomes that the CTF game does not cover, or that would rest on one scene in Nadia’s day |
| `coach.js` | Guiding questions for learners who are stuck. `curriculum/guiding-questions.md` explains the method, its source and how to add more |
| `day.js` | Nadia’s introduction for each grade, her imagined day and her advice |
| `images/` | Nadia’s 12 portraits (`nadia-1.webp` to `nadia-12.webp`), small faces for the grade buttons, and one photograph for each scene, named by its `id` in `day.js` |
| `images/preview.jpg`, `favicon.*`, `apple-touch-icon.png` | Link preview picture for chat apps, and the site icon |
| `curriculum/life-as-a-cybersecurity-professional.md` | Plan and teacher guide for Nadia’s day |
| `play.js` | The 20 simulations and the plain meanings of technical words |
| `chance.js` | Three simulations about probability and randomness, for grades 4 to 12. `story` names the news story that they belong to |
| `curriculum/play-lab.md` | Why the Play lab works the way it does, with sources and notes for teachers |
| `folio.js` | The portfolio file: how it is written, checked, read back and joined with other work |
| `app.js`, `style.css`, `index.html` | The site |
| `fonts/` | The Barlow typeface, served from here so that no font service is contacted |
| `LICENSE.md`, `LICENSE-CODE.txt` | The licences: CC BY-NC-SA 4.0 for text and pictures, MIT for code |
| `guide/` | The teachers’ guide: a web book (`index.html`) and a print book (`teachers-guide.pdf`), both made by `build.js` |

## Add a news story

1. Copy a block in `stories.js` and give it a new `id`.
2. Write only confirmed facts in `known`, and put open questions in `unknown`.
3. For each suitable grade band, add a question, a task and outcome codes.
4. Set `read` to the date you checked the source.
5. If a task compares two reports, add the second one as `also`.
6. To set the story beside another kind of organisation, such as a hospital beside a bank, add `versus`. To offer practice activities with the lesson, list their ids in `practice`.

The site first offers a story that builds a skill of the learner’s grade, then one that builds any of its outcomes. The other stories for the band stay in the list.

## How outcomes and activities are linked

The outcome codes in `challenges.js`, `practice.js` and `day.js` make the links. Each outcome lists its activities, and each activity shows the outcomes it builds towards.

- **Progress:** an outcome fills up as its activities are finished.
- **Practised:** the outcome is ticked only when every linked activity is finished. There is no manual tick.
- **Scenes in Nadia’s day:** a scene is finished when the learner’s first choice in a visit is the sound one. After any other choice the learner reads why and tries again.
- **Stronger, then strongest:** the learner finishes any linked activity again on a later day, then again on another later day. Practice on the same day does not count, because recalling something after a gap is what strengthens it.

News lessons happen in class, so the site cannot detect them and they do not count.

If you add an outcome, link at least one activity to it, or it can never be ticked. If you link a new activity to an outcome, learners who had completed it will need to do the new activity too.

Simulations in the Play lab, and those in `chance.js`, are warm-ups. They never tick an outcome and are not needed for one. Their `codes` only show what they prepare a learner for.

## Explain a technical word

Add it to `WORDS` in `play.js`, with a plain meaning and a comparison. The site then underlines its first use in each passage, and a tap explains it. In a script, use `gloss(text)` in place of `esc(text)` to turn this on. Never use it inside a button.

## Change the teachers’ guide

Edit `guide/book.md` for the chapters, or `guide/activities.js` for the notes on each activity. Then run `node guide/build.js`. It makes the web book and the PDF again. It needs Node with Playwright, and Python with `pypdf` and `segno` (`pip install pypdf segno`).

- Do not edit `guide/index.html`. The next build replaces it.
- Tasks, answers, outcomes, words, stories and guiding questions come from the site’s own files. Run the build again after you change any of those.
- A new activity needs notes in `activities.js`. The build stops if they are missing, or if a typed answer does not match the site.
- If a simulation looks different, run `node guide/build.js --shots` to take its pictures again.
- The PDF has its own look, in `guide/print.css`. It follows the H2, G3 and G0 Computing books: numbered banners, a running header, page numbers in the colour of the part, tabs, page references, QR codes and bookmarks. The build warns you if an activity no longer fits its one or two pages. A practice whose notes are too long for one page takes `two: true` in `activities.js`, and is then set out on two pages like a grade 12 challenge.
- `guide/cover.js` draws the cover. The letters around the keyhole are real news sentences, moved forward by three. The build also saves the cover as `guide/img/cover.webp` for the web book. Raise the `?v=` number on that picture in `build.js` when the cover changes.
- If you change `guide.css`, raise its `?v=` number in `build.js`.

To link to one activity, use `https://computing.sg/cybersec/#open-` and its id, such as `#open-b2-scams`.

## The portfolio file

“My portfolio” saves a student's outcomes, dates and own explanations as one web page file. It opens in any browser without this site, and the site can read it back on another device. A student can use the same file from grade 1 until after they leave school.

- **Private:** nothing a student does or writes is sent anywhere, and the site sets no cookies. The file does not ask for a name or school. Cloudflare, which delivers the site, counts page visits. Fonts are served from this repository.
- **Growing:** writing from each day is kept, so earlier explanations stay beside later ones.
- **Not a certificate:** anyone can edit the file.
- **Safe to open:** the file runs no scripts, and the site keeps only the parts that it expects from a file.
- **Built to last:** the site keeps activity ids that it does not know. If you remove or rename an activity `id` or an outcome code, older files lose the link to it, so avoid doing that. If you change what is stored, make sure that `clean()` in `folio.js` still reads version 1.

## Publish a change

Browsers keep old files for up to four hours. When you change a script, the stylesheet or a portrait, raise the `?v=` number on it in `index.html` or `app.js`, so visitors get the new file at once. Wait until the new `index.html` is live before you open the numbered files, or the site’s cache may keep the old copy under the new number.

## Limits

- A tick shows that the learner finished the simulated activities. It does not prove a real-world skill, such as setting up two-step login on their own account.

- Progress is saved only in each student's browser, and in the portfolio file if they save one. There are no accounts and no class scoreboard.
- Challenge answers can be found in the page's code, so use the game for practice and not for graded tests.
- All messages, logs and accounts in the challenges and in Nadia’s day are invented. So are Nadia, her team and the organisations they protect.
- Nadia is not a real child. Her portraits and the photographs of places and objects were made with AI (Google Nano Banana).

## Licence and contact

© 2026 ComputingSG. This is a community guide, not official advice. Text and pictures are under [CC BY-NC-SA 4.0](LICENSE.md), and code is under the [MIT licence](LICENSE-CODE.txt). Found a mistake? Write to hello@computing.sg.
