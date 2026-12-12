const cards = [...document.querySelectorAll(".photo-card")];
const filters = [...document.querySelectorAll(".filter")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const caption = document.getElementById("lightbox-caption");
let visibleCards = cards;
let currentIndex = 0;

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
    visibleCards = cards.filter(card => !card.classList.contains("hidden"));
  });
});

function showImage(index) {
  currentIndex = (index + visibleCards.length) % visibleCards.length;
  const card = visibleCards[currentIndex];
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  caption.textContent = card.querySelector("h2").textContent;
}
function openLightbox(card) {
  visibleCards = cards.filter(item => !item.classList.contains("hidden"));
  showImage(visibleCards.indexOf(card));
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
cards.forEach(card => card.addEventListener("click", () => openLightbox(card)));
document.getElementById("close").addEventListener("click", closeLightbox);
document.getElementById("previous").addEventListener("click", () => showImage(currentIndex - 1));
document.getElementById("next").addEventListener("click", () => showImage(currentIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  if (event.key === "ArrowRight") showImage(currentIndex + 1);
});
