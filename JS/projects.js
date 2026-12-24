/* ==========================================
   PROJECTS.JS — khusus halaman project (projects.html)
   Isi: data project + modal detail project.
   Butuh juga: js/common.js

   Isi data project di array PROJECTS di bawah ini.
   - drive : tempel link Google Drive project (kosongkan jika belum ada)
   - images: daftar gambar (1 gambar = tanpa thumbnail, >1 = ada thumbnail)
========================================== */

const PROJECTS = [
  {
    category: "Pengecekan Apps",
    title: "QA Manual Testing",
    description:
      "Project pengujian manual yang saya kerjakan selama Bootcamp QA Engineer. Saya menguji fungsi aplikasi secara manual, mendokumentasikan temuan bug secara terstruktur agar mudah ditindaklanjuti tim pengembang, dan melakukan pengujian API untuk memastikan respons yang dihasilkan sesuai kebutuhan. Seluruh hasilnya tersaji dalam laporan dan spreadsheet pendukung yang bisa dibuka langsung dari Google Drive.",
    tags: ["Manual Testing", "Bug Report", "API Testing", "QA"],
    images: ["/img/fotoCardprojct1.png"],
    drive:
      "https://drive.google.com/drive/folders/1gzDpF5t5DHzj6ZNJJ71iFaM2scw1DaJs?usp=sharing",
  },
  {
    category: "WEB DEVELOPMENT",
    title: "Kas Usaha Karang Taruna",
    
    description:
     `Aplikasi web pencatatan keuangan dan pengelolaan usaha yang saya kembangkan untuk membantu operasional warung Karang Taruna di Desa Leuwikidang. Project ini dibuat berdasarkan kebutuhan pengelolaan usaha secara langsung agar pencatatan keuangan dan stok barang menjadi lebih praktis dan terorganisir.

Aplikasi ini dilengkapi dashboard untuk memantau kondisi keuangan, pencatatan transaksi uang masuk dan keluar, manajemen produk dan stok barang, serta pengelolaan kasbon pelanggan.

Untuk memudahkan pengenalan aplikasi, saya juga mengembangkan Demo Mode yang memungkinkan pengunjung mencoba berbagai fitur menggunakan data simulasi tanpa memengaruhi data aplikasi utama.`,
    features: [
      "Dashboard ringkasan keuangan.",
      "Pencatatan transaksi masuk dan keluar.",
      "Manajemen produk dan stok barang.",
      "Pengelolaan kasbon pelanggan.",
      "Rekap transaksi.",
      "Demo Mode dengan data simulasi dan fitur reset.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    images: ["img/project-2-dashboard.png"],
    url: "https://muhammadmuftee.github.io/kaskarangtaruna/?demo=1#dashboard",
    note: "Dibuka di tab baru (Demo Mode).",
  },
  {
    category: "Belum tersedia",
    title: ". . .",
    description: ". . .",
    tags: [],
    images: ["images/project-3.png"],
    drive: "",
  },
  {
    category: "Belum tersedia",
    title: ". . .",
    description: ". . .",
    tags: [],
    images: ["images/project-4.png"],
    drive: "",
  },
];

(function () {
  const overlay = document.getElementById("projectModal");
  if (!overlay) return;

  const card = overlay.querySelector(".project-modal-card");
  const closeBtn = overlay.querySelector(".project-modal-close");
  const preview = overlay.querySelector(".pm-preview");
  const numberEl = overlay.querySelector(".pm-number");
  const imageEl = overlay.querySelector(".pm-image");
  const thumbsEl = overlay.querySelector(".pm-thumbs");
  const categoryEl = overlay.querySelector(".pm-category");
  const titleEl = overlay.querySelector(".pm-title");
  const descEl = overlay.querySelector(".pm-desc");
  const featuresWrap = overlay.querySelector(".pm-features");
  const featuresListEl = overlay.querySelector(".pm-features-list");
  const tagsEl = overlay.querySelector(".pm-tags");
  const openLink = overlay.querySelector(".pm-open");
  const noteEl = overlay.querySelector(".pm-note");

  let lastFocus = null;
  let closeTimer = null;

  function showImage(src) {
    imageEl.hidden = false;
    imageEl.onerror = () => {
      imageEl.hidden = true; // tampilkan placeholder angka
    };
    imageEl.src = src;
  }

  function fill(index) {
    const p = PROJECTS[index];
    if (!p) return false;

    numberEl.textContent = String(index + 1).padStart(2, "0");
    categoryEl.textContent = p.category;
    titleEl.textContent = p.title;
    descEl.textContent = p.description;
    imageEl.alt = "Tampilan " + p.title;

    // Gambar utama + thumbnail (jika lebih dari satu)
    thumbsEl.innerHTML = "";
    showImage(p.images[0]);
    if (p.images.length > 1) {
      p.images.forEach((src, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pm-thumb" + (i === 0 ? " is-active" : "");
        b.setAttribute("aria-label", "Gambar " + (i + 1));
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        im.onerror = () => im.remove();
        b.appendChild(im);
        b.addEventListener("click", () => {
          thumbsEl
            .querySelectorAll(".pm-thumb")
            .forEach((t) => t.classList.remove("is-active"));
          b.classList.add("is-active");
          showImage(src);
        });
        thumbsEl.appendChild(b);
      });
    }

    // Fitur utama (opsional, tidak mengubah modal project tanpa features)
    if (featuresWrap && featuresListEl) {
      featuresListEl.innerHTML = "";
      const features = Array.isArray(p.features) ? p.features : [];
      features.forEach((f) => {
        const li = document.createElement("li");
        li.textContent = f;
        featuresListEl.appendChild(li);
      });
      featuresWrap.hidden = features.length === 0;
    }

    // Tag teknologi
    tagsEl.innerHTML = "";
    p.tags.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      tagsEl.appendChild(li);
    });
    tagsEl.hidden = p.tags.length === 0;

    // Tombol buka project (Demo website atau Google Drive)
    const targetUrl = p.url || p.drive;
    if (targetUrl) {
      openLink.href = targetUrl;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      openLink.removeAttribute("aria-disabled");
      openLink.classList.remove("is-disabled");
      openLink.textContent = "Lihat Project ↗";
      noteEl.textContent = p.note || "Dibuka di tab baru (Google Drive).";
    } else {
      openLink.removeAttribute("href");
      openLink.setAttribute("aria-disabled", "true");
      openLink.classList.add("is-disabled");
      openLink.textContent = "Link project belum tersedia";
      noteEl.textContent = "";
    }
    return true;
  }

  function open(index, trigger) {
    if (!fill(index)) return;
    clearTimeout(closeTimer);
    lastFocus = trigger || document.activeElement;
    card.scrollTop = 0;
    overlay.classList.remove("is-closing");
    overlay.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    // frame berikutnya agar transisi berjalan
    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      card.focus({ preventScroll: true });
    });
  }

  function close() {
    if (!overlay.classList.contains("is-open")) return;
    overlay.classList.add("is-closing");
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    closeTimer = setTimeout(() => {
      overlay.classList.remove("is-closing");
      if (lastFocus && lastFocus.focus)
        lastFocus.focus({ preventScroll: true });
    }, 350);
  }

  // Buka dari kartu
  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      open(Number(el.dataset.project) - 1, el);
    });
  });

  // Tutup: tombol X, klik area blur, atau Escape
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      close();
      return;
    }
    // Jaga fokus Tab tetap di dalam modal
    if (e.key === "Tab") {
      const f = [
        ...card.querySelectorAll("a[href], button:not([disabled])"),
      ].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (
        e.shiftKey &&
        (document.activeElement === first || document.activeElement === card)
      ) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Tombol disabled tidak boleh diklik
  openLink.addEventListener("click", (e) => {
    if (openLink.classList.contains("is-disabled")) e.preventDefault();
  });
})();
