const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const chatToggle = document.querySelector(".facebook-chat-toggle");
const chatPanel = document.querySelector("#facebook-chat-panel");
const chatClose = document.querySelector(".chat-close");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

chatToggle.addEventListener("click", () => {
  const isOpen = chatToggle.getAttribute("aria-expanded") !== "true";
  chatToggle.setAttribute("aria-expanded", String(isOpen));
  chatPanel.hidden = !isOpen;
});

chatClose.addEventListener("click", () => {
  chatPanel.hidden = true;
  chatToggle.setAttribute("aria-expanded", "false");
  chatToggle.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatPanel.hidden) {
    chatPanel.hidden = true;
    chatToggle.setAttribute("aria-expanded", "false");
    chatToggle.focus();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
