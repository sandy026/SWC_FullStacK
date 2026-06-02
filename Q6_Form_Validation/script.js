const form = document.querySelector("#loginForm");
const successMessage = document.querySelector("#successMessage");

const validators = {
  required(value) {
    return value.trim() ? "" : "This field is required.";
  },
  email(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(value.trim()) ? "" : "Enter a valid email address.";
  },
  password(value) {
    if (value.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(value)) return "Password must include an uppercase letter.";
    if (!/[0-9]/.test(value)) return "Password must include a number.";
    if (!/[!@#$%^&*(),.?":{}|<>_\-+=\/\\[\]]/.test(value)) return "Password must include a special character.";
    return "";
  },
  matchesPassword(value) {
    const password = form.elements.password.value;
    return value === password ? "" : "Passwords do not match.";
  },
  checked(input) {
    return input.checked ? "" : "You must agree before continuing.";
  }
};

const fieldRules = {
  name: ["required"],
  email: ["required", "email"],
  password: ["required", "password"],
  confirmPassword: ["required", "matchesPassword"],
  terms: ["checked"]
};

function setError(input, message) {
  const errorElement = document.querySelector(`#${input.name}-error`);
  const fieldElement = input.closest(".field") || input.closest(".checkbox-row");

  input.setAttribute("aria-invalid", String(Boolean(message)));
  if (fieldElement) fieldElement.classList.toggle("has-error", Boolean(message));
  if (errorElement) errorElement.textContent = message;
}

function validateField(input) {
  const rules = fieldRules[input.name] || [];

  for (const rule of rules) {
    const message = validators[rule](rule === "checked" ? input : input.value);
    if (message) {
      setError(input, message);
      return false;
    }
  }

  setError(input, "");
  return true;
}

function validateForm() {
  return Object.keys(fieldRules)
    .map((name) => validateField(form.elements[name]))
    .every(Boolean);
}

form.addEventListener("input", (event) => {
  if (!fieldRules[event.target.name]) return;
  validateField(event.target);

  if (event.target.name === "password" && form.elements.confirmPassword.value) {
    validateField(form.elements.confirmPassword);
  }
});

form.addEventListener("change", (event) => {
  if (!fieldRules[event.target.name]) return;
  validateField(event.target);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  if (!validateForm()) {
    const firstInvalid = form.querySelector("[aria-invalid='true']");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  successMessage.textContent = "Validation passed. Form is ready to submit.";
  form.reset();
});
