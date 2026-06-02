document.querySelectorAll("[data-scroll-row]").forEach((button) => {
  button.addEventListener("click", () => {
    const row = document.querySelector(`#${button.dataset.scrollRow}`);
    const direction = Number(button.dataset.direction);

    row.scrollBy({
      left: direction * row.clientWidth * 0.85,
      behavior: "smooth"
    });
  });
});
