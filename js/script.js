// script.js

// reveal-on-scroll helper
function initReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  reveals.forEach((el) => observer.observe(el));
}

// cursor-following light effect
function initCursorLight() {
  const light = document.createElement("div");
  light.className = "cursor-light";
  document.body.appendChild(light);

  document.addEventListener("mousemove", (e) => {
    light.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}

// initializer
document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initCursorLight();
});
