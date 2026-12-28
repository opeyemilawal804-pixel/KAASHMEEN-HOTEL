
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Gallery image viewer
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

// Demo enquiry form: no information is sent to the hotel.
document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const name = document.getElementById("guestName").value.trim();
  const note = document.getElementById("formNote");

  if (!name) return;

  note.textContent = "Thank you, " + name + ". This is a demonstration form. Connect the hotel's official enquiry service before publishing.";
  note.style.color = "#244d40";
  form.reset();
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();