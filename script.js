/* ==========================================================================
   SOU Diesel — Minimal Vanilla JavaScript
   Handles: mobile menu toggle, product-to-quote prefill, quote form mailto
            handoff, and dynamic footer year.
   EDIT: To connect a backend endpoint (Cloudflare Workers / Formspree /
         Web3Forms), replace the mailto block inside the submit handler.
   ========================================================================== */

(function () {
  "use strict";

  // 1. Keep copyright year current
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Accessible mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Pre-select product grade in Quote form when clicking a product CTA
  var inquirySelect = document.getElementById("inquiry-type");
  document.querySelectorAll("[data-inquiry]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var grade = btn.getAttribute("data-inquiry");
      if (inquirySelect && grade) {
        inquirySelect.value = grade;
      }
    });
  });

  // 4. Quote form validation + pre-filled email handoff
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements.name.value.trim();
      var company = form.elements.company.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone.value.trim();
      var inquiry = form.elements.inquiry.value;
      var details = form.elements.details.value.trim();

      if (!name || !email || !details) {
        status.hidden = false;
        status.textContent = "Please complete your name, email address, and inquiry details before sending.";
        return;
      }

      var subject = "SOU Diesel Quote Request — " + inquiry;
      var bodyLines = [
        "Name: " + name,
        "Company / Venue: " + (company || "Not provided"),
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Inquiry Type: " + inquiry,
        "",
        "Details:",
        details
      ];

      var mailtoUrl =
        "mailto:Walid@soudiesel.com.au?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      status.hidden = false;
      status.innerHTML =
        "Opening your email client to send this request to <strong>Walid@soudiesel.com.au</strong>. " +
        "If nothing opens, email us directly or call <a href=\"tel:+61410243919\">+61 410 243 919</a>.";

      window.location.href = mailtoUrl;
    });
  }

  // 5. GSAP subtle scroll reveal (Step 3 — one moving moment on index.html)
  // Animates SN150 / SN300 / SN500 product cards once as they enter viewport.
  // Respects prefers-reduced-motion and leaves cards visible if GSAP fails.
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var productCards = document.querySelectorAll(".product-card");

  if (
    !prefersReducedMotion &&
    productCards.length > 0 &&
    typeof window.gsap !== "undefined" &&
    typeof window.ScrollTrigger !== "undefined"
  ) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(productCards, {
      opacity: 0,
      y: 18,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#products .products-grid",
        start: "top 85%",
        once: true
      }
    });
  }
})();
