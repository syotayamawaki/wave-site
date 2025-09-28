// LOADING
window.addEventListener("load", () => {
  document.getElementById("loading").style.display = "none";
});

// SLIDER
let current = 0;
const slides = document.querySelectorAll(".slide");
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4000);

// SCROLL FADEIN
const fadeEls = document.querySelectorAll(".fadein");
window.addEventListener("scroll", () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});
