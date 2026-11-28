
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const openButton = document.getElementById("openInvite");
  const invitation = document.getElementById("invitation");
  const guestNameElement = document.getElementById("guestName");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // =====================================
  // 1. NAMA TAMU DARI URL
  // Contoh: ?to=Rizki
  // =====================================

  if (guestNameElement) {
    const params = new URLSearchParams(window.location.search);

    const guestName = params.get("to") || params.get("nama");

    if (guestName && guestName.trim()) {
      guestNameElement.textContent = guestName
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 100);
    }
  }

  // =====================================
  // 2. BUKA UNDANGAN
  // =====================================

  if (openButton && invitation) {
    openButton.addEventListener("click", () => {

      // PENTING:
      // Hapus atribut hidden dari HTML asli.
      invitation.hidden = false;

      // Pastikan tidak tersembunyi oleh class CSS.
      invitation.classList.remove("hidden");

      // Perbarui status tombol.
      openButton.setAttribute("aria-expanded", "true");

      // Cegah klik berulang.
      openButton.disabled = true;

      // Scroll menuju isi undangan.
      invitation.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

      // Aktifkan animasi seluruh section.
      invitation.querySelectorAll(".section").forEach((section) => {
        section.classList.add("is-visible");
      });

      console.log("Undangan berhasil dibuka.");
    });
  }

  // =====================================
  // 3. ANIMASI SECTION SAAT SCROLL
  // =====================================

  const sections = document.querySelectorAll(
    "#invitation .section"
  );

  if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window
  ) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  } else {
    sections.forEach((section) => {
      section.classList.add("is-visible");
    });
  }

  // =====================================
  // 4. ANIMASI ELEMEN FLORAL
  // =====================================

  const floralElements = document.querySelectorAll(
    "#invitation .floral"
  );

  floralElements.forEach((floral) => {
    const section = floral.closest(".section");

    if (!section) return;

    if (section.classList.contains("is-visible")) {
      floral.classList.add("is-visible");
    } else {
      section.addEventListener("transitionend", () => {
        floral.classList.add("is-visible");
      }, { once: true });
    }
  });

  // =====================================
  // 5. CEK GAMBAR
  // =====================================

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      console.warn("Gambar gagal dimuat:", img.src);
    });
  });

  console.log("JavaScript undangan Bapak Saian aktif.");
});
