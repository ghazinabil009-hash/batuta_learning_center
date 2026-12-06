// =========================================================
// Batuta Learning Center — Skrip Interaktif
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const WA_NUMBER = "6281213718549";

  // 1. Sticky Header Shadow
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Filter Produk / Jenjang (produk.html)
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const programItems = document.querySelectorAll("[data-category]");
  if (filterBtns.length && programItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        programItems.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const show = target === "all" || categories.includes(target);
          card.style.display = show ? "flex" : "none";
        });
      });
    });
  }

  // 4. Accordion FAQ (cara-pesan.html)
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    if (item.classList.contains("open")) {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }

    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherAns = other.querySelector(".faq-answer");
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (willOpen) {
        item.classList.add("open");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".faq-item.open .faq-answer").forEach((openAns) => {
      openAns.style.maxHeight = `${openAns.scrollHeight}px`;
    });
  });

  // 5. WhatsApp Form Builder (cara-pesan.html & kontak.html)
  const waForms = document.querySelectorAll(".wa-builder-form");
  waForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = (form.querySelector("[name='nama']")?.value || "").trim();
      const jenjang = (form.querySelector("[name='jenjang']")?.value || "").trim();
      const program = (form.querySelector("[name='program']")?.value || "").trim();
      const jadwal = (form.querySelector("[name='jadwal']")?.value || "").trim();
      const catatan = (form.querySelector("[name='catatan']")?.value || "").trim();

      const lines = [
        "Halo Batuta Learning Center,",
        "Saya ingin mendaftar / berkonsultasi mengenai program bimbel.",
        "",
        nama ? `*Nama Siswa:* ${nama}` : null,
        jenjang ? `*Jenjang:* ${jenjang}` : null,
        program ? `*Program:* ${program}` : null,
        jadwal ? `*Jadwal Diinginkan:* ${jadwal}` : null,
        catatan ? `*Catatan:* ${catatan}` : null,
        "",
        "Mohon informasi lebih lanjut ya. Terima kasih!",
      ].filter(Boolean);

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      const opened = window.open(url, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = url;
      }
    });
  });

  // 6. Copy WhatsApp Number Button (kontak.html)
  const copyBtn = document.getElementById("copyWaBtn");
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("081213718549");
        showToast("Nomor WhatsApp 081213718549 berhasil disalin!");
      } catch {
        showToast("Nomor WhatsApp: 081213718549");
      }
    });
  }
});
