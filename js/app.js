const basicButton = document.querySelector("#basic-hamburger");
const premiumButton = document.querySelector("#premium-hamburger");
const status = document.querySelector("#status");

function toggleButton(button, label) {
  const active = button.classList.toggle("active");
  button.setAttribute("aria-expanded", String(active));
  button.setAttribute("aria-label", active ? "Close menu" : "Open menu");
  status.textContent = `${label} menu button ${active ? "opened" : "closed"}.`;
}

basicButton.addEventListener("click", () => toggleButton(basicButton, "Basic"));
premiumButton.addEventListener("click", () => toggleButton(premiumButton, "Premium"));
