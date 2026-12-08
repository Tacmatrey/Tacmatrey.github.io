/* Senior school learning areas: searchable, filterable table. */
(function () {
  "use strict";

  var data = window.CBC_DATA;
  var tbody = document.getElementById("subjects-body");
  if (!data || !tbody) return;

  var searchInput = document.getElementById("subject-search");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var countEl = document.getElementById("subject-count");
  var emptyEl = document.getElementById("subject-empty");

  var pathwayOrder = { stem: 0, social: 1, arts: 2 };
  var labels = { stem: "STEM", social: "Social Sciences", arts: "Arts and Sports Science" };
  var pills = { stem: "pill--stem", social: "pill--social", arts: "pill--arts" };

  var rows = [];

  data.coreSubjects.forEach(function (name) {
    rows.push({ name: name, pathway: "core", pathwayLabel: "All pathways", track: "Compulsory", type: "Core" });
  });

  data.pathways.forEach(function (p) {
    p.tracks.forEach(function (t) {
      t.subjects.forEach(function (name) {
        // Mathematics is listed inside STEM's Pure Sciences track, but it is the
        // core mathematics course every learner takes, already shown as a core
        // row above. Listing it twice would double-count it in the table.
        if (name === "Mathematics") return;
        rows.push({
          name: name,
          pathway: p.id,
          pathwayLabel: labels[p.id],
          track: t.name,
          type: "Elective"
        });
      });
    });
  });

  rows.sort(function (a, b) {
    var pa = a.pathway === "core" ? -1 : pathwayOrder[a.pathway];
    var pb = b.pathway === "core" ? -1 : pathwayOrder[b.pathway];
    if (pa !== pb) return pa - pb;
    if (a.track !== b.track) return a.track < b.track ? -1 : 1;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });

  function cell(text, className) {
    var td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
  }

  function render(list) {
    tbody.innerHTML = "";
    list.forEach(function (row) {
      var tr = document.createElement("tr");

      var th = document.createElement("th");
      th.scope = "row";
      th.style.fontWeight = "600";
      th.textContent = row.name;
      tr.appendChild(th);

      var pathTd = document.createElement("td");
      var pill = document.createElement("span");
      pill.className = "pill " + (row.pathway === "core" ? "pill--core" : pills[row.pathway]);
      pill.textContent = row.pathwayLabel;
      pathTd.appendChild(pill);
      tr.appendChild(pathTd);

      tr.appendChild(cell(row.track, "muted"));
      tr.appendChild(cell(row.type));
      tbody.appendChild(tr);
    });

    if (countEl) {
      countEl.textContent =
        list.length === rows.length
          ? rows.length + " learning areas"
          : list.length + " of " + rows.length + " learning areas";
    }
    if (emptyEl) emptyEl.hidden = list.length !== 0;
  }

  var activeFilter = "all";

  function apply() {
    var q = (searchInput && searchInput.value ? searchInput.value : "").trim().toLowerCase();
    var filtered = rows.filter(function (row) {
      if (activeFilter === "core" && row.pathway !== "core") return false;
      if (activeFilter !== "all" && activeFilter !== "core" && row.pathway !== activeFilter) return false;
      if (!q) return true;
      return (row.name + " " + row.pathwayLabel + " " + row.track).toLowerCase().indexOf(q) !== -1;
    });
    render(filtered);
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      apply();
    });
  });

  if (searchInput) searchInput.addEventListener("input", apply);

  apply();
})();
