document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar scroll background, active link highlight & scroll-to-top button
  const navbar = document.getElementById("navbar");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const navLinks = document.querySelectorAll(".nav-link-item");
  const sections = document.querySelectorAll("section[id]");
  const navMenu = document.getElementById("navMenu");

  const handleScroll = () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 50);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", y > 400);

    let currentId = "";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 140) currentId = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Collapse mobile menu after clicking a nav link
  document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu && navMenu.classList.contains("show") && window.bootstrap) {
        const instance =
          bootstrap.Collapse.getInstance(navMenu) ||
          new bootstrap.Collapse(navMenu, { toggle: false });
        instance.hide();
      }
    });
  });

  // 2. Hero typing effect
  const typedEl = document.getElementById("typed-text");
  if (typedEl) {
    const roles = [
      "Embedded Systems Engineer",
      "Automotive Firmware Developer",
      "ADAS & Model-Based Design",
      "FPGA / VHDL & DSP Enthusiast",
      "PCB Hardware Designer"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      let delay = deleting ? 40 : 75;

      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 350;
      } else {
        charIdx += deleting ? -1 : 1;
      }

      typedEl.textContent = current.substring(0, charIdx);
      setTimeout(tick, delay);
    };

    tick();
  }

  // 3. Reveal sections, timeline items, and project cards on scroll
  const animatedItems = document.querySelectorAll(".reveal, .timeline-item, .project-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );
    animatedItems.forEach((el) => observer.observe(el));
  } else {
    animatedItems.forEach((el) => el.classList.add("visible"));
  }

  // 4. Project category filter buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const matches = filter === "all" || categories.includes(filter);
        if (matches) {
          card.classList.remove("is-hidden");
          card.classList.add("visible");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // 5. Contact form validation + mailto handoff
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");
    const successAlert = document.getElementById("formSuccess");
    const errorAlert = document.getElementById("formError");
    const submitBtn = contactForm.querySelector(".btn-submit");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (successAlert) successAlert.style.display = "none";
      if (errorAlert) errorAlert.style.display = "none";

      const name = (nameInput?.value || "").trim();
      const email = (emailInput?.value || "").trim();
      const subject = (subjectInput?.value || "").trim() || "Portfolio Contact";
      const message = (messageInput?.value || "").trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      nameInput?.classList.toggle("is-invalid", !name);
      emailInput?.classList.toggle("is-invalid", !emailValid);
      messageInput?.classList.toggle("is-invalid", !message);

      if (!name || !emailValid || !message) {
        if (errorAlert) {
          errorAlert.innerHTML =
            '<i class="fas fa-exclamation-circle"></i> Please fill in your name, a valid email address, and a message.';
          errorAlert.style.display = "flex";
        }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        window.location.href = `mailto:oussamaelhabchi30@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;

        if (successAlert) {
          successAlert.innerHTML =
            '<i class="fas fa-check-circle"></i> Opening your email app with the message ready to send to oussamaelhabchi30@gmail.com.';
          successAlert.style.display = "flex";
        }
        contactForm.reset();
      } catch {
        if (errorAlert) errorAlert.style.display = "flex";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // 6. Close image zoom modal with Escape
  const zoomModal = document.getElementById("zoomModal");
  if (zoomModal) {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") zoomModal.style.display = "none";
    });
  }
});