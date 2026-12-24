document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Scroll reveal observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 3. Support category filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const supportCards = document.querySelectorAll(".support-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      supportCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 4. Pre-fill participation form when clicking a support card
  const supportTypeSelect = document.getElementById("supportType");
  document.querySelectorAll(".select-support").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.topic;
      if (supportTypeSelect && topic) {
        supportTypeSelect.value = topic;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 5. Impact counters animation
  const counters = document.querySelectorAll(".counter");
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = "+" + Math.floor(progress * target).toLocaleString("en-US");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = "+" + target.toLocaleString("en-US");
      }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => {
      c.textContent = "+" + (c.dataset.target || "0");
    });
  }

  // 6. Form validation & submission feedback
  const form = document.getElementById("participationForm");
  const feedback = document.getElementById("formFeedback");

  if (form && feedback) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.fullName.value.trim();
      const phone = form.phone.value.trim();
      const type = form.supportType.value;

      if (!name || !phone || !type) {
        feedback.textContent = "يرجى تعبئة الاسم ورقم الهاتف واختيار نوع المشاركة.";
        feedback.className = "form-feedback error";
        return;
      }

      feedback.textContent = `شكراً لك يا ${name}، تم تسجيل طلبك (${type}) وسيتواصل معك فريق المبادرة قريباً.`;
      feedback.className = "form-feedback success";
      form.reset();
    });
  }

  // 7. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
