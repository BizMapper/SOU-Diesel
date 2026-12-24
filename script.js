/* ==========================================================================
   SOU Diesel — Minimal Vanilla JavaScript
   Handles: mobile menu toggle, product-to-quote prefill, FormSubmit AJAX
            submission, GSAP product reveal, and dynamic footer year.
   EDIT: To switch backend endpoint (Cloudflare Workers / Formspree /
         Web3Forms), update FORMSUBMIT_ENDPOINT below.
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

  // 4. Quote form validation + FormSubmit AJAX submission
  // EDIT: Replace FORMSUBMIT_ENDPOINT with FormSubmit's masked token URL
  //       after activation if you prefer not to expose the raw email address.
  var FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/Walid@soudiesel.com.au";
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  if (form && status) {
    // Show confirmation if redirected back via standard POST _next fallback
    if (window.location.search.indexOf("sent=true") !== -1) {
      status.hidden = false;
      status.textContent = "Thank you — your quote request has been sent. We will respond shortly.";
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements.name.value.trim();
      var company = form.elements.company.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone.value.trim();
      var inquiry = form.elements.inquiry.value;
      var details = form.elements.details.value.trim();
      var honey = form.elements._honey ? form.elements._honey.value : "";

      if (honey) {
        return; // Ignore automated bot submissions
      }

      if (!name || !email || !details) {
        status.hidden = false;
        status.textContent = "Please complete your name, email address, and inquiry details before sending.";
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      status.hidden = false;
      status.textContent = "Sending your request...";

      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timeoutId = controller
        ? setTimeout(function () { controller.abort(); }, 10000)
        : null;

      var payload = new FormData();
      payload.append("_subject", "SOU Diesel Quote Request — " + inquiry);
      payload.append("_template", "table");
      payload.append("name", name);
      payload.append("company", company || "Not provided");
      payload.append("email", email);
      payload.append("phone", phone || "Not provided");
      payload.append("inquiry", inquiry);
      payload.append("details", details);

      fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: payload,
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || data.success === "false" || data.success === false) {
              throw new Error(data.message || "Submission failed");
            }
            return data;
          });
        })
        .then(function (data) {
          status.hidden = false;
          if (data.message && String(data.message).toLowerCase().indexOf("activation") !== -1) {
            status.innerHTML =
              "Almost done! FormSubmit sent a one-time <strong>activation email</strong> to <strong>Walid@soudiesel.com.au</strong>. Click <strong>Activate Form</strong> in that email to enable delivery.";
          } else {
            status.innerHTML =
              "Thank you! Your quote request for <strong>" + inquiry +
              "</strong> has been sent to <strong>Walid@soudiesel.com.au</strong>. We will get back to you shortly.";
            form.reset();
          }
        })
        .catch(function (err) {
          status.hidden = false;
          var isTimeout = err && err.name === "AbortError";
          status.innerHTML = isTimeout
            ? "The request took too long to respond. Please email <a href=\"mailto:Walid@soudiesel.com.au\">Walid@soudiesel.com.au</a> or call <a href=\"tel:+61410243919\">+61 410 243 919</a> directly."
            : "We could not send the form automatically. Please email <a href=\"mailto:Walid@soudiesel.com.au\">Walid@soudiesel.com.au</a> or call <a href=\"tel:+61410243919\">+61 410 243 919</a> directly.";
        })
        .finally(function () {
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Quote Request";
          }
        });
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
