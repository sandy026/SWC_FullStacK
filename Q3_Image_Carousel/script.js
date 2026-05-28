const carousel = document.querySelector("#carousel");
const slides = document.querySelector("#slides");
const slideItems = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const dotsContainer = document.querySelector("#dots");

let currentIndex = 0;
let slideTimer;

function createDots() {
  slideItems.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to image ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function updateCarousel() {
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });
}

function goToSlide(index) {
  currentIndex = (index + slideItems.length) % slideItems.length;
  updateCarousel();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

function previousSlide() {
  goToSlide(currentIndex - 1);
}

function startAutoSlide() {
  stopAutoSlide();
  slideTimer = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
  clearInterval(slideTimer);
}

nextButton.addEventListener("click", () => {
  nextSlide();
  startAutoSlide();
});

prevButton.addEventListener("click", () => {
  previousSlide();
  startAutoSlide();
});

carousel.addEventListener("mouseenter", stopAutoSlide);
carousel.addEventListener("mouseleave", startAutoSlide);

createDots();
updateCarousel();
startAutoSlide();

