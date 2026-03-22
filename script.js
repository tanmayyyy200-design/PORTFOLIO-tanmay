// Smooth Scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Typing Animation
const textArray = [
  "BBA Student",
  "Digital Business Enthusiast",
  "Creative Thinker",
  "Future Entrepreneur"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = textArray[index];

  if (!isDeleting) {
    document.querySelector(".typing").textContent =
      currentText.substring(0, charIndex++);
    
    if (charIndex > currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    document.querySelector(".typing").textContent =
      currentText.substring(0, charIndex--);
    
    if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % textArray.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


// Scroll Reveal Effect (extra smooth animation)
const revealElements = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  revealElements.forEach((el) => {
    let position = el.getBoundingClientRect().top;
    let screenPosition = window.innerHeight / 1.2;

    if (position < screenPosition) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});

