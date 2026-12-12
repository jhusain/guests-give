// A presentation gate only. GitHub Pages serves the files publicly.
const previewPassword = "madeira-preview";
const unlockCookie = "guests-give-preview=open";
const cookiePath = new URL(".", window.location.href).pathname;
const cookieLifetime = 400 * 24 * 60 * 60;

function rememberUnlock() {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${unlockCookie}; Max-Age=${cookieLifetime}; Path=${cookiePath}; SameSite=Lax${secure}`;
}
const site = document.querySelector("#site");
const gate = document.querySelector("#preview-gate");
const form = document.querySelector("#preview-form");
const passwordInput = document.querySelector("#preview-password");
const error = document.querySelector("#preview-error");

function showPreview({ moveFocus = false } = {}) {
  site.inert = false;
  document.body.classList.remove("preview-locked");
  gate.hidden = true;
  if (moveFocus) document.querySelector("[data-preview-focus]").focus({ preventScroll: true });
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
  rememberUnlock();
  showPreview({ moveFocus: true });
});

if (document.cookie.split("; ").includes(unlockCookie)) {
  rememberUnlock();
  showPreview();
}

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
