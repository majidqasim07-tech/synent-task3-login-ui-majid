const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const status = document.querySelector("#form-status");
const togglePassword = document.querySelector("#toggle-password");

document.querySelector("#year").textContent = new Date().getFullYear();

togglePassword.addEventListener("click", () => {
  const showing = password.type === "text";
  password.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Show" : "Hide";
  togglePassword.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  togglePassword.setAttribute("aria-pressed", String(!showing));
});

function clearMessages() {
  emailError.textContent = "";
  passwordError.textContent = "";
  status.textContent = "";
  email.removeAttribute("aria-invalid");
  password.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearMessages();
  let valid = true;

  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    email.setAttribute("aria-invalid", "true");
    valid = false;
  }
  if (password.value.length < 8) {
    passwordError.textContent = "Your password must be at least 8 characters.";
    password.setAttribute("aria-invalid", "true");
    valid = false;
  }

  if (!valid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  status.textContent = "Details accepted for this demo. No account data was sent.";
});

document.querySelector("#reset-link").addEventListener("click", (event) => {
  event.preventDefault();
  clearMessages();
  status.textContent = "Password recovery is a demo state. Connect this form to your account service to enable reset emails.";
});

document.querySelector("#sso-button").addEventListener("click", () => {
  status.textContent = "Google sign-in is a visual demo and is not connected to an authentication provider.";
});

[email, password].forEach((field) => {
  field.addEventListener("input", () => {
    if (field === email) emailError.textContent = "";
    if (field === password) passwordError.textContent = "";
    field.removeAttribute("aria-invalid");
    status.textContent = "";
  });
});