/* ============================================================
   Asickpen Tattoo — script.js
   1. Header background on scroll.
   2. Fade elements in as they enter view.
   Plain vanilla JavaScript — no libraries.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Header background on scroll ---------- */
  const header = document.getElementById("siteHeader");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("in"); });
  }

  // Hero is above the fold — reveal right away.
  window.addEventListener("load", function () {
    document.querySelectorAll(".hero .reveal").forEach(function (el) { el.classList.add("in"); });
  });

})();
