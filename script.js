const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const typedRole = document.querySelector("#typed-role");
const typingPhrases = ["Building for the web", "Learning by building", "Exploring full stack"];
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let phraseIndex = 0;
  let characterIndex = typingPhrases[0].length;
  let deleting = true;

  const typeNextCharacter = () => {
    const phrase = typingPhrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typedRole.textContent = phrase.slice(0, characterIndex);

    let delay = deleting ? 45 : 85;
    if (characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      delay = 350;
    } else if (characterIndex === phrase.length) {
      deleting = true;
      delay = 1400;
    }

    window.setTimeout(typeNextCharacter, delay);
  };

  window.setTimeout(typeNextCharacter, 1800);
}

const revealTargets = document.querySelectorAll(".section, .intro-strip");
if ("IntersectionObserver" in window) {
  document.body.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((section) => observer.observe(section));
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get("name").toString().trim();
  const sender = formData.get("email").toString().trim();
  const message = formData.get("message").toString().trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`From: ${name}\nReply to: ${sender}\n\n${message}`);
  formStatus.textContent = "Your email app should open with the message ready to send.";
  window.location.href = `mailto:sambgmi160@gmail.com?subject=${subject}&body=${body}`;
});
