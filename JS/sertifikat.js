/* =====================================
   CERTIFICATE DATA
===================================== */

const CERTIFICATES = [
  {
    title: "QA Engineer Bootcamp",
    issuer: "NusaCodes",
    category: "QA ENGINEERING",
    date: "2026",
    description: "Pelatihan Quality Assurance dan Software Testing.",
    image: "img/certificates/sertifikat-1.png",
  },
  {
    title: "Sertifikat Kedua",
    issuer: "Nama Penyelenggara",
    category: "WEB DEVELOPMENT",
    date: "2026",
    description: "Deskripsi singkat sertifikat kedua.",
    image: "img/certificates/sertifikat-2.png",
  },
  {
    title: "Sertifikat Ketiga",
    issuer: "Nama Penyelenggara",
    category: "PROGRAMMING",
    date: "2025",
    description: "Deskripsi singkat sertifikat ketiga.",
    image: "img/certificates/sertifikat-3.png",
  },
  {
    title: "Sertifikat Keempat",
    issuer: "Nama Penyelenggara",
    category: "TECHNOLOGY",
    date: "2025",
    description: "Deskripsi singkat sertifikat keempat.",
    image: "img/certificates/sertifikat-4.png",
  },
  {
    title: "Sertifikat Kelima",
    issuer: "Nama Penyelenggara",
    category: "DEVELOPMENT",
    date: "2025",
    description: "Deskripsi singkat sertifikat kelima.",
    image: "img/certificates/sertifikat-5.png",
  },
];

/* =====================================
   ELEMENTS
===================================== */

const track = document.getElementById("sliderTrack");
const viewport = document.getElementById("sliderViewport");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const currentSlide = document.getElementById("currentSlide");
const totalSlides = document.getElementById("totalSlides");
const progressFill = document.getElementById("progressFill");

const lightbox = document.getElementById("certLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxIssuer = document.getElementById("lightboxIssuer");
const closeLightbox = document.getElementById("closeLightbox");

/* =====================================
   RENDER CERTIFICATES
===================================== */

function renderCertificates() {
  track.innerHTML = CERTIFICATES.map(
    (cert, index) => `
        <article class="certificate-card" data-index="${index}">

            <div class="certificate-image">
                <img
                    src="${cert.image}"
                    alt="${cert.title}"
                    draggable="false"
                    loading="${index > 1 ? "lazy" : "eager"}"
                >
            </div>

            <div class="certificate-details">

                <span class="certificate-category">
                    ${cert.category}
                </span>

                <h3>${cert.title}</h3>

                <p>${cert.description}</p>

                <span class="certificate-date">
                    ${cert.issuer} / ${cert.date}
                </span>

            </div>

        </article>
    `,
  ).join("");

  totalSlides.textContent = String(CERTIFICATES.length).padStart(2, "0");

  document.querySelectorAll(".certificate-image").forEach((item, index) => {
    item.addEventListener("click", () => {
      openLightbox(index);
    });
  });
}

/* =====================================
   FOCUS CAROUSEL LOGIC
===================================== */

let activeIndex = 0;

let isDragging = false;
let startX = 0;
let dragDistance = 0;

const SWIPE_THRESHOLD = 12;

/* =====================================
   UPDATE ACTIVE CARD
===================================== */

function updateSlider() {
  const cards = [...track.querySelectorAll(".certificate-card")];

  if (!cards.length) return;

  // Tentukan kelas setiap kartu
  cards.forEach((card, index) => {
    card.classList.remove("is-active", "is-next", "is-prev");

    if (index === activeIndex) {
      card.classList.add("is-active");
    } else if (index === activeIndex + 1) {
      card.classList.add("is-next");
    } else if (index === activeIndex - 1) {
      card.classList.add("is-prev");
    }
  });

  // Tunggu perubahan ukuran kartu
  requestAnimationFrame(() => {
    const activeCard = cards[activeIndex];

    if (!activeCard) return;

    const targetPosition = activeCard.offsetLeft;

    track.style.transform = `translateX(-${Math.max(0, targetPosition)}px)`;
  });

  // Update indikator
  currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");

  const progress = ((activeIndex + 1) / CERTIFICATES.length) * 100;

  progressFill.style.width = `${progress}%`;

  // Tombol navigasi
  prevBtn.disabled = activeIndex === 0;

  nextBtn.disabled = activeIndex === CERTIFICATES.length - 1;
}

/* =====================================
   NAVIGATION
===================================== */

function goNext() {
  if (activeIndex < CERTIFICATES.length - 1) {
    activeIndex++;

    updateSlider();
  }
}

function goPrev() {
  if (activeIndex > 0) {
    activeIndex--;

    updateSlider();
  }
}

nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);

/* =====================================
   DRAG & SWIPE
   SNAP TRANSITION
===================================== */

viewport.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;

  isDragging = true;

  startX = e.clientX;

  dragDistance = 0;

  viewport.classList.add("dragging");

  viewport.setPointerCapture(e.pointerId);
});

viewport.addEventListener("pointermove", (e) => {
  if (!isDragging) return;

  // Hanya menghitung arah dan jarak.
  // Tidak menggerakkan kartu mengikuti mouse.
  dragDistance = e.clientX - startX;
});

function finishDrag() {
  if (!isDragging) return;

  isDragging = false;

  viewport.classList.remove("dragging");

  if (Math.abs(dragDistance) >= SWIPE_THRESHOLD) {
    if (dragDistance < 0) {
      goNext();
    } else {
      goPrev();
    }

    // Mencegah lightbox terbuka setelah swipe.
    viewport.dataset.justDragged = "true";

    setTimeout(() => {
      delete viewport.dataset.justDragged;
    }, 150);
  }

  dragDistance = 0;
}

viewport.addEventListener("pointerup", finishDrag);

viewport.addEventListener("pointercancel", finishDrag);

/* =====================================
   PREVENT LIGHTBOX AFTER DRAG
===================================== */

viewport.addEventListener(
  "click",
  (e) => {
    if (viewport.dataset.justDragged === "true") {
      e.preventDefault();

      e.stopPropagation();
    }
  },
  true,
);

/* =====================================
   INITIALIZATION
===================================== */

renderCertificates();

requestAnimationFrame(() => {
  updateSlider();
});

window.addEventListener("resize", updateSlider);

/* =====================================
   LIGHTBOX
===================================== */

function openLightbox(index) {
  if (viewport.dataset.justDragged === "true") return;

  const cert = CERTIFICATES[index];

  lightboxImage.src = cert.image;
  lightboxTitle.textContent = cert.title;
  lightboxIssuer.textContent = `${cert.issuer} • ${cert.date}`;

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", closeModal);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

/* =====================================
   REVEAL ANIMATION
===================================== */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  },
);

document.querySelectorAll("[data-reveal]").forEach((element) => {
  revealObserver.observe(element);
});

/* =====================================
   INITIALIZATION
===================================== */

renderCertificates();

window.addEventListener("load", updateSlider);

window.addEventListener("resize", updateSlider);
