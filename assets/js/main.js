/* Shared behaviour: mobile navigation, active link, year stamp. */
(function () {
  "use strict";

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

  // Highlight the current page in the navigation. A host may serve the same
  // page as "subjects.html" or as "/subjects", so compare without the extension.
  function slug(path) {
    var name = (path.split("/").pop() || "index.html").replace(/\.html$/, "");
    return name === "" ? "index" : name;
  }
  var current = slug(location.pathname);
  document.querySelectorAll("#site-nav a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (href && slug(href.split("#")[0]) === current) {
      link.setAttribute("aria-current", "page");
    }
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
