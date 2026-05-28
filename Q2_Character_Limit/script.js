const maxCharacters = 200;
const warningAt = Math.floor(maxCharacters * 0.8);
const dangerAt = Math.floor(maxCharacters * 0.9);

const textarea = document.querySelector("#postText");
const counter = document.querySelector("#counter");
const form = document.querySelector("#postForm");
const submitButton = document.querySelector("#submitButton");
const preview = document.querySelector("#preview");
const previewText = document.querySelector("#previewText");

function updateCounter() {
  if (textarea.value.length > maxCharacters) {
    textarea.value = textarea.value.slice(0, maxCharacters);
  }

  const used = textarea.value.length;
  const remaining = maxCharacters - used;

  counter.textContent = `${remaining} character${remaining === 1 ? "" : "s"} remaining`;
  counter.classList.toggle("warning", used >= warningAt && used < dangerAt);
  counter.classList.toggle("danger", used >= dangerAt);
  submitButton.disabled = used === 0;
}

textarea.addEventListener("input", updateCounter);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = textarea.value.trim();
  if (!message) return;

  previewText.textContent = message;
  preview.hidden = false;
  textarea.value = "";
  updateCounter();
});

updateCounter();

