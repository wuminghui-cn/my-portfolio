(function () {
  "use strict";

  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const yearEl = document.getElementById("year");
  const skillCards = document.querySelectorAll(".skill-card");
  const sections = document.querySelectorAll(".section-title, .about-text, .about-highlights");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function onScroll() {
    if (nav) {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      });
    });
  }

  sections.forEach(function (el) {
    el.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
  );

  sections.forEach(function (el) {
    revealObserver.observe(el);
  });

  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  skillCards.forEach(function (card, index) {
    card.style.transitionDelay = index * 0.08 + "s";
    skillObserver.observe(card);
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const effectLayer = document.createElement("div");
    effectLayer.className = "click-effects";
    document.body.appendChild(effectLayer);

    const sparkColors = ["#38bdf8", "#7dd3fc", "#1e6fd9", "#a78bfa", "#e8eef8"];

    document.addEventListener(
      "click",
      function (e) {
        const x = e.clientX;
        const y = e.clientY;

        const ripple = document.createElement("span");
        ripple.className = "click-ripple";
        ripple.style.left = x + "px";
        ripple.style.top = y + "px";
        effectLayer.appendChild(ripple);
        ripple.addEventListener("animationend", function () {
          ripple.remove();
        });

        const particleCount = 8;
        for (let i = 0; i < particleCount; i++) {
          const particle = document.createElement("span");
          const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
          const distance = 22 + Math.random() * 18;
          const color = sparkColors[i % sparkColors.length];

          particle.className = "click-particle";
          particle.style.left = x + "px";
          particle.style.top = y + "px";
          particle.style.color = color;
          particle.style.background = color;
          particle.style.setProperty("--tx", Math.cos(angle) * distance + "px");
          particle.style.setProperty("--ty", Math.sin(angle) * distance + "px");
          effectLayer.appendChild(particle);
          particle.addEventListener("animationend", function () {
            particle.remove();
          });
        }
      },
      { passive: true }
    );
  }
})();
