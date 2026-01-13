// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.onclick = () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
};

// Gallery filter
const buttons = document.querySelectorAll(".filter-buttons button");
const images = document.querySelectorAll(".gallery-grid img");

buttons.forEach(btn => {
  btn.onclick = () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    images.forEach(img => {
      img.style.display =
        filter === "all" || img.dataset.category === filter
        ? "block" : "none";
    });
  };
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const close = document.getElementById("closeLightbox");

images.forEach(img => {
  img.onclick = () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  };
});

close.onclick = () => lightbox.style.display = "none";
