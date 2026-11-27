(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("sunIcon");
  const moonIcon = document.getElementById("moonIcon");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  }

  /* -------------------------------------------------------------------
     1. Dark Mode Toggle (persists in localStorage)
     ------------------------------------------------------------------- */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    sunIcon.hidden = !isDark;
    moonIcon.hidden = isDark;
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  const savedTheme = localStorage.getItem("pranacare-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("pranacare-theme", nextTheme);
    showToast(nextTheme === "dark" ? "Dark mode enabled" : "Light mode enabled");
  });

  /* -------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------- */
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* -------------------------------------------------------------------
     3. Scroll Reveal Animations & Active Nav Highlighting
     ------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  const navLinks = document.querySelectorAll("#desktopNav a");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = "";
    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* -------------------------------------------------------------------
     4. Service Card Quick-Select -> Scrolls & Pre-fills Booking Form
     ------------------------------------------------------------------- */
  const serviceSelect = document.getElementById("serviceSelect");
  const patientName = document.getElementById("patientName");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll("[data-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.getAttribute("data-service");
      serviceSelect.value = chosen;
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => patientName.focus({ preventScroll: true }), 450);
      showToast("Selected: " + chosen);
    });
  });

  /* -------------------------------------------------------------------
     5. Interactive Appointment Booking Form with Validation
     ------------------------------------------------------------------- */
  const bookingForm = document.getElementById("bookingForm");
  const patientPhone = document.getElementById("patientPhone");
  const visitDate = document.getElementById("visitDate");
  const patientNotes = document.getElementById("patientNotes");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummary = document.getElementById("bookingSummary");
  const whatsappConfirmLink = document.getElementById("whatsappConfirmLink");
  const resetBookingBtn = document.getElementById("resetBookingBtn");

  const fieldName = document.getElementById("fieldName");
  const fieldPhone = document.getElementById("fieldPhone");
  const fieldDate = document.getElementById("fieldDate");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const dateError = document.getElementById("dateError");

  // Prevent picking past dates
  const today = new Date().toISOString().split("T")[0];
  visitDate.setAttribute("min", today);
  visitDate.value = today;

  function setFieldError(wrapper, errorEl, msg) {
    if (msg) {
      wrapper.classList.add("has-error");
      errorEl.textContent = msg;
      return false;
    }
    wrapper.classList.remove("has-error");
    errorEl.textContent = "";
    return true;
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = patientName.value.trim();
    const phoneDigits = patientPhone.value.replace(/\D/g, "");
    const dateVal = visitDate.value;
    const serviceVal = serviceSelect.value;
    const notesVal = patientNotes.value.trim();

    const validName = setFieldError(
      fieldName,
      nameError,
      nameVal.length < 2 ? "Please enter your full name." : ""
    );

    const validPhone = setFieldError(
      fieldPhone,
      phoneError,
      phoneDigits.length < 10 ? "Please enter a valid 10-digit phone number." : ""
    );

    const validDate = setFieldError(
      fieldDate,
      dateError,
      !dateVal || dateVal < today ? "Please choose today or an upcoming date." : ""
    );

    if (!validName || !validPhone || !validDate) {
      showToast("Please check the highlighted fields.");
      return;
    }

    const formattedDate = new Date(dateVal + "T00:00:00").toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    bookingSummary.textContent =
      `Thank you, ${nameVal}! Your request for ${serviceVal} on ${formattedDate} has been logged for ${patientPhone.value.trim()}. Our clinic desk will call you shortly to confirm your slot.`;

    const waText = encodeURIComponent(
      `Hello PranaCare Dental, I'd like to confirm my appointment:\n` +
      `Name: ${nameVal}\nPhone: ${patientPhone.value.trim()}\nService: ${serviceVal}\nPreferred Date: ${formattedDate}` +
      (notesVal ? `\nNotes: ${notesVal}` : "")
    );
    whatsappConfirmLink.href = `https://wa.me/919823045120?text=${waText}`;

    bookingForm.style.display = "none";
    bookingSuccess.classList.add("show");
    showToast("Appointment request received!");
  });

  resetBookingBtn.addEventListener("click", () => {
    bookingForm.reset();
    visitDate.value = today;
    bookingSuccess.classList.remove("show");
    bookingForm.style.display = "grid";
    patientName.focus();
  });

  // Dynamic footer year
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
})();
