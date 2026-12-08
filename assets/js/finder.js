/* Pathway finder: a short weighted quiz that suggests one of the three pathways. */
(function () {
  "use strict";

  var root = document.getElementById("finder");
  if (!root) return;

  var data = window.CBC_DATA;
  var form = document.getElementById("finder-form");
  var progressBar = document.getElementById("finder-progress");
  var stepLabel = document.getElementById("finder-step");
  var nextBtn = document.getElementById("finder-next");
  var backBtn = document.getElementById("finder-back");
  var restartBtn = document.getElementById("finder-restart");
  var resultEl = document.getElementById("finder-result");
  var barsEl = document.getElementById("finder-bars");

  var questions = [
    {
      q: "A free afternoon, no homework. What actually happens?",
      options: [
        { t: "I take something apart, fix it, or try a small experiment", w: { stem: 2 } },
        { t: "I read, write, or argue about something in the news", w: { social: 2 } },
        { t: "I draw, play music, dance, or go and train", w: { arts: 2 } },
        { t: "I help at the shop or shamba and think about the money side", w: { stem: 1, social: 1 } }
      ]
    },
    {
      q: "Which subject would you happily study for one extra hour?",
      options: [
        { t: "Mathematics, Physics or Chemistry", w: { stem: 2 } },
        { t: "History, Geography, Business Studies or a language", w: { social: 2 } },
        { t: "Art, Music, or Physical Education", w: { arts: 2 } },
        { t: "Biology, Agriculture or Computer Studies", w: { stem: 2 } }
      ]
    },
    {
      q: "Your group is doing a project. Which part do you grab first?",
      options: [
        { t: "The calculations and building the model", w: { stem: 2 } },
        { t: "The writing and the argument we will present", w: { social: 2 } },
        { t: "How it looks, sounds and feels", w: { arts: 2 } },
        { t: "Organising the others and keeping to the budget", w: { social: 1, stem: 1 } }
      ]
    },
    {
      q: "Which problem in your community would you most want to solve?",
      options: [
        { t: "Water, power, disease or poor roads", w: { stem: 2 } },
        { t: "Injustice, ignorance, or young people with no work", w: { social: 2 } },
        { t: "Nothing for young people to do — no art, no sport, no stage", w: { arts: 2 } },
        { t: "Low harvests and expensive food", w: { stem: 2 } }
      ]
    },
    {
      q: "Where would you like to be at 25?",
      options: [
        { t: "In a lab, on a site, or at a keyboard building something", w: { stem: 2 } },
        { t: "In a courtroom, classroom, newsroom or my own business", w: { social: 2 } },
        { t: "On a stage, on a set, or on a pitch", w: { arts: 2 } },
        { t: "I genuinely do not know yet", w: { stem: 1, social: 1, arts: 1 } }
      ]
    },
    {
      q: "Which homework would you rather be given?",
      options: [
        { t: "A set of problems with a right answer", w: { stem: 2 } },
        { t: "An essay where I have to take a position and defend it", w: { social: 2 } },
        { t: "Something to make, rehearse or perform", w: { arts: 2 } }
      ]
    },
    {
      q: "Which of these was your strongest area last term?",
      options: [
        { t: "Mathematics and Integrated Science", w: { stem: 2 } },
        { t: "English, Kiswahili, Social Studies or Business Studies", w: { social: 2 } },
        { t: "Visual Arts, Performing Arts or Sports", w: { arts: 2 } },
        { t: "Agriculture, Home Science or Computer Science", w: { stem: 1, social: 1 } }
      ]
    }
  ];

  var labels = { stem: "STEM", social: "Social Sciences", arts: "Arts and Sports Science" };
  var index = 0;
  var answers = new Array(questions.length).fill(null);

  function renderQuestion() {
    var q = questions[index];
    form.innerHTML = "";

    var fieldset = document.createElement("fieldset");
    fieldset.style.border = "0";
    fieldset.style.padding = "0";
    fieldset.style.margin = "0";

    var legend = document.createElement("legend");
    legend.className = "sr-only";
    legend.textContent = q.q;
    fieldset.appendChild(legend);

    var h = document.createElement("h2");
    h.textContent = q.q;
    fieldset.appendChild(h);

    var wrap = document.createElement("div");
    wrap.className = "quiz-options";

    q.options.forEach(function (opt, i) {
      var label = document.createElement("label");
      label.className = "quiz-opt";

      var input = document.createElement("input");
      input.type = "radio";
      input.name = "q" + index;
      input.value = String(i);
      input.checked = answers[index] === i;
      input.addEventListener("change", function () {
        answers[index] = i;
        nextBtn.disabled = false;
      });

      var span = document.createElement("span");
      span.textContent = opt.t;

      label.appendChild(input);
      label.appendChild(span);
      wrap.appendChild(label);
    });

    fieldset.appendChild(wrap);
    form.appendChild(fieldset);

    stepLabel.textContent = "Question " + (index + 1) + " of " + questions.length;
    progressBar.style.width = ((index + 1) / questions.length) * 100 + "%";
    backBtn.disabled = index === 0;
    nextBtn.textContent = index === questions.length - 1 ? "See my pathway" : "Next";
    nextBtn.disabled = answers[index] === null;
  }

  function score() {
    var totals = { stem: 0, social: 0, arts: 0 };
    answers.forEach(function (choice, qi) {
      if (choice === null) return;
      var w = questions[qi].options[choice].w;
      Object.keys(w).forEach(function (k) {
        totals[k] += w[k];
      });
    });
    return totals;
  }

  function showResult() {
    var totals = score();
    var max = Math.max(totals.stem, totals.social, totals.arts) || 1;
    var ranked = Object.keys(totals).sort(function (a, b) {
      return totals[b] - totals[a];
    });
    var top = ranked[0];
    var tied = totals[ranked[0]] === totals[ranked[1]];

    var pathway = data.pathways.filter(function (p) {
      return p.id === top;
    })[0];

    form.innerHTML = "";
    stepLabel.textContent = "Result";
    progressBar.style.width = "100%";
    nextBtn.hidden = true;
    backBtn.hidden = true;
    restartBtn.hidden = false;

    var verdict = document.getElementById("finder-verdict");
    verdict.innerHTML = "";

    var eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = tied ? "Too close to call" : "Your strongest match";

    var h = document.createElement("h2");
    h.textContent = tied ? labels[top] + " or " + labels[ranked[1]] : labels[top];

    var p = document.createElement("p");
    p.textContent = tied
      ? "You scored " + labels[ranked[0]] + " and " + labels[ranked[1]] +
        " equally. Read both pathway pages, then look at which one your school actually offers — that often decides it."
      : pathway.summary;

    verdict.appendChild(eyebrow);
    verdict.appendChild(h);
    verdict.appendChild(p);

    if (!tied) {
      var maths = document.createElement("p");
      maths.className = "note";
      maths.style.marginTop = "10px";
      maths.textContent = "Mathematics at senior school: " + pathway.maths + ".";
      verdict.appendChild(maths);
    }

    barsEl.innerHTML = "";
    ranked.forEach(function (key) {
      var pct = Math.round((totals[key] / max) * 100);
      var bar = document.createElement("div");
      bar.className = "score-bar score-bar--" + key;

      var top_ = document.createElement("div");
      top_.className = "score-bar__top";
      var nameEl = document.createElement("span");
      nameEl.textContent = labels[key];
      var valEl = document.createElement("span");
      valEl.textContent = totals[key] + " pts";
      top_.appendChild(nameEl);
      top_.appendChild(valEl);

      var track = document.createElement("div");
      track.className = "score-bar__track";
      var fill = document.createElement("div");
      fill.className = "score-bar__fill";
      track.appendChild(fill);

      bar.appendChild(top_);
      bar.appendChild(track);
      barsEl.appendChild(bar);

      // Set directly rather than in requestAnimationFrame: a throttled or
      // background tab never runs rAF, which would leave every bar at 0%.
      fill.style.width = pct + "%";
    });

    resultEl.classList.add("is-active");
    resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  nextBtn.addEventListener("click", function () {
    if (answers[index] === null) return;
    if (index === questions.length - 1) {
      showResult();
    } else {
      index += 1;
      renderQuestion();
    }
  });

  backBtn.addEventListener("click", function () {
    if (index === 0) return;
    index -= 1;
    renderQuestion();
  });

  restartBtn.addEventListener("click", function () {
    index = 0;
    answers = new Array(questions.length).fill(null);
    resultEl.classList.remove("is-active");
    nextBtn.hidden = false;
    backBtn.hidden = false;
    restartBtn.hidden = true;
    renderQuestion();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderQuestion();
})();
