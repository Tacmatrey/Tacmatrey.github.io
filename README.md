# CBC Compass

A plain, dependency-free static website that explains Kenya's Competency-Based Curriculum
(CBC) for Grade 7–12 learners and their families.

## Pages

| File | What it covers |
| --- | --- |
| `index.html` | Start here: how the CBC path works and where to go next |
| `journey.html` | The full journey, Junior School (Grade 7–9) through Senior School (Grade 10–12) |
| `pathways.html` | The three senior pathways: STEM, Social Sciences, Arts & Sports Science |
| `subjects.html` | Searchable, filterable list of subjects per pathway |
| `choose.html` | How combination choices work inside Senior School |
| `assessment.html` | Formative and summative assessment, KCBE, and what is still being rolled out |
| `careers.html` | Career ideas mapped to pathways and combinations |
| `faq.html` | Short answers to the questions people ask most |
| `resources.html` | Places to check facts against official material |

## Structure

```
index.html  …  resources.html   the nine pages
assets/css/styles.css           all styling
assets/js/data.js               subject / pathway / career data
assets/js/main.js               nav, theme, small shared behaviour
assets/js/subjects.js           subject table: search, filters, sorting
assets/js/finder.js             "which pathway suits me" finder
assets/favicon.svg              icon
```

Everything is static HTML, CSS and vanilla JavaScript. There is no build step, no package
manager and no external runtime dependency — open `index.html` directly, or serve the folder
with any static file server.

## Hosting

Published with GitHub Pages from the `main` branch (repo root). No custom domain is
configured, so the site is served from the GitHub Pages URL for this repository.
`.nojekyll` keeps Pages from running the Jekyll build over these files.

## Content note

The pages are a study guide, not an official source. Curriculum details, school calendars and
assessment rules are set by KICD, KNEC and the Ministry of Education, and are revised from
time to time — check `resources.html` before relying on a specific date or rule.
