/* Shared behaviour: menu, mode memory, grade tabs, saved ticks, year. */
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- small storage helpers (some browsers block localStorage) ---------- */
  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  /* ---------- highlight the current page ---------- */
  function slug(path) {
    var name = (path.split("/").pop() || "index.html").replace(/\.html$/, "");
    return name === "" ? "index" : name;
  }
  var current = slug(location.pathname);
  document.querySelectorAll("#site-nav a, .mode-switch a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (href && slug(href.split("#")[0]) === current) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ---------- remember parent or learner mode ---------- */
  var pageMode = document.body.getAttribute("data-page-mode");
  if (pageMode === "parent" || pageMode === "learner") {
    write("cbc-mode", pageMode);
    document.documentElement.setAttribute("data-mode", pageMode);
  } else {
    var savedMode = read("cbc-mode");
    if (savedMode) document.documentElement.setAttribute("data-mode", savedMode);
  }

  // On the home page, point the visitor back to the mode they used last time.
  var resume = document.getElementById("resume");
  if (resume) {
    var lastMode = read("cbc-mode");
    if (lastMode === "parent" || lastMode === "learner") {
      var resumeLink = resume.querySelector("a");
      if (resumeLink) {
        resumeLink.href = lastMode + ".html";
        resumeLink.textContent =
          lastMode === "parent" ? "Go back to the parent guide" : "Go back to my grade";
      }
      resume.hidden = false;
    }
  }

  /* ---------- grade tabs on the learner page ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-grade-chip]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-grade-panel]"));

  function showGrade(grade, remember) {
    chips.forEach(function (chip) {
      var on = chip.getAttribute("data-grade-chip") === grade;
      chip.setAttribute("aria-selected", on ? "true" : "false");
      chip.setAttribute("tabindex", on ? "0" : "-1");
    });
    panels.forEach(function (panel) {
      panel.classList.toggle("is-active", panel.getAttribute("data-grade-panel") === grade);
    });
    if (remember) write("cbc-grade", grade);
  }

  if (chips.length && panels.length) {
    var startGrade = (location.hash || "").replace("#grade-", "");
    var valid = chips.some(function (c) { return c.getAttribute("data-grade-chip") === startGrade; });
    if (!valid) startGrade = read("cbc-grade") || "7";
    valid = chips.some(function (c) { return c.getAttribute("data-grade-chip") === startGrade; });
    showGrade(valid ? startGrade : "7", false);

    chips.forEach(function (chip, i) {
      chip.addEventListener("click", function () {
        showGrade(chip.getAttribute("data-grade-chip"), true);
      });
      chip.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = chips[(i + 1) % chips.length];
        if (e.key === "ArrowLeft") next = chips[(i - 1 + chips.length) % chips.length];
        if (next) {
          e.preventDefault();
          next.focus();
          showGrade(next.getAttribute("data-grade-chip"), true);
        }
      });
    });
  }

  /* ---------- tick lists, saved per grade ---------- */
  var ticks = {};
  try {
    ticks = JSON.parse(read("cbc-ticks") || "{}") || {};
  } catch (e) {
    ticks = {};
  }

  function saveTicks() {
    write("cbc-ticks", JSON.stringify(ticks));
  }

  function paintMeter(scope) {
    var inputs = Array.prototype.slice.call(scope.querySelectorAll("[data-tick]"));
    if (!inputs.length) return;
    var done = inputs.filter(function (input) { return input.checked; }).length;
    var pct = Math.round((done / inputs.length) * 100);
    var fill = scope.querySelector(".meter__fill");
    var value = scope.querySelector(".meter__value");
    if (fill) fill.style.width = pct + "%";
    if (value) value.textContent = done + " of " + inputs.length + " done";
    var track = scope.querySelector(".meter__track");
    if (track) track.setAttribute("aria-valuenow", String(pct));
  }

  var tickInputs = Array.prototype.slice.call(document.querySelectorAll("[data-tick]"));
  if (tickInputs.length) {
    tickInputs.forEach(function (input) {
      var key = input.getAttribute("data-tick");
      if (ticks[key]) input.checked = true;
      input.addEventListener("change", function () {
        if (input.checked) ticks[key] = 1;
        else delete ticks[key];
        saveTicks();
        var scope = input.closest("[data-grade-panel]") || document;
        paintMeter(scope);
      });
    });
    panels.forEach(paintMeter);
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
