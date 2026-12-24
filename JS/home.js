/* ==========================================
   HOME.JS — khusus halaman beranda (index.html)
   Isi: efek mengetik hero, smooth scroll, parallax,
        tilt foto, data tech stack, dan modal tech stack.
   Butuh juga: js/common.js
========================================== */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ==========================================
   1. TYPEWRITER HERO (SINGLE CLEAN LOOP)
========================================== */

const titleLines = document.querySelectorAll(".hero-title-live .title-line");
let typewriterRunId = 0;
let activeTimerId = null;

function waitFor(ms) {
  return new Promise((resolve) => {
    activeTimerId = window.setTimeout(() => {
      activeTimerId = null;
      resolve();
    }, ms);
  });
}

function stopTypewriter() {
  typewriterRunId += 1;
  if (activeTimerId !== null) {
    window.clearTimeout(activeTimerId);
    activeTimerId = null;
  }
}

function setActiveCursorLine(activeLine) {
  titleLines.forEach((line) => {
    line.classList.toggle("is-typing", line === activeLine);
  });
}

async function startTypewriter() {
  if (!titleLines.length) return;

  stopTypewriter();
  const currentRunId = typewriterRunId;

  const lineEntries = [...titleLines].map((lineEl) => {
    const textEl = lineEl.querySelector(".typing-line");
    return {
      lineEl,
      textEl,
      text: textEl?.dataset.text || ""
    };
  });

  if (prefersReducedMotion) {
    lineEntries.forEach(({ lineEl, textEl, text }) => {
      if (textEl) textEl.textContent = text;
      lineEl.classList.remove("is-typing");
    });
    return;
  }

  const typingSpeed = 95;
  const deletingSpeed = 45;
  const lineDelay = 140;
  const typingPause = 1800;
  const deletingPause = 550;

  lineEntries.forEach(({ lineEl, textEl }) => {
    if (textEl) textEl.textContent = "";
    lineEl.classList.remove("is-typing");
  });

  while (currentRunId === typewriterRunId) {
    // Fase mengetik baris per baris
    for (let i = 0; i < lineEntries.length; i++) {
      if (currentRunId !== typewriterRunId) return;

      const { lineEl, textEl, text } = lineEntries[i];
      if (!textEl) continue;

      setActiveCursorLine(lineEl);

      for (const character of text) {
        if (currentRunId !== typewriterRunId) return;
        textEl.textContent += character;
        await waitFor(typingSpeed);
      }

      await waitFor(lineDelay);
    }

    if (currentRunId !== typewriterRunId) return;
    await waitFor(typingPause);

    // Fase menghapus dari baris terakhir
    for (let i = lineEntries.length - 1; i >= 0; i--) {
      if (currentRunId !== typewriterRunId) return;

      const { lineEl, textEl } = lineEntries[i];
      if (!textEl) continue;

      setActiveCursorLine(lineEl);

      while (textEl.textContent.length > 0) {
        if (currentRunId !== typewriterRunId) return;
        const characters = [...textEl.textContent];
        characters.pop();
        textEl.textContent = characters.join("");
        await waitFor(deletingSpeed);
      }

      lineEl.classList.remove("is-typing");
      await waitFor(lineDelay);
    }

    if (currentRunId !== typewriterRunId) return;
    await waitFor(deletingPause);
  }
}

startTypewriter();

/* ==========================================
   2. SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#" || !targetId.startsWith("#")) return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });
});

/* ==========================================
   3. SCROLL PARALLAX
========================================== */

const parallaxElements = document.querySelectorAll("[data-parallax]");
let parallaxFrame = null;

function updateParallax() {
  if (window.innerWidth <= 768) {
    parallaxElements.forEach((element) => {
      element.style.setProperty("--parallax-y", "0px");
    });
    parallaxFrame = null;
    return;
  }

  const viewportHeight = window.innerHeight;

  parallaxElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const speed = parseFloat(element.dataset.parallax) || 0;
    const elementCenter = rect.top + rect.height / 2;
    const distance = (viewportHeight / 2 - elementCenter) * speed;
    const movement = Math.max(-30, Math.min(30, distance));

    element.style.setProperty("--parallax-y", `${movement}px`);
  });

  parallaxFrame = null;
}

function requestParallaxUpdate() {
  if (prefersReducedMotion) return;
  if (!parallaxFrame) {
    parallaxFrame = requestAnimationFrame(updateParallax);
  }
}

if (!prefersReducedMotion && parallaxElements.length) {
  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  updateParallax();
}

/* ==========================================
   4. HERO IMAGE TILT
========================================== */

const visual = document.querySelector(".visual");
const photoFrame = document.querySelector(".photo-frame");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (visual && photoFrame && canHover && !prefersReducedMotion) {
  visual.addEventListener("pointermove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 6;
    const rotateY = (x - 0.5) * 6;

    photoFrame.style.setProperty("--tilt-x", `${rotateX}deg`);
    photoFrame.style.setProperty("--tilt-y", `${rotateY}deg`);
  });

  visual.addEventListener("pointerleave", () => {
    photoFrame.style.setProperty("--tilt-x", "0deg");
    photoFrame.style.setProperty("--tilt-y", "0deg");
  });
}

/* ==========================================
   5. TECH DATA (MODAL CONTENT)
========================================== */

const techData = {
  html: {
    name: "HTML5",
    iconClass: "devicon-html5-plain colored",
    level: "Core",
    desc: "HTML5 adalah bahasa markup utama untuk menyusun struktur dan makna konten pada halaman web. Dengan elemen semantik yang tepat, website menjadi lebih rapi, mudah diakses, dan ramah mesin pencari.",
    uses: [
      "Menyusun struktur halaman portofolio dan landing page secara semantik",
      "Mengatur elemen aksesibilitas seperti landmark, heading, dan atribut ARIA",
      "Menyusun formulir dan konten multimedia yang terstruktur"
    ]
  },
  css: {
    name: "CSS3",
    iconClass: "devicon-css3-plain colored",
    level: "Core",
    desc: "CSS3 digunakan untuk mengatur tata letak, tipografi, warna, dan responsivitas tampilan website. Teknologi ini memungkinkan desain visual yang konsisten di berbagai ukuran layar.",
    uses: [
      "Membangun layout modern menggunakan CSS Grid dan Flexbox",
      "Membuat transisi halus, animasi dekoratif, dan desain responsif",
      "Mengelola variabel warna serta konsistensi skala tipografi"
    ]
  },
  tailwind: {
    name: "Tailwind CSS",
    iconClass: "devicon-tailwindcss-original colored",
    level: "Core",
    desc: "Tailwind CSS adalah framework CSS berbasis utility-first yang mempercepat pembuatan antarmuka modern langsung dari markup. Pendekatannya membantu menjaga konsistensi spacing, warna, dan responsivitas.",
    uses: [
      "Merancang komponen UI kustom dengan cepat tanpa menulis CSS berulang",
      "Membangun tampilan responsif memakai utility breakpoint bawaan",
      "Menjaga sistem desain agar tetap konsisten dan mudah dirawat"
    ]
  },
  bootstrap: {
    name: "Bootstrap 5",
    iconClass: "devicon-bootstrap-plain colored",
    level: "Core",
    desc: "Bootstrap 5 adalah framework frontend yang menyediakan sistem grid responsif serta beragam komponen siap pakai tanpa ketergantungan jQuery. Sangat membantu untuk membangun antarmuka yang rapi dengan efisien.",
    uses: [
      "Menyusun grid multi-kolom yang cepat beradaptasi di mobile hingga desktop",
      "Memanfaatkan komponen navbar, card, dan utilitas spacing siap pakai",
      "Mempercepat prototyping tampilan aplikasi web yang terstruktur"
    ]
  },
  javascript: {
    name: "JavaScript",
    iconClass: "devicon-javascript-plain colored",
    level: "Currently Improving",
    desc: "JavaScript adalah bahasa pemrograman utama di browser untuk menghidupkan halaman web dengan logika dan interaksi dinamis. Saat ini saya sedang aktif mempelajarinya secara mendalam untuk membangun website yang lebih interaktif, responsif terhadap aksi pengguna, dan terstruktur rapi.",
    uses: [
      "Mengelola manipulasi DOM, event handling, dan komponen interaktif seperti modal",
      "Membangun animasi berbasis IntersectionObserver dan kontrol state UI",
      "Memperkuat fondasi logika frontend menuju pengembangan aplikasi web modern"
    ]
  },
  php: {
    name: "PHP",
    iconClass: "devicon-php-plain colored",
    level: "Familiar",
    desc: "PHP adalah bahasa pemrograman sisi server yang umum dipakai untuk mengembangkan aplikasi web dinamis dan pengolahan data backend. Saya pernah mempelajarinya untuk memahami alur kerja server dan rendering data.",
    uses: [
      "Memproses input form serta validasi data di sisi server",
      "Menghubungkan halaman web dengan database untuk fitur CRUD dasar",
      "Memahami arsitektur dasar request-response pada aplikasi web"
    ]
  },
  mysql: {
    name: "MySQL",
    iconClass: "devicon-mysql-original colored",
    level: "Familiar",
    desc: "MySQL adalah sistem manajemen basis data relasional (RDBMS) yang menggunakan bahasa SQL untuk menyimpan dan mengelola data terstruktur. Saya memahaminya sebagai fondasi penyimpanan data aplikasi web.",
    uses: [
      "Merancang tabel relasional dan relasi antar entitas data",
      "Menjalankan query SQL dasar untuk mengambil, menambah, dan memperbarui data",
      "Mendukung penyimpanan data pada proyek latihan web dinamis"
    ]
  },
  git: {
    name: "Git",
    iconClass: "devicon-git-plain colored",
    level: "Familiar",
    desc: "Git adalah sistem kontrol versi terdistribusi untuk mencatat riwayat perubahan kode selama proses pengembangan. Dengan Git, pengelolaan fitur dan perbaikan bug menjadi jauh lebih aman dan terorganisir.",
    uses: [
      "Mencatat riwayat perubahan kode melalui commit yang rapi",
      "Mengelola branch untuk eksperimen atau pengerjaan fitur terpisah",
      "Mengembalikan perubahan kode apabila terjadi kesalahan saat pengembangan"
    ]
  },
  github: {
    name: "GitHub",
    iconClass: "devicon-github-original",
    level: "Familiar",
    desc: "GitHub adalah platform hosting repository berbasis Git yang memudahkan penyimpanan proyek, dokumentasi, dan kolaborasi antar developer. Platform ini juga menjadi tempat saya mendokumentasikan progres belajar dan portofolio.",
    uses: [
      "Menyimpan dan mencadangkan repository proyek secara online",
      "Mengelola kolaborasi kode melalui pull request dan riwayat commit",
      "Menampilkan proyek dan portofolio kode kepada publik"
    ]
  }
};

/* ==========================================
   6. INTERACTIVE TECH MODAL
========================================== */

const skillCards = document.querySelectorAll(".skill-item[data-tech]");
const modalOverlay = document.getElementById("tech-modal");
const modalCard = modalOverlay?.querySelector(".tech-modal-card");
const modalCloseBtn = document.getElementById("tech-modal-close");
const modalIcon = document.getElementById("tech-modal-icon");
const modalLevel = document.getElementById("tech-modal-level");
const modalTitle = document.getElementById("tech-modal-title");
const modalDesc = document.getElementById("tech-modal-desc");
const modalUsesList = document.getElementById("tech-modal-uses-list");

let lastFocusedTrigger = null;
let closeTimeoutId = null;
const MODAL_ANIMATION_MS = 470;

function lockBodyScroll() {
  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
}

/* Animasi buka kartu: hitung posisi awal dari kartu yang diklik (FLIP) */
function setFlipOrigin(triggerEl, modalRect) {
  if (!modalCard) return;

  if (!triggerEl || typeof triggerEl.getBoundingClientRect !== "function" || !modalRect.width || !modalRect.height) {
    modalCard.style.setProperty("--flip-x", "0px");
    modalCard.style.setProperty("--flip-y", "24px");
    modalCard.style.setProperty("--flip-sx", "0.88");
    modalCard.style.setProperty("--flip-sy", "0.88");
    return;
  }

  const cardRect = triggerEl.getBoundingClientRect();
  const cardCenterX = cardRect.left + cardRect.width / 2;
  const cardCenterY = cardRect.top + cardRect.height / 2;
  const modalCenterX = modalRect.left + modalRect.width / 2;
  const modalCenterY = modalRect.top + modalRect.height / 2;

  const deltaX = cardCenterX - modalCenterX;
  const deltaY = cardCenterY - modalCenterY;
  const scaleX = Math.max(0.2, Math.min(1, cardRect.width / modalRect.width));
  const scaleY = Math.max(0.15, Math.min(1, cardRect.height / modalRect.height));

  modalCard.style.setProperty("--flip-x", `${deltaX.toFixed(2)}px`);
  modalCard.style.setProperty("--flip-y", `${deltaY.toFixed(2)}px`);
  modalCard.style.setProperty("--flip-sx", scaleX.toFixed(4));
  modalCard.style.setProperty("--flip-sy", scaleY.toFixed(4));
}

function clearFlipOrigin() {
  if (!modalCard) return;
  modalCard.style.removeProperty("--flip-x");
  modalCard.style.removeProperty("--flip-y");
  modalCard.style.removeProperty("--flip-sx");
  modalCard.style.removeProperty("--flip-sy");
}

function populateModal(data) {
  if (!modalIcon || !modalLevel || !modalTitle || !modalDesc || !modalUsesList) {
    return;
  }

  // Render ikon
  modalIcon.replaceChildren();
  const iconEl = document.createElement("i");
  iconEl.className = data.iconClass;
  iconEl.setAttribute("aria-hidden", "true");
  modalIcon.appendChild(iconEl);

  // Render badge, judul, dan deskripsi
  modalLevel.textContent = data.level;
  modalTitle.textContent = data.name;
  modalDesc.textContent = data.desc;

  // Render poin penggunaan
  modalUsesList.replaceChildren();
  data.uses.forEach((useText) => {
    const li = document.createElement("li");
    li.textContent = useText;
    modalUsesList.appendChild(li);
  });
}

function openTechModal(techKey, triggerEl) {
  if (!modalOverlay || !modalCard) return;

  const data = techData[techKey];
  if (!data) return;

  if (closeTimeoutId !== null) {
    window.clearTimeout(closeTimeoutId);
    closeTimeoutId = null;
  }

  modalOverlay.classList.remove("is-closing", "is-preparing", "is-ready");
  lastFocusedTrigger = triggerEl || document.activeElement;
  populateModal(data);
  lockBodyScroll();

  if (prefersReducedMotion) {
    modalOverlay.classList.add("is-open");
    modalOverlay.setAttribute("aria-hidden", "false");
  } else {
    /* Animasi buka kartu: ukur posisi target di tengah, mulai dari kartu asal */
    modalOverlay.classList.add("is-preparing");
    const targetRect = modalCard.getBoundingClientRect();
    setFlipOrigin(lastFocusedTrigger, targetRect);

    modalOverlay.classList.remove("is-preparing");
    modalOverlay.classList.add("is-ready");
    void modalCard.offsetWidth;

    modalOverlay.classList.remove("is-ready");
    modalOverlay.classList.add("is-open");
    modalOverlay.setAttribute("aria-hidden", "false");
  }

  // Pindahkan fokus ke tombol tutup di dalam modal setelah frame terbuka
  window.requestAnimationFrame(() => {
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    } else {
      modalCard.focus();
    }
  });
}

function closeTechModal() {
  if (!modalOverlay || !modalOverlay.classList.contains("is-open")) return;

  const triggerToRestore = lastFocusedTrigger;
  modalOverlay.setAttribute("aria-hidden", "true");

  if (triggerToRestore && typeof triggerToRestore.focus === "function") {
    triggerToRestore.focus({ preventScroll: true });
  }

  if (prefersReducedMotion) {
    modalOverlay.classList.remove("is-open", "is-closing", "is-preparing", "is-ready");
    clearFlipOrigin();
    unlockBodyScroll();
    lastFocusedTrigger = null;
    return;
  }

  /* Animasi tutup kartu: kembali ke posisi kartu asal sebelum disembunyikan */
  const currentRect = modalCard.getBoundingClientRect();
  setFlipOrigin(triggerToRestore, currentRect);

  modalOverlay.classList.remove("is-open");
  modalOverlay.classList.add("is-closing");

  closeTimeoutId = window.setTimeout(() => {
    modalOverlay.classList.remove("is-closing");
    clearFlipOrigin();
    unlockBodyScroll();
    lastFocusedTrigger = null;
    closeTimeoutId = null;
  }, MODAL_ANIMATION_MS);
}

if (modalOverlay && modalCard) {
  // Klik dan keyboard pada setiap kartu teknologi
  skillCards.forEach((card) => {
    card.addEventListener("click", () => {
      openTechModal(card.dataset.tech, card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTechModal(card.dataset.tech, card);
      }
    });
  });

  // Tutup lewat tombol X
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeTechModal);
  }

  // Tutup saat klik area overlay di luar kotak modal
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
      closeTechModal();
    }
  });

  // Cegah wheel scroll menembus ke halaman belakang saat modal terbuka
  modalOverlay.addEventListener(
    "wheel",
    (event) => {
      const canModalScroll = modalCard.scrollHeight > modalCard.clientHeight;
      if (!canModalScroll || !modalCard.contains(event.target)) {
        event.preventDefault();
      }
    },
    { passive: false }
  );

  // Tutup dengan Escape & trap fokus Tab di dalam modal
  document.addEventListener("keydown", (event) => {
    if (!modalOverlay.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeTechModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = modalCard.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable.length) {
        event.preventDefault();
        modalCard.focus();
        return;
      }

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    }
  });
}

/* ==========================================
   7. INTERACTIVE EDUCATION TIMELINE
========================================== */

const educationTimeline = document.getElementById("educationTimeline");

if (educationTimeline) {
  function setEduItemState(item, isActive) {
    const trigger = item.querySelector(".edu-trigger");
    const detailWrap = item.querySelector(".edu-detail-wrap");

    item.classList.toggle("is-active", isActive);
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(isActive));
    }
    if (detailWrap) {
      detailWrap.setAttribute("aria-hidden", String(!isActive));
    }
  }

  educationTimeline.addEventListener("click", (event) => {
    const trigger = event.target.closest(".edu-trigger");
    if (!trigger || !educationTimeline.contains(trigger)) return;

    const clickedItem = trigger.closest(".edu-item");
    if (!clickedItem) return;

    const wasActive = clickedItem.classList.contains("is-active");

    educationTimeline.querySelectorAll(".edu-item.is-active").forEach((item) => {
      setEduItemState(item, false);
    });

    if (!wasActive) {
      setEduItemState(clickedItem, true);
    }
  });
}
