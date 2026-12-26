(function () {
  "use strict";

  function initMobileNav() {
    var toggleButton = document.getElementById("nav-toggle");
    var navMenu = document.getElementById("primary-nav");
    if (!toggleButton || !navMenu) {
      return;
    }

    function setMenuOpen(isOpen) {
      toggleButton.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
    }

    toggleButton.addEventListener("click", function () {
      var expanded = toggleButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });
  }

  function initFaqAccordion() {
    var triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) {
      return;
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var isExpanded = trigger.getAttribute("aria-expanded") === "true";
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;

        trigger.setAttribute("aria-expanded", String(!isExpanded));
        if (panel) {
          panel.hidden = isExpanded;
        }
      });
    });
  }

  function initRegistrationForm() {
    var form = document.getElementById("registration-form");
    if (!form) {
      return;
    }

    var nameInput = document.getElementById("full-name");
    var emailInput = document.getElementById("email-address");
    var phoneInput = document.getElementById("phone-number");

    var nameError = document.getElementById("full-name-error");
    var emailError = document.getElementById("email-address-error");
    var phoneError = document.getElementById("phone-number-error");

    var successBox = document.getElementById("form-success");
    var successText = document.getElementById("form-success-text");

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phonePattern = /^\d{10}$/;

    function setFieldError(input, errorEl, message) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    }

    function validateName() {
      var value = nameInput.value.trim();
      if (!value) {
        setFieldError(nameInput, nameError, "Please enter your full name.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      var value = emailInput.value.trim();
      if (!value) {
        setFieldError(emailInput, emailError, "Please enter your email address.");
        return false;
      }
      if (!emailPattern.test(value)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address (for example, name@example.com).");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validatePhone() {
      var value = phoneInput.value.trim();
      if (!value) {
        setFieldError(phoneInput, phoneError, "Please enter your 10-digit Indian phone number.");
        return false;
      }
      if (!phonePattern.test(value)) {
        setFieldError(phoneInput, phoneError, "Phone number must be exactly 10 digits (numbers only, no spaces or country code).");
        return false;
      }
      setFieldError(phoneInput, phoneError, "");
      return true;
    }

    nameInput.addEventListener("input", function () {
      if (nameInput.getAttribute("aria-invalid") === "true") {
        validateName();
      }
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.getAttribute("aria-invalid") === "true") {
        validateEmail();
      }
    });

    phoneInput.addEventListener("input", function () {
      if (phoneInput.getAttribute("aria-invalid") === "true") {
        validatePhone();
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      successBox.hidden = true;

      var isNameValid = validateName();
      var isEmailValid = validateEmail();
      var isPhoneValid = validatePhone();

      if (!isNameValid || !isEmailValid || !isPhoneValid) {
        if (!isNameValid) {
          nameInput.focus();
        } else if (!isEmailValid) {
          emailInput.focus();
        } else {
          phoneInput.focus();
        }
        return;
      }

      var submittedName = nameInput.value.trim();
      successText.textContent =
        "Thank you, " +
        submittedName +
        ". Your details passed frontend validation. This is a static demo, so no information was saved or transmitted.";
      successBox.hidden = false;
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initFaqAccordion();
    initRegistrationForm();
  });
})();
