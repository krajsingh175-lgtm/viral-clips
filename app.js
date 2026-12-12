const form = document.querySelector("#clipForm");
const input = document.querySelector("#videoUrl");
const button = document.querySelector("#analyzeButton");
const message = document.querySelector("#formMessage");

form.addEventListener("submit", (event) => {
  event.preventEvent?.();
  event.preventDefault();

  const value = input.value.trim();
  const isYouTube = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(value);
  if (!isYouTube) {
    message.textContent = "Enter a valid YouTube video URL.";
    input.focus();
    return;
  }

  button.classList.add("loading");
  button.disabled = true;
  button.querySelector("span").textContent = "Analyzing";
  message.textContent = "Video processing is ready to be connected to the backend.";

  window.setTimeout(() => {
    button.classList.remove("loading");
    button.disabled = false;
    button.querySelector("span").textContent = "Find clips";
  }, 1200);
});

document.querySelectorAll(".format-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".format-option").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    option.classList.add("active");
    option.setAttribute("aria-pressed", "true");
  });
});
