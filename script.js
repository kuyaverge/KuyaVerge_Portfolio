// ========================================
// KUYAVERGE GRAPHIXS - COMPLETE SCRIPT
// ========================================

(() => {
  "use strict";

  // ========================================
  // ELEMENTS
  // ========================================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const yearElement = document.getElementById("year");

  const rocketBubble = document.getElementById("rocketBubble");
  const rocketCharacter = document.getElementById("rocketCharacter");

  // ========================================
  // MOBILE NAVIGATION
  // ========================================

  function closeMobileMenu() {
    if (!menuToggle || !nav) return;

    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  // ========================================
  // PORTFOLIO FILTERS
  // ========================================

  const filterButtons = document.querySelectorAll(".filter");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const selectedFilter = button.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // ========================================
  // AUTOMATIC FOOTER YEAR
  // ========================================

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ========================================
  // ROCKET GREETING ASSISTANT
  // ========================================

  const greetings = {
    home: {
      title: "HEY THERE!",
      message: "Welcome aboard! Take a look around and explore my work."
    },

    about: {
      title: "ABOUT ME!",
      message: "Welcome to my About Me section! Here's a little story about the person behind the work."
    },

    skills: {
      title: "SKILL CHECK!",
      message: "From web development to graphic design, Blender 3D, and NBA 2K modding, here's what I can do!"
    },

    technology: {
      title: "TOOLS READY!",
      message: "Check out the technologies and creative tools I use to bring ideas to life."
    },

    services: {
      title: "NEED A HAND?",
      message: "Looking for a designer or developer? Check out the services I can offer!"
    },

    portfolio: {
      title: "TAKE A LOOK!",
      message: "Welcome to my Projects section! Explore my graphic designs, development projects, and NBA 2K mods."
    },

    achievements: {
      title: "MILESTONE UNLOCKED!",
      message: "These are some achievements I'm proud to share. Thanks for checking them out!"
    },

    experience: {
      title: "THE JOURNEY!",
      message: "Discover my experience in layout design, creative work, and full-stack development."
    },

    testimonials: {
      title: "KIND WORDS!",
      message: "Here's a space for feedback from clients and collaborators. Your thoughts matter!"
    },

    contact: {
      title: "LET'S CONNECT!",
      message: "Got a project or collaboration in mind? Reach out through Facebook, Instagram, or email!"
    }
  };

  let currentGreeting = "";

  function updateRocket(sectionId) {
    if (!rocketBubble || !rocketCharacter) return;

    const greeting = greetings[sectionId];

    if (!greeting || currentGreeting === sectionId) return;

    currentGreeting = sectionId;

    rocketBubble.innerHTML = `
      <strong>${greeting.title}</strong>
      ${greeting.message}
    `;

    rocketCharacter.classList.remove("boost");

    // Restart the boost animation.
    void rocketCharacter.offsetWidth;

    rocketCharacter.classList.add("boost");
  }

  // ========================================
  // DETECT CURRENT SECTION
  // ========================================

  const pageSections = Array.from(
    document.querySelectorAll("main section[id]")
  );

  function detectCurrentSection() {
    if (!pageSections.length) return;

    // Detect the section around 40% down the viewport.
    const marker = window.innerHeight * 0.4;

    let currentSection = pageSections[0];

    pageSections.forEach(section => {
      const rect = section.getBoundingClientRect();

      if (rect.top <= marker) {
        currentSection = section;
      }
    });

    updateRocket(currentSection.id);
  }

  // Update greeting while scrolling.
  let scrollScheduled = false;

  window.addEventListener("scroll", () => {
    if (scrollScheduled) return;

    scrollScheduled = true;

    window.requestAnimationFrame(() => {
      detectCurrentSection();
      scrollScheduled = false;
    });
  }, { passive: true });

  // Update greeting when a navigation link is clicked.
  document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      const sectionId = link.getAttribute("href").substring(1);
      updateRocket(sectionId);
    });
  });

  // Update greeting after the page finishes loading.
  window.addEventListener("load", detectCurrentSection);

  // Initial greeting.
  detectCurrentSection();

  // ========================================
  // ACTIVE NAVIGATION ON SCROLL
  // ========================================

  const navLinks = document.querySelectorAll(".nav a");
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      });
    }, {
      rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {
      navObserver.observe(section);
    });
  }

  // ========================================
  // SCROLL REVEAL ANIMATION
  // ========================================

  const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".skill-card, " +
    ".tech-item, " +
    ".service-card, " +
    ".project-card, " +
    ".gallery-item, " +
    ".achievement-card, " +
    ".timeline-item, " +
    ".testimonial-card, " +
    ".about-visual, " +
    ".about-copy, " +
    ".cv-section, " +
    ".contact-copy"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealElements.forEach((element, index) => {
      element.classList.add("reveal");

      // Slight stagger between nearby elements.
      element.style.transitionDelay = `${(index % 4) * 100}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

})();
