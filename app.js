(() => {
  "use strict";

  const CAPSULES = [
    {
      collection: "Morning Linen Edit",
      headline: "Effortless monochrome, curated in seconds.",
      count: "18 pieces",
      metric: "94% Capsule Harmony",
      tags: ["Ivory Trench", "Pleated Wool Trouser", "Espresso Loafer"],
    },
    {
      collection: "Gallery Tailoring",
      headline: "Structured camel layers built for crisp afternoons.",
      count: "24 pieces",
      metric: "12 Outfit Combos Ready",
      tags: ["Camel Cashmere Coat", "Ribbed Oat Knit", "Sculpted Tote"],
    },
    {
      collection: "Evening Silk Edit",
      headline: "Low-key contrast with tonal charcoal drape.",
      count: "14 pieces",
      metric: "98% Dress-Code Fit",
      tags: ["Charcoal Blazer", "Noir Silk Shirt", "Minimalist Mule"],
    },
  ];

  const MODE_COPY = {
    signin: {
      eyebrow: "Personal Wardrobe Studio",
      title: "Welcome back",
      subtitle: "Sign in to access your outfits, seasonal capsules, and styling notes.",
      submit: "Enter my closet",
    },
    signup: {
      eyebrow: "Join style—me",
      title: "Create your closet",
      subtitle: "Digitize your pieces, plan weekly looks, and build an intentional wardrobe.",
      submit: "Create digital closet",
    },
    forgot: {
      eyebrow: "Account Recovery",
      title: "Reset password",
      subtitle: "Enter the email linked to your closet and we will send reset instructions.",
      submit: "Send reset link",
    },
    magic: {
      eyebrow: "Passwordless Access",
      title: "Magic sign-in link",
      subtitle: "Skip the password — receive a one-time encrypted link straight to your inbox.",
      submit: "Send magic link",
    },
  };

  // DOM References
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const authView = document.getElementById("auth-view");
  const successView = document.getElementById("success-view");
  const authForm = document.getElementById("auth-form");

  const authEyebrow = document.getElementById("auth-eyebrow");
  const authTitle = document.getElementById("auth-title");
  const authSubtitle = document.getElementById("auth-subtitle");
  const submitBtn = document.getElementById("submit-btn");
  const submitBtnText = document.getElementById("submit-btn-text");

  const modeSwitcher = document.getElementById("mode-switcher");
  const modeTabs = document.querySelectorAll(".mode-tab");
  const ssoGroup = document.getElementById("sso-group");
  const formDivider = document.getElementById("form-divider");
  const formOptions = document.getElementById("form-options");
  const secondaryAction = document.getElementById("secondary-action");
  const backToSigninWrap = document.getElementById("back-to-signin-wrap");

  const nameFieldGroup = document.getElementById("name-field-group");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const passwordFieldGroup = document.getElementById("password-field-group");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const capsLockWarning = document.getElementById("capslock-warning");

  const strengthMeter = document.getElementById("strength-meter");
  const strengthLabel = document.getElementById("strength-label");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");

  const forgotPasswordBtn = document.getElementById("forgot-password-btn");
  const magicLinkBtn = document.getElementById("magic-link-btn");
  const backToSigninBtn = document.getElementById("back-to-signin-btn");
  const ssoButtons = document.querySelectorAll(".sso-btn");
  const legalButtons = document.querySelectorAll(".inline-legal-btn");

  const successEyebrow = document.getElementById("success-eyebrow");
  const successTitle = document.getElementById("success-title");
  const successMessage = document.getElementById("success-message");
  const resetDemoBtn = document.getElementById("reset-demo-btn");

  const capsuleTabs = document.querySelectorAll(".capsule-dot");
  const capsuleCollection = document.getElementById("capsule-collection");
  const capsuleHeadline = document.getElementById("capsule-headline");
  const capsuleCount = document.getElementById("capsule-count");
  const capsuleMetric = document.getElementById("capsule-metric");
  const capsuleTags = document.getElementById("capsule-tags");

  const toastEl = document.getElementById("toast");

  let currentMode = "signin";
  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Theme Management
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    themeToggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light editorial mode" : "Switch to dark editorial mode"
    );
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("styleme-theme");
    } catch {
      saved = null;
    }

    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
      return;
    }

    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  themeToggleBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("styleme-theme", next);
    } catch {
      // Storage may be restricted in private file contexts.
    }
  });

  /* --------------------------------------------------------------------------
     Toast Notifications
     -------------------------------------------------------------------------- */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  /* --------------------------------------------------------------------------
     Editorial Capsule Lookbook Switcher
     -------------------------------------------------------------------------- */
  function setActiveCapsule(index) {
    const item = CAPSULES[index];
    if (!item) return;

    capsuleCollection.textContent = item.collection;
    capsuleHeadline.textContent = item.headline;
    capsuleCount.textContent = item.count;
    capsuleMetric.textContent = item.metric;

    capsuleTags.replaceChildren();
    item.tags.forEach((tagText) => {
      const chip = document.createElement("span");
      chip.className = "garment-chip";
      chip.textContent = tagText;
      capsuleTags.appendChild(chip);
    });

    capsuleTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  capsuleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.capsule);
      setActiveCapsule(idx);
    });
  });

  /* --------------------------------------------------------------------------
     Validation & Password Strength Helpers
     -------------------------------------------------------------------------- */
  function setFieldError(inputEl, errorEl, message) {
    const group = inputEl.closest(".field-group");
    errorEl.textContent = message;
    if (message) {
      group.classList.add("has-error");
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      group.classList.remove("has-error");
      inputEl.removeAttribute("aria-invalid");
    }
  }

  function clearAllErrors() {
    setFieldError(fullNameInput, nameError, "");
    setFieldError(emailInput, emailError, "");
    setFieldError(passwordInput, passwordError, "");
  }

  function evaluatePasswordStrength(value) {
    if (!value) {
      strengthMeter.removeAttribute("data-score");
      strengthLabel.textContent = "Use 8+ characters with letters & numbers";
      return 0;
    }

    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    const labels = [
      "Too short — add at least 8 characters",
      "Weak — mix uppercase and numbers",
      "Fair — add a number or symbol",
      "Strong — good editorial security",
      "Excellent — closet well protected",
    ];

    strengthMeter.setAttribute("data-score", String(Math.max(1, score)));
    strengthLabel.textContent = labels[score];
    return score;
  }

  function validateForm() {
    let valid = true;

    if (currentMode === "signup") {
      const nameVal = fullNameInput.value.trim();
      if (nameVal.length < 2) {
        setFieldError(fullNameInput, nameError, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(fullNameInput, nameError, "");
      }
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailVal) {
      setFieldError(emailInput, emailError, "Email address is required.");
      valid = false;
    } else if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (currentMode === "signin" || currentMode === "signup") {
      const pwVal = passwordInput.value;
      if (!pwVal) {
        setFieldError(passwordInput, passwordError, "Password is required.");
        valid = false;
      } else if (currentMode === "signup" && pwVal.length < 8) {
        setFieldError(
          passwordInput,
          passwordError,
          "Password must be at least 8 characters."
        );
        valid = false;
      } else {
        setFieldError(passwordInput, passwordError, "");
      }
    }

    return valid;
  }

  /* --------------------------------------------------------------------------
     Authentication Mode Transitions
     -------------------------------------------------------------------------- */
  function setMode(mode) {
    currentMode = mode;
    const copy = MODE_COPY[mode];

    authEyebrow.textContent = copy.eyebrow;
    authTitle.textContent = copy.title;
    authSubtitle.textContent = copy.subtitle;
    submitBtnText.textContent = copy.submit;

    const isAuthTab = mode === "signin" || mode === "signup";
    const isSignup = mode === "signup";
    const needsPassword = mode === "signin" || mode === "signup";

    modeSwitcher.classList.toggle("is-hidden", !isAuthTab);
    ssoGroup.classList.toggle("is-hidden", !isAuthTab);
    formDivider.classList.toggle("is-hidden", !isAuthTab);
    secondaryAction.classList.toggle("is-hidden", mode !== "signin");
    backToSigninWrap.classList.toggle("is-hidden", isAuthTab);

    if (isAuthTab) {
      modeSwitcher.setAttribute("data-active", mode);
      modeTabs.forEach((tab) => {
        const active = tab.dataset.mode === mode;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    }

    nameFieldGroup.classList.toggle("is-hidden", !isSignup);
    fullNameInput.disabled = !isSignup;
    fullNameInput.required = isSignup;

    passwordFieldGroup.classList.toggle("is-hidden", !needsPassword);
    passwordInput.disabled = !needsPassword;
    passwordInput.required = needsPassword;
    passwordInput.setAttribute(
      "autocomplete",
      isSignup ? "new-password" : "current-password"
    );

    strengthMeter.classList.toggle("is-hidden", !isSignup);
    formOptions.classList.toggle("is-hidden", mode !== "signin");

    clearAllErrors();
    capsLockWarning.hidden = true;
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setMode(tab.dataset.mode);
    });
  });

  forgotPasswordBtn.addEventListener("click", () => {
    setMode("forgot");
    emailInput.focus();
  });

  magicLinkBtn.addEventListener("click", () => {
    setMode("magic");
    emailInput.focus();
  });

  backToSigninBtn.addEventListener("click", () => {
    setMode("signin");
  });

  /* --------------------------------------------------------------------------
     Password Visibility & Caps Lock Detection
     -------------------------------------------------------------------------- */
  togglePasswordBtn.addEventListener("click", () => {
    const isVisible = togglePasswordBtn.getAttribute("aria-pressed") === "true";
    const nextVisible = !isVisible;
    passwordInput.type = nextVisible ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-pressed", String(nextVisible));
    togglePasswordBtn.setAttribute(
      "aria-label",
      nextVisible ? "Hide password" : "Show password"
    );
  });

  function updateCapsLockState(event) {
    if (typeof event.getModifierState === "function") {
      capsLockWarning.hidden = !event.getModifierState("CapsLock");
    }
  }

  passwordInput.addEventListener("keydown", updateCapsLockState);
  passwordInput.addEventListener("keyup", updateCapsLockState);
  passwordInput.addEventListener("blur", () => {
    capsLockWarning.hidden = true;
  });

  /* Real-time field feedback */
  fullNameInput.addEventListener("input", () => {
    if (nameError.textContent) validateForm();
  });

  emailInput.addEventListener("input", () => {
    if (emailError.textContent) validateForm();
  });

  passwordInput.addEventListener("input", () => {
    if (currentMode === "signup") {
      evaluatePasswordStrength(passwordInput.value);
    }
    if (passwordError.textContent) validateForm();
  });

  /* --------------------------------------------------------------------------
     Submission & Demo Success Transition
     -------------------------------------------------------------------------- */
  function showSuccessState({ eyebrow, title, message }) {
    successEyebrow.textContent = eyebrow;
    successTitle.textContent = title;
    successMessage.textContent = message;
    authView.classList.add("is-hidden");
    successView.classList.remove("is-hidden");
  }

  function setLoading(isLoading) {
    submitBtn.classList.toggle("is-loading", isLoading);
    submitBtn.disabled = isLoading;
  }

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const email = emailInput.value.trim();
    const name = fullNameInput.value.trim();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (currentMode === "signin") {
        showSuccessState({
          eyebrow: "Session Ready",
          title: "Your closet is unlocked",
          message: `Signed in as ${email}. Your seasonal capsules and saved looks are ready.`,
        });
      } else if (currentMode === "signup") {
        showSuccessState({
          eyebrow: "Closet Created",
          title: `Welcome, ${name.split(" ")[0]}`,
          message: `Your digital closet for ${email} is initialized. Start by uploading your first capsule pieces.`,
        });
      } else if (currentMode === "forgot") {
        showSuccessState({
          eyebrow: "Check Your Inbox",
          title: "Reset link dispatched",
          message: `If an account exists for ${email}, password reset instructions are on the way.`,
        });
      } else if (currentMode === "magic") {
        showSuccessState({
          eyebrow: "Magic Link Sent",
          title: "Open your inbox",
          message: `We sent a single-use sign-in link to ${email}. It expires in 15 minutes.`,
        });
      }
    }, 750);
  });

  ssoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.provider;
      showToast(`Connecting to ${provider}…`);
      setTimeout(() => {
        showSuccessState({
          eyebrow: `${provider} SSO Verified`,
          title: "Your closet is unlocked",
          message: `Authenticated via ${provider}. Your wardrobe archive is synced.`,
        });
      }, 650);
    });
  });

  legalButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast(`${btn.dataset.legal} summary: your wardrobe photos stay private to your account.`);
    });
  });

  resetDemoBtn.addEventListener("click", () => {
    successView.classList.add("is-hidden");
    authView.classList.remove("is-hidden");
    authForm.reset();
    evaluatePasswordStrength("");
    setMode("signin");
  });

  // Initialize defaults
  initTheme();
  setActiveCapsule(0);
  setMode("signin");
})();
