/* Sidra Sheikh — Portfolio
   Minimal vanilla JS: footer year + highlight the nav link of the section in view.
   Hero video click-to-unmute. */
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hero video: plays muted by default (browsers require this); a click/tap on it toggles the original audio.
  var heroVideo = document.querySelector(".hero__art video");
  if (heroVideo) {
    heroVideo.addEventListener("click", function () {
      heroVideo.muted = !heroVideo.muted;
      if (heroVideo.paused) { var p = heroVideo.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }

  // Mark the current section in the navigation (colour/underline only)
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      var active = byId[entry.target.id];
      if (active) active.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
