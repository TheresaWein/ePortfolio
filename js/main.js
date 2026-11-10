// Mobile navigation toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Highlight the link of the current page
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === current) {
    a.classList.add("active");
    a.setAttribute("aria-current", "page");
  }
});

// Current year in footer
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
