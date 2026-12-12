// A presentation gate only. GitHub Pages serves the files publicly.
const previewPassword = "madeira-preview";
const sessionKey = "guests-give-preview";
const site = document.querySelector("#site");
const gate = document.querySelector("#preview-gate");
const form = document.querySelector("#preview-form");
const passwordInput = document.querySelector("#preview-password");
const error = document.querySelector("#preview-error");
const lockButton = document.querySelector("#lock-preview");

function showPreview({ moveFocus = false } = {}) {
  site.inert = false;
  document.body.classList.remove("preview-locked");
  gate.hidden = true;
  if (moveFocus) document.querySelector("[data-preview-focus]").focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value !== previewPassword) {
    passwordInput.setAttribute("aria-invalid", "true");
    error.textContent = "That password didn’t match. Please try again.";
    error.hidden = false;
    passwordInput.focus();
    passwordInput.select();
    return;
  }
  form.reset();
  error.hidden = true;
  passwordInput.removeAttribute("aria-invalid");
  try { sessionStorage.setItem(sessionKey, "open"); } catch { /* The session can stay in memory. */ }
  showPreview({ moveFocus: true });
});

lockButton.addEventListener("click", () => {
  try { sessionStorage.removeItem(sessionKey); } catch { /* The session can stay in memory. */ }
  site.inert = true;
  document.body.classList.add("preview-locked");
  gate.hidden = false;
  window.scrollTo({ top: 0, behavior: "instant" });
  passwordInput.focus();
});

try {
  if (sessionStorage.getItem(sessionKey) === "open") showPreview();
} catch { /* The password form still works when storage is disabled. */ }

const applicationForm = document.querySelector("#campaign-application");
if (applicationForm) {
  const applicationStatus = document.querySelector("#application-status");
  applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applicationStatus.textContent = "Preview complete. This was a practice application.";
  });
  applicationForm.addEventListener("input", () => {
    applicationStatus.textContent = "";
  });
  applicationForm.querySelector('button[type="submit"]').disabled = false;
}
