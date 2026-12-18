(() => {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const toast = document.getElementById("toast");
  let toastTimer;

  function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach(link => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
  }

  document.querySelectorAll(".choose-plan").forEach(button => {
    button.addEventListener("click", () => {
      const plan = button.dataset.plan;
      const subject = document.getElementById("subject");
      subject.value = "مشاوره عضویت";
      document.getElementById("message").value = `برای عضویت در پلن ${plan} راهنمایی می‌خواهم.`;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      showToast(`پلن ${plan} انتخاب شد. فرم تماس را تکمیل کن.`);
    });
  });

  document.querySelectorAll("[data-program]").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("subject").value = "انتخاب برنامه تمرینی";
      document.getElementById("message").value = `برای برنامه ${link.dataset.program} راهنمایی می‌خواهم.`;
    });
  });

  document.querySelectorAll("[data-trainer]").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("subject").value = "دریافت مشاوره مربی";
      document.getElementById("message").value = `برای دریافت مشاوره از ${link.dataset.trainer} تماس بگیرید.`;
    });
  });

  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const phoneInput = document.getElementById("phone");

  function normalizeDigits(value) {
    return value.replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    feedback.classList.remove("error");

    const name = document.getElementById("fullName").value.trim();
    const phone = normalizeDigits(phoneInput.value).replace(/[^\d+]/g, "");
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (name.length < 3) return setError("نام و نام خانوادگی را کامل وارد کن.");
    if (!/^(\+98|0)?9\d{9}$/.test(phone)) return setError("شماره موبایل معتبر وارد کن.");
    if (!subject) return setError("موضوع پیام را انتخاب کن.");
    if (message.length < 10) return setError("متن پیام باید حداقل ۱۰ کاراکتر باشد.");

    feedback.textContent = "اطلاعات فرم معتبر است. برای ارسال واقعی، بک‌اند یا سرویس فرم به پروژه متصل کن.";
    showToast("فرم با موفقیت اعتبارسنجی شد.");
  });

  function setError(message) {
    feedback.textContent = message;
    feedback.classList.add("error");
  }

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

  document.getElementById("currentYear").textContent = new Date().getFullYear();
})();
