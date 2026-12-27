(() => {
  "use strict";

  // Explicit local destinations: query parameters cannot redirect off-site.
  const dashboards = Object.freeze({
    freelance: { name: "Freelancers", path: "dashboards/freelance/" },
    independentHR: { name: "Independent HR", path: "dashboards/independentHR/" },
    hrpro: { name: "HR Professional", path: "dashboards/hrpro/" },
    smb: { name: "Growing SMBs", path: "dashboards/smb/" },
    consumer: { name: "Talent", path: "dashboards/consumer/" },
  });
  const params = new URLSearchParams(window.location.search);
  const destinationKey = params.get("dashboard");
  const destination = Object.hasOwn(dashboards, destinationKey) ? dashboards[destinationKey] : null;
  const form = document.querySelector("#auth-form");
  const signinTab = document.querySelector("#signin-tab");
  const signupTab = document.querySelector("#signup-tab");
  const nameField = document.querySelector("#name-field");
  const accountTypeField = document.querySelector("#account-type-field");
  const accountType = document.querySelector("#account-type");
  const title = document.querySelector("#auth-title");
  const note = document.querySelector("#form-note");
  if (!form || !signinTab || !signupTab || !accountType) return;

  if (destination) {
    accountType.value = destinationKey;
    document.querySelector("#dashboard-name").textContent = destination.name;
    document.querySelector("#dashboard-destination").hidden = false;
  }
  // A hidden selector is never required; direct entry always shows the selector.
  accountTypeField.hidden = Boolean(destination);
  accountType.required = !destination;

  function setMode(mode, focus = false) {
    const signingUp = mode === "signup";
    nameField.hidden = !signingUp;
    title.textContent = signingUp ? "Create a new account" : "Welcome back.";
    const active = signingUp ? signupTab : signinTab;
    form.setAttribute("aria-labelledby", active.id);
    for (const tab of [signinTab, signupTab]) {
      const selected = tab === active;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    if (focus) active.focus();
  }

  signinTab.addEventListener("click", () => setMode("signin"));
  signupTab.addEventListener("click", () => setMode("signup"));
  document.querySelector(".auth-tabs").addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const signup = event.key === "End" || (event.key !== "Home" && event.target === signinTab);
    setMode(signup ? "signup" : "signin", true);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const key = accountType.value;
    if (!Object.hasOwn(dashboards, key)) {
      note.textContent = "Select a workspace to continue.";
      accountType.focus();
      return;
    }
    // No form values are read, stored, or sent. This is navigation only.
    window.location.assign(new URL(dashboards[key].path, window.location.href));
  });
  setMode(params.get("mode") === "signup" ? "signup" : "signin");
})();
