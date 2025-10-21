// === Efecto de carga inicial ===
window.addEventListener("load", () => {
  const book = document.querySelector(".book");
  book.style.opacity = "0";
  book.style.transform = "translateY(50px)";
  setTimeout(() => {
    book.style.transition = "all 1.2s ease";
    book.style.opacity = "1";
    book.style.transform = "translateY(0)";
  }, 300);
});

// === Control de páginas (con animación tipo libro) ===
const pages = document.querySelectorAll(".page");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
let current = 0;
let flipping = false;

// (Opcional) sonido de paso de página
const flipSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_1c8d5b9c7a.mp3?filename=page-flip-110079.mp3");
flipSound.volume = 0.3;

function showPage(index, direction = "next") {
  if (flipping) return;
  flipping = true;

  const currentPage = pages[current];
  const nextPage = pages[index];

  // agrega clase de animación
  currentPage.classList.add(direction === "next" ? "flip-left" : "flip-right");

  // sonido
  flipSound.currentTime = 0;
  flipSound.play();

  setTimeout(() => {
    currentPage.classList.remove("active", "flip-left", "flip-right");
    nextPage.classList.add("active");
    flipping = false;
  }, 700);
}

nextBtn.addEventListener("click", () => {
  const nextIndex = (current + 1) % pages.length;
  showPage(nextIndex, "next");
  current = nextIndex;
});

prevBtn.addEventListener("click", () => {
  const prevIndex = (current - 1 + pages.length) % pages.length;
  showPage(prevIndex, "prev");
  current = prevIndex;
});

// === Efecto Parallax en el fondo ===
document.addEventListener("mousemove", e => {
  const moveX = (e.clientX / window.innerWidth - 0.5) * 10;
  const moveY = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 + moveX}% ${50 + moveY}%`;
});

// === Efecto de aparición en la galería ===
const galleryImgs = document.querySelectorAll(".gallery-grid img");

function revealGallery() {
  galleryImgs.forEach(img => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      img.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealGallery);
revealGallery();
