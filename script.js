/* ==========================================
   THE FRIENDS CATERER - MAIN SCRIPT (FIXED)
   ========================================== */

(function () {
  "use strict";

  /* ---- DOM References ---- */
  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const backToTop = document.getElementById("backToTop");
  const cursor = document.getElementById("cursor");
  const cursorDot = cursor ? cursor.querySelector(".cursor__dot") : null;
  const cursorOutline = cursor
    ? cursor.querySelector(".cursor__outline")
    : null;
  const bookingPopup = document.getElementById("bookingPopup");
  const bookingPopupOverlay = document.getElementById("bookingPopupOverlay");
  const openBookingPopup = document.getElementById("openBookingPopup");
  const closeBookingPopup = document.getElementById("closeBookingPopup");
  const popupBookingForm = document.getElementById("popupBookingForm");
  const bookingForm = document.getElementById("bookingForm");
  const contactForm = document.getElementById("contactForm");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const menuGrid = document.getElementById("menuGrid");
  const galleryGrid = document.getElementById("galleryGrid");

  /* ---- State ---- */
  let currentPage = "home";
  let isTransitioning = false;
  let lightboxImages = [];
  let lightboxIndex = 0;
  let mouseX = 0,
    mouseY = 0;
  let cursorX = 0,
    cursorY = 0;
  let exitIntentShown = false;

  /* ---- Preloader ---- */
  function hidePreloader() {
    setTimeout(function () {
      if (!preloader) return;
      preloader.classList.add("hidden");
      document.body.classList.add("page-transitioning");
      setTimeout(function () {
        document.body.classList.remove("page-transitioning");
        var hero = document.querySelector(".hero");
        if (hero) hero.classList.add("hero--loaded");
        initRevealAnimations();
        initCounters();
      }, 300);
    }, 2200);
  }

  if (preloader) {
    if (document.readyState === "complete") {
      hidePreloader();
    } else {
      window.addEventListener("load", hidePreloader);
    }
  }

  /* ---- Custom Cursor ---- */
  function initCursor() {
    if (
      !cursor ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 1024
    )
      return;

    document.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      if (cursorDot) {
        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";
      }
      if (cursorOutline) {
        cursorOutline.style.left = cursorX + "px";
        cursorOutline.style.top = cursorY + "px";
      }
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document
      .querySelectorAll("a, button, .gallery-item, .magnetic-btn")
      .forEach(function (el) {
        el.addEventListener("mouseenter", function () {
          cursor.classList.add("cursor--hover");
        });
        el.addEventListener("mouseleave", function () {
          cursor.classList.remove("cursor--hover");
        });
      });

    document.addEventListener("mousedown", function () {
      cursor.classList.add("cursor--click");
    });
    document.addEventListener("mouseup", function () {
      cursor.classList.remove("cursor--click");
    });
  }

  /* ---- Header Scroll ---- */
  function handleHeaderScroll() {
    var scrollY = window.scrollY;
    if (!header) return;

    if (scrollY > 50) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }

    var activePage = document.querySelector(".page--active");
    if (activePage) {
      var pageId = activePage.getAttribute("data-page");
      if (pageId === "home") {
        if (scrollY < window.innerHeight - 100) {
          header.classList.add("header--dark");
        } else {
          header.classList.remove("header--dark");
        }
      } else if (activePage.querySelector(".page-hero")) {
        if (scrollY < 200) {
          header.classList.add("header--dark");
        } else {
          header.classList.remove("header--dark");
        }
      } else {
        header.classList.remove("header--dark");
      }
    }

    if (backToTop) {
      if (scrollY > 400) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });

  /* ---- Mobile Menu ---- */
  function closeMobileMenu() {
    if (menuToggle) menuToggle.classList.remove("active");
    if (mobileMenu) mobileMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      menuToggle.classList.toggle("active");
      mobileMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    mobileMenu
      .querySelector(".mobile-menu__bg")
      .addEventListener("click", function () {
        closeMobileMenu();
      });
  }

  /* ---- Booking Popup ---- */
  function openBookingPopupFn() {
    if (bookingPopup) {
      bookingPopup.classList.add("active");
      document.body.classList.add("menu-open");
    }
  }

  function closeBookingPopupFn() {
    if (bookingPopup) {
      bookingPopup.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  }

  if (openBookingPopup) {
    openBookingPopup.addEventListener("click", openBookingPopupFn);
  }
  if (closeBookingPopup) {
    closeBookingPopup.addEventListener("click", closeBookingPopupFn);
  }
  if (bookingPopupOverlay) {
    bookingPopupOverlay.addEventListener("click", closeBookingPopupFn);
  }

  /* ---- Lightbox ---- */
  function openLightbox(images, index) {
    lightboxImages = images;
    lightboxIndex = index;
    updateLightboxImage();
    if (lightbox) {
      lightbox.classList.add("active");
      document.body.classList.add("menu-open");
    }
  }

  function closeLightboxFn() {
    if (lightbox) {
      lightbox.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  }

  function updateLightboxImage() {
    if (lightboxImages.length > 0 && lightboxImg) {
      lightboxImg.src = lightboxImages[lightboxIndex];
      if (lightboxCounter) {
        lightboxCounter.textContent =
          lightboxIndex + 1 + " / " + lightboxImages.length;
      }
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightboxFn);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function () {
      lightboxIndex =
        (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
      updateLightboxImage();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function () {
      lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
      updateLightboxImage();
    });
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightboxFn();
    });
  }

  /* ---- Dynamic Page Title ---- */
  function updatePageTitle(pageId) {
    var titles = {
      home: "The Friends Caterer | Premium Catering Services in Bankura",
      about: "About Us | The Friends Caterer",
      services: "Our Services | The Friends Caterer",
      menu: "Our Menu | The Friends Caterer",
      wedding: "Wedding Catering | The Friends Caterer",
      corporate: "Corporate Catering | The Friends Caterer",
      parties: "Private Party Catering | The Friends Caterer",
      gallery: "Gallery | The Friends Caterer",
      testimonials: "Testimonials | The Friends Caterer",
      pricing: "Pricing | The Friends Caterer",
      faq: "FAQ | The Friends Caterer",
      contact: "Contact Us | The Friends Caterer",
      booking: "Book Your Event | The Friends Caterer",
      privacy: "Privacy Policy | The Friends Caterer",
      terms: "Terms of Service | The Friends Caterer",
      refund: "Refund Policy | The Friends Caterer",
      disclaimer: "Disclaimer | The Friends Caterer",
    };
    document.title = titles[pageId] || titles.home;
  }

  /* ---- Update Nav Active States ---- */
  function updateNavActiveStates(pageId) {
    document.querySelectorAll(".header__nav-link").forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("data-nav") === pageId)
        link.classList.add("active");
    });
    document.querySelectorAll(".mobile-menu__link").forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("data-nav") === pageId)
        link.classList.add("active");
    });
  }

  /* ---- Post-Navigation Cleanup ---- */
  function afterPageNavigate() {
    updatePageTitle(currentPage);
    handleHeaderScroll();
    initRevealAnimations();
    initCounters();
    setTimeout(function () {
      initMagneticButtons();
      initGallery();
      initTiltEffects();
      setMinDates();
    }, 500);
  }

  /* ============================================================
     SPA NAVIGATION - SINGLE DEFINITION (NO RECURSION)
     ============================================================ */
  function navigateTo(pageId) {
    if (isTransitioning) return;

    if (pageId === currentPage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    isTransitioning = true;
    closeMobileMenu();
    closeBookingPopupFn();

    var currentEl = document.querySelector(".page--active");
    var targetEl = document.getElementById(pageId);

    if (!targetEl) {
      isTransitioning = false;
      return;
    }

    document.body.classList.add("page-transitioning");

    setTimeout(function () {
      if (currentEl) currentEl.classList.remove("page--active");
      targetEl.classList.add("page--active");
      currentPage = pageId;

      history.pushState({ page: pageId }, "", "#" + pageId);
      updateNavActiveStates(pageId);
      window.scrollTo({ top: 0 });

      setTimeout(function () {
        document.body.classList.remove("page-transitioning");
        isTransitioning = false;
        afterPageNavigate();
      }, 300);
    }, 400);
  }

  /* Bind all navigation links */
  document.querySelectorAll("[data-nav]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var target = this.getAttribute("data-nav");
      if (target) navigateTo(target);
    });
  });

  /* Handle browser back/forward */
  window.addEventListener("popstate", function (e) {
    if (e.state && e.state.page) {
      var currentEl = document.querySelector(".page--active");
      var targetEl = document.getElementById(e.state.page);
      if (currentEl && targetEl) {
        currentEl.classList.remove("page--active");
        targetEl.classList.add("page--active");
        currentPage = e.state.page;
        updateNavActiveStates(e.state.page);
        window.scrollTo({ top: 0 });
        afterPageNavigate();
      }
    }
  });

  history.replaceState({ page: "home" }, "", "#home");

  /* ---- Back to Top ---- */
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- Gallery Init ---- */
  function initGallery() {
    if (!galleryGrid) return;
    var items = galleryGrid.querySelectorAll(".gallery-item");
    items.forEach(function (item) {
      /* Remove old listeners by cloning - prevent duplicates */
      if (item._galleryBound) return;
      item._galleryBound = true;

      item.addEventListener("click", function () {
        var visibleItems = galleryGrid.querySelectorAll(
          ".gallery-item:not(.hidden)",
        );
        var images = [];
        var clickIndex = 0;
        visibleItems.forEach(function (vi, i) {
          var img = vi.querySelector("img");
          if (img) images.push(img.src);
          if (vi === item) clickIndex = i;
        });
        if (images.length > 0) openLightbox(images, clickIndex);
      });
    });
  }

  /* Gallery Filter */
  document.querySelectorAll(".gallery-filter__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".gallery-filter__btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");
      if (!galleryGrid) return;
      galleryGrid.querySelectorAll(".gallery-item").forEach(function (item) {
        var cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  /* ---- Menu Filter ---- */
  document.querySelectorAll(".menu-filter__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".menu-filter__btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");
      if (!menuGrid) return;
      menuGrid.querySelectorAll(".menu-item").forEach(function (item) {
        var cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll(".faq-item__question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var wasActive = item.classList.contains("active");
      var accordion = item.closest(".faq-accordion");
      if (accordion) {
        accordion.querySelectorAll(".faq-item").forEach(function (fi) {
          fi.classList.remove("active");
        });
      }
      if (!wasActive) {
        item.classList.add("active");
      }
    });
  });

  /* ---- Counter Animation ---- */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var isDecimal = target % 1 !== 0;
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = target * eased;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    document
      .querySelectorAll(".page--active [data-count]")
      .forEach(function (counter) {
        if (counter.dataset.animated === "true") return;
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                counter.dataset.animated = "true";
                animateCounter(counter);
                observer.unobserve(counter);
              }
            });
          },
          { threshold: 0.5 },
        );
        observer.observe(counter);
      });
  }

  /* ---- Reveal Animations ---- */
  function initRevealAnimations() {
    document
      .querySelectorAll(
        ".page--active .reveal-up, .page--active .reveal-left, .page--active .reveal-right",
      )
      .forEach(function (el) {
        if (el.classList.contains("revealed")) return;
        var delay = parseInt(el.getAttribute("data-delay")) || 0;
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                setTimeout(function () {
                  el.classList.add("revealed");
                }, delay);
                observer.unobserve(el);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
        );
        observer.observe(el);
      });
  }

  /* ---- Magnetic Button Effect ---- */
  function initMagneticButtons() {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 1024
    )
      return;

    document.querySelectorAll(".magnetic-btn").forEach(function (btn) {
      if (btn._magneticBound) return;
      btn._magneticBound = true;

      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate(" + x * 0.2 + "px, " + y * 0.2 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---- Toast Notification ---- */
  function showToast(message, type) {
    type = type || "success";
    var existing = document.querySelector(".toast");
    if (existing) existing.remove();

    var toast = document.createElement("div");
    toast.className = "toast toast--" + type;
    var icon =
      type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-circle";
    toast.innerHTML =
      '<i class="' + icon + '"></i><span>' + message + "</span>";
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.classList.add("show");
    }, 50);
    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.remove();
      }, 400);
    }, 4000);
  }

  /* ---- WhatsApp Formatters ---- */
  function formatBookingForWhatsApp(data) {
    var msg = "━━━━━━━━━━━━━━━━━━━━\n";
    msg += "🍽️ *THE FRIENDS CATERER*\n";
    msg += "━━━━━━━━━━━━━━━━━━━━\n\n";
    msg += "📋 *NEW BOOKING INQUIRY*\n\n";
    msg += "👤 *PERSONAL INFORMATION*\n";
    msg += "├ Name: " + (data.name || "N/A") + "\n";
    msg += "├ Phone: " + (data.phone || "N/A") + "\n";
    msg += "└ Email: " + (data.email || "N/A") + "\n\n";
    msg += "🎉 *EVENT DETAILS*\n";
    msg += "├ Event Type: " + (data.eventType || "N/A") + "\n";
    msg += "├ Guests: " + (data.guests || "N/A") + "\n";
    msg += "├ Date: " + (data.date || "N/A") + "\n";
    msg += "└ Time: " + (data.time || "N/A") + "\n\n";
    if (data.mealType || data.cuisine || data.serviceType) {
      msg += "🍽️ *MENU PREFERENCES*\n";
      msg += "├ Meal Type: " + (data.mealType || "N/A") + "\n";
      msg += "├ Cuisine: " + (data.cuisine || "N/A") + "\n";
      msg += "├ Service Type: " + (data.serviceType || "N/A") + "\n";
      msg += "└ Package: " + (data.package || "N/A") + "\n\n";
    }
    if (data.liveCounters && data.liveCounters.length > 0) {
      msg += "🔥 *Live Counters:*\n";
      msg += "└ " + data.liveCounters.join(", ") + "\n\n";
    }
    if (data.venue || data.city) {
      msg += "📍 *VENUE & LOGISTICS*\n";
      msg += "├ Venue: " + (data.venue || "N/A") + "\n";
      msg += "├ City: " + (data.city || "N/A") + "\n";
      if (data.setup) msg += "├ Setup: " + data.setup + "\n";
      if (data.kitchenAccess) msg += "└ Kitchen: " + data.kitchenAccess + "\n";
      msg += "\n";
    }
    if (data.dietary && data.dietary.length > 0) {
      msg += "🥗 *Dietary:*\n";
      msg += "└ " + data.dietary.join(", ") + "\n\n";
    }
    if (data.budget) msg += "💰 *Budget: " + data.budget + "*\n\n";
    if (data.specialNotes) {
      msg += "📝 *Special Notes:*\n";
      msg += "└ " + data.specialNotes + "\n\n";
    }
    msg += "━━━━━━━━━━━━━━━━━━━━\n";
    msg +=
      "📅 Sent: " +
      new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }) +
      "\n";
    msg += "━━━━━━━━━━━━━━━━━━━━";
    return msg;
  }

  function formatPopupBookingForWhatsApp(data) {
    var msg = "━━━━━━━━━━━━━━━━━━━━\n";
    msg += "🍽️ *THE FRIENDS CATERER*\n";
    msg += "━━━━━━━━━━━━━━━━━━━━\n\n";
    msg += "📋 *QUICK BOOKING*\n\n";
    msg += "👤 Name: " + (data.name || "N/A") + "\n";
    msg += "📞 Phone: " + (data.phone || "N/A") + "\n";
    msg += "🎉 Event: " + (data.eventType || "N/A") + "\n";
    msg += "👥 Guests: " + (data.guests || "N/A") + "\n";
    msg += "📅 Date: " + (data.date || "N/A") + "\n";
    if (data.budget) msg += "💰 Budget: " + data.budget + "\n";
    if (data.message) msg += "📝 Notes: " + data.message + "\n";
    msg += "\n━━━━━━━━━━━━━━━━━━━━\n";
    msg +=
      "📅 Sent: " +
      new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }) +
      "\n";
    msg += "━━━━━━━━━━━━━━━━━━━━";
    return msg;
  }

  function formatContactForWhatsApp(data) {
    var msg = "━━━━━━━━━━━━━━━━━━━━\n";
    msg += "🍽️ *THE FRIENDS CATERER*\n";
    msg += "━━━━━━━━━━━━━━━━━━━━\n\n";
    msg += "📩 *CONTACT MESSAGE*\n\n";
    msg += "👤 Name: " + (data.name || "N/A") + "\n";
    msg += "📞 Phone: " + (data.phone || "N/A") + "\n";
    if (data.email) msg += "📧 Email: " + data.email + "\n";
    if (data.subject) msg += "📌 Subject: " + data.subject + "\n";
    msg += "💬 Message: " + (data.message || "N/A") + "\n";
    msg += "\n━━━━━━━━━━━━━━━━━━━━\n";
    msg +=
      "📅 Sent: " +
      new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }) +
      "\n";
    msg += "━━━━━━━━━━━━━━━━━━━━";
    return msg;
  }

  function sendToWhatsApp(message) {
    var phone = "919876543210";
    var encoded = encodeURIComponent(message);
    window.open("https://wa.me/" + phone + "?text=" + encoded, "_blank");
  }

  function getCheckedValues(form, name) {
    var values = [];
    form
      .querySelectorAll('input[name="' + name + '"]:checked')
      .forEach(function (cb) {
        values.push(cb.value);
      });
    return values;
  }

  /* ---- Popup Booking Form Submit ---- */
  if (popupBookingForm) {
    popupBookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {
        name: this.querySelector("#popupName").value.trim(),
        phone: this.querySelector("#popupPhone").value.trim(),
        eventType: this.querySelector("#popupEventType").value,
        guests: this.querySelector("#popupGuests").value,
        date: this.querySelector("#popupDate").value,
        budget: this.querySelector("#popupBudget").value,
        message: this.querySelector("#popupMessage").value.trim(),
      };

      if (
        !data.name ||
        !data.phone ||
        !data.eventType ||
        !data.guests ||
        !data.date
      ) {
        showToast("Please fill all required fields.", "error");
        return;
      }

      if (data.date) {
        var d = new Date(data.date + "T00:00:00");
        data.date = d.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      }

      sendToWhatsApp(formatPopupBookingForWhatsApp(data));
      closeBookingPopupFn();
      showToast("Redirecting to WhatsApp...", "success");
      this.reset();
    });
  }

  /* ---- Full Booking Form Submit ---- */
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {
        name: this.querySelector("#bookName").value.trim(),
        phone: this.querySelector("#bookPhone").value.trim(),
        email: this.querySelector("#bookEmail").value.trim(),
        eventType: this.querySelector("#bookEventType").value,
        guests: this.querySelector("#bookGuests").value,
        date: this.querySelector("#bookDate").value,
        time: this.querySelector("#bookTime").value,
        mealType: this.querySelector("#bookMealType").value,
        cuisine: this.querySelector("#bookCuisine").value,
        serviceType: this.querySelector("#bookServiceType").value,
        package: this.querySelector("#bookPackage").value,
        liveCounters: getCheckedValues(this, "liveCounters"),
        venue: this.querySelector("#bookVenue").value.trim(),
        city: this.querySelector("#bookCity").value.trim(),
        setup: this.querySelector("#bookSetup").value,
        kitchenAccess: this.querySelector("#bookKitchenAccess").value,
        dietary: getCheckedValues(this, "dietary"),
        budget: this.querySelector("#bookBudget").value,
        specialNotes: this.querySelector("#bookSpecialNotes").value.trim(),
      };

      var requiredFields = [
        "name",
        "phone",
        "eventType",
        "guests",
        "date",
        "time",
        "mealType",
        "cuisine",
        "serviceType",
        "venue",
        "city",
      ];
      var fieldLabels = {
        name: "Full Name",
        phone: "Phone Number",
        eventType: "Event Type",
        guests: "Guest Count",
        date: "Event Date",
        time: "Event Time",
        mealType: "Meal Type",
        cuisine: "Cuisine Preference",
        serviceType: "Service Type",
        venue: "Venue Address",
        city: "City/Location",
      };

      for (var i = 0; i < requiredFields.length; i++) {
        if (!data[requiredFields[i]]) {
          showToast("Please fill: " + fieldLabels[requiredFields[i]], "error");
          return;
        }
      }

      if (data.date) {
        var d = new Date(data.date + "T00:00:00");
        data.date = d.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      }
      if (data.time) {
        var t = data.time.split(":");
        var h = parseInt(t[0]);
        var m = t[1];
        var ampm = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;
        data.time = h + ":" + m + " " + ampm;
      }

      sendToWhatsApp(formatBookingForWhatsApp(data));
      showToast(
        "Redirecting to WhatsApp with your booking details...",
        "success",
      );
      this.reset();
      try {
        localStorage.removeItem("tfc_form_booking");
      } catch (e) {}
    });
  }

  /* ---- Contact Form Submit ---- */
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {
        name: this.querySelector("#contactName").value.trim(),
        phone: this.querySelector("#contactPhone").value.trim(),
        email: this.querySelector("#contactEmail").value.trim(),
        subject: this.querySelector("#contactSubject").value,
        message: this.querySelector("#contactMessage").value.trim(),
      };

      if (!data.name || !data.phone || !data.message) {
        showToast("Please fill all required fields.", "error");
        return;
      }

      var subjectLabels = {
        general: "General Inquiry",
        quote: "Request a Quote",
        menu: "Menu Related",
        feedback: "Feedback",
        complaint: "Complaint",
        other: "Other",
      };
      data.subject = subjectLabels[data.subject] || data.subject || "General";

      sendToWhatsApp(formatContactForWhatsApp(data));
      showToast("Redirecting to WhatsApp...", "success");
      this.reset();
    });
  }

  /* ---- Set Min Date for Date Inputs ---- */
  function setMinDates() {
    var today = new Date().toISOString().split("T")[0];
    document.querySelectorAll('input[type="date"]').forEach(function (input) {
      input.setAttribute("min", today);
    });
  }

  /* ---- Handle Initial Hash ---- */
  function handleInitialHash() {
    var hash = window.location.hash.replace("#", "");
    if (hash && hash !== "home" && document.getElementById(hash)) {
      /* Skip animation on initial load, just switch directly */
      var currentEl = document.querySelector(".page--active");
      var targetEl = document.getElementById(hash);
      if (currentEl && targetEl) {
        currentEl.classList.remove("page--active");
        targetEl.classList.add("page--active");
        currentPage = hash;
        history.replaceState({ page: hash }, "", "#" + hash);
        updateNavActiveStates(hash);
        updatePageTitle(hash);
      }
    }
  }

  /* ---- Parallax Effect ---- */
  function initParallax() {
    var heroImg = document.querySelector(".hero__bg-img");
    if (!heroImg) return;
    window.addEventListener(
      "scroll",
      function () {
        var scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          heroImg.style.transform =
            "scale(1.1) translateY(" + scrollY * 0.3 + "px)";
        }
      },
      { passive: true },
    );
  }

  /* ---- Tilt Effect on Cards ---- */
  function initTiltEffects() {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 768
    )
      return;

    document
      .querySelectorAll(
        ".service-card, .pricing-card, .corporate-card, .value-card",
      )
      .forEach(function (card) {
        if (card._tiltBound) return;
        card._tiltBound = true;

        card.addEventListener("mousemove", function (e) {
          var rect = card.getBoundingClientRect();
          var x = (e.clientX - rect.left) / rect.width;
          var y = (e.clientY - rect.top) / rect.height;
          card.style.transform =
            "perspective(800px) rotateX(" +
            (y - 0.5) * 8 +
            "deg) rotateY(" +
            (x - 0.5) * -8 +
            "deg) translateY(-5px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      });
  }

  /* ---- Image Error Handling ---- */
  document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
    img.addEventListener("error", function () {
      this.style.background =
        "linear-gradient(135deg, var(--c-bg-alt), var(--c-border-light))";
      this.style.minHeight = "200px";
      this.alt = "Image unavailable";
    });
  });

  /* ---- Keyboard Navigation ---- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeBookingPopupFn();
      closeLightboxFn();
      closeMobileMenu();
    }
    if (!lightbox || !lightbox.classList.contains("active")) return;
    if (e.key === "ArrowLeft") {
      lightboxIndex =
        (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
      updateLightboxImage();
    }
    if (e.key === "ArrowRight") {
      lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
      updateLightboxImage();
    }
  });

  /* ---- Window Resize ---- */
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (window.innerWidth >= 1024) closeMobileMenu();
      handleHeaderScroll();
    }, 200);
  });

  /* ---- Touch Swipe for Lightbox ---- */
  var touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );
    lightbox.addEventListener(
      "touchend",
      function (e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
          } else {
            lightboxIndex =
              (lightboxIndex - 1 + lightboxImages.length) %
              lightboxImages.length;
          }
          updateLightboxImage();
        }
      },
      { passive: true },
    );
  }

  /* ---- Dynamic Year ---- */
  var footerYearEl = document.querySelector(".footer__bottom p");
  if (footerYearEl) {
    footerYearEl.textContent = footerYearEl.textContent.replace(
      /\d{4}/,
      new Date().getFullYear(),
    );
  }

  /* ---- Scroll Progress Bar ---- */
  var scrollProgress = document.createElement("div");
  scrollProgress.style.cssText =
    "position:fixed;top:0;left:0;width:0%;height:3px;background:linear-gradient(90deg,var(--c-primary),var(--c-accent));z-index:9999;transition:width 0.1s linear;pointer-events:none;";
  document.body.appendChild(scrollProgress);
  window.addEventListener(
    "scroll",
    function () {
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width =
        docHeight > 0 ? (window.scrollY / docHeight) * 100 + "%" : "0%";
    },
    { passive: true },
  );

  /* ---- Phone Number Formatting ---- */
  document.querySelectorAll('input[type="tel"]').forEach(function (input) {
    input.addEventListener("input", function () {
      var value = this.value.replace(/\D/g, "");
      if (value.length > 10) value = value.substring(0, 10);
      this.value = value;
    });
  });

  /* ---- Exit Intent Popup ---- */
  if (window.innerWidth > 1024) {
    document.addEventListener("mouseleave", function (e) {
      if (e.clientY < 10 && !exitIntentShown && currentPage === "home") {
        exitIntentShown = true;
        openBookingPopupFn();
      }
    });
  }

  /* ---- Form Auto-Save ---- */
  if (bookingForm) {
    var bookingInputs = bookingForm.querySelectorAll("input, select, textarea");
    var debounceTimer;
    bookingInputs.forEach(function (input) {
      input.addEventListener("change", function () {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          var data = {};
          bookingInputs.forEach(function (inp) {
            if (inp.type !== "checkbox") data[inp.name] = inp.value;
          });
          try {
            localStorage.setItem("tfc_form_booking", JSON.stringify(data));
          } catch (e) {}
        }, 500);
      });
    });

    try {
      var saved = JSON.parse(localStorage.getItem("tfc_form_booking"));
      if (saved) {
        bookingInputs.forEach(function (inp) {
          if (saved[inp.name] && inp.type !== "checkbox")
            inp.value = saved[inp.name];
        });
      }
    } catch (e) {}
  }

  /* ---- Apply stagger delays to grid children ---- */
  document
    .querySelectorAll(
      ".services-grid, .featured-dishes, .ceremony-grid, .corporate-grid, .parties-grid, .values-grid, .team-grid, .testimonials-grid, .pricing-grid, .faq-grid",
    )
    .forEach(function (grid) {
      Array.from(grid.children).forEach(function (child, i) {
        if (!child.getAttribute("data-delay")) {
          child.setAttribute("data-delay", String(i * 80));
        }
      });
    });

  /* ---- Console Branding ---- */
  console.log(
    "%c🍽️ The Friends Caterer",
    "color: #8B6914; font-size: 20px; font-weight: bold; font-family: Georgia, serif;",
  );
  console.log(
    "%cPremium Catering Services | Bankura, West Bengal",
    "color: #6B6B6B; font-size: 12px;",
  );
  console.log(
    "%chttps://wa.me/919876543210",
    "color: #25D366; font-size: 11px;",
  );

  /* ============================================================
     INIT - Called once, no recursive overrides
     ============================================================ */
  function init() {
    handleHeaderScroll();
    handleInitialHash();
    initCursor();
    initMagneticButtons();
    initGallery();
    initParallax();
    initTiltEffects();
    setMinDates();
    initRevealAnimations();
    initCounters();
    updatePageTitle(currentPage);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
