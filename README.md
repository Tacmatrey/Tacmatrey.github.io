# CBC Compass

A plain, dependency-free website that explains Kenya's Competency-Based Curriculum
(CBC) to Grade 7–12 learners and their parents, in simple words.

Two ways in: a **parent guide** that shows how to use the site in five steps, and a
**by grade** view where a learner picks Grade 7, 8, 9, 10, 11 or 12 and ticks off three
jobs for the year. Ticks and the last grade visited stay in the browser.

## Pages

| File | What it covers |
| --- | --- |
| `index.html` | Front door: pick the parent door or the learner door, or jump to a grade |
| `parent.html` | Parent view: five steps, plain meanings of school words, what to do each year, help at home |
| `learner.html` | Learner view: one panel per grade with subjects, three jobs and a progress bar |
| `books.html` | Books and free notes: KICD approved lists, curriculum designs, free online lessons |
| `journey.html` | The full journey, Junior School (Grade 7–9) through Senior School (Grade 10–12) |
| `pathways.html` | The three senior pathways: STEM, Social Sciences, Arts & Sports Science |
| `subjects.html` | Searchable, filterable list of subjects per pathway |
| `choose.html` | How combination choices work inside Senior School, plus the finder |
| `assessment.html` | Formative and summative assessment, KCBE, and what is still being rolled out |
| `careers.html` | Career ideas mapped to pathways and combinations |
| `faq.html` | Short answers to the questions people ask most |
| `resources.html` | Places to check facts against official material |

## Structure

```
index.html  …  resources.html   the twelve pages
assets/css/styles.css           all styling (three-colour palette, playful type)
assets/js/data.js               subject / pathway / career data
assets/js/main.js               nav, mode memory, grade tabs, saved ticks, year
assets/js/subjects.js           subject table: search, filters, sorting
assets/js/finder.js             "which pathway suits me" finder
assets/favicon.svg              icon
```

Everything is static HTML, CSS and vanilla JavaScript. There is no build step, no package
manager and no runtime dependency — open `index.html` directly, or serve the folder
with any static file server. Fonts come from Google Fonts, with system fallbacks.

## Design

Three luminous, calm colours carry the whole site: mint `#14c4b0`, periwinkle `#6c63ff`
and apricot `#ff9d72`. Type is rounded and friendly (Baloo 2 for headings, Nunito for
body). Tap targets are at least 44px, focus rings are strong, text is 18px, and motion
stops when the device asks for reduced motion.

## Books

KICD approves every CBC book. `books.html` links to the official KICD pages and to the
KICD Open Education Resources platform, where some material is free to read. The site
does not host or copy any book.

## Hosting

Published with GitHub Pages from the `main` branch (repo root) at
<https://tacmatrey.github.io/>. `.nojekyll` keeps Pages from running the Jekyll build
over these files.

## Content note

The pages are a study guide, not an official source. Curriculum details, school calendars
and assessment rules are set by KICD, KNEC and the Ministry of Education, and are revised
from time to time — check `resources.html` and the KICD pages before relying on a
specific date or rule.
