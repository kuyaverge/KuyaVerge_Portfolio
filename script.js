
// ========================================
// KUYAVERGE GRAPHIXS - SCRIPT
// ========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// ========================================
// MOBILE NAVIGATION
// ========================================

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  document.addEventListener("click", event => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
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
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    projectCards.forEach(card => {
      const category = card.dataset.category;

      const shouldShow =
        selectedFilter === "all" || category === selectedFilter;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// ========================================
// AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ========================================
// ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  sections.forEach(section => navObserver.observe(section));
}

// ========================================
// SMOOTH SCROLL REVEAL ANIMATION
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
  ".contact-copy, " +
  ".contact-form"
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    // Slight stagger between nearby elements
    element.style.transitionDelay = `${(index % 4) * 100}ms`;
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {
  // Show everything if animations are unsupported or reduced
  // motion is preferred by the visitor.
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ========================================
// CONTACT FORM CHECK
// ========================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    if (contactForm.action.includes("YOUR_FORM_ID")) {
      event.preventDefault();

      if (formStatus) {
        formStatus.textContent =
          "The contact form is not connected yet. Please email admin.kuyaverge@gmail.com.";
      }
    }
  });
}
