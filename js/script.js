// Fathima Inara portfolio — small, beginner-friendly interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation: open/close and close after choosing a section.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme toggle. The chosen theme is kept for the current browser.
  const savedTheme = localStorage.getItem("inara-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("inara-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeButton();
  });

  function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  // Typing effect for the rotating learning topics.
  const typingText = document.getElementById("typingText");
  const topics = ["web development", "Python programming", "creative problem-solving", "building small projects"];
  let topicIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeTopic() {
    const current = topics[topicIndex];
    typingText.textContent = current.substring(0, letterIndex);
    if (!deleting && letterIndex < current.length) {
      letterIndex++;
      setTimeout(typeTopic, 85);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeTopic, 42);
    } else {
      deleting = !deleting;
      if (!deleting) topicIndex = (topicIndex + 1) % topics.length;
      setTimeout(typeTopic, deleting ? 1200 : 250);
    }
  }
  typeTopic();

  // Reveal elements as they enter the viewport.
  const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .achievement-card, .project-card, .certificate-card, .timeline-item, .education-card, .contact-form"
  );
  revealElements.forEach((element) => element.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("revealed"));
  }

  // Highlight the navigation link for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Back-to-top button appears after the visitor scrolls down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview dialog. Replace the data attributes with real details.
  const certificateDialog = document.getElementById("certificateDialog");
  document.querySelectorAll(".certificate-view").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("dialogTitle").textContent = button.dataset.title;
      document.getElementById("dialogIssuer").textContent = `Issuer: ${button.dataset.issuer}`;
      document.getElementById("dialogDate").textContent = `Completed: ${button.dataset.date}`;
      document.getElementById("dialogProof").textContent = button.dataset.proof;
      certificateDialog.showModal();
    });
  });
  document.getElementById("dialogClose").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", (event) => {
    if (event.target === certificateDialog) certificateDialog.close();
  });

  // Front-end-only contact validation. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formFeedback.className = "form-feedback";
    if (!name || !email || !subject || !message) {
      formFeedback.textContent = "Please complete every field before continuing.";
      formFeedback.classList.add("error");
    } else if (!emailPattern.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.classList.add("error");
    } else {
      formFeedback.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
      formFeedback.classList.add("success");
    }
  });

  // Update the copyright year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});
