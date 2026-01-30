
// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

function setMenu(open) {
    mobileMenu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
}

menuBtn?.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

// Close mobile menu when a link is clicked
document.querySelectorAll("#mobileMenu a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
});

// Active nav highlighting + reveal on scroll
const sections = ["background", "impact", "clients", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

const navLinks = Array.from(document.querySelectorAll(".nav-link"));

const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;

              navLinks.forEach((link) => {
                const href = link.getAttribute("href") || "";
                const isActive = href === `#${id}`;
                link.classList.toggle("is-active", isActive);
              });
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
);

sections.forEach((s) => io.observe(s));

// Reveal animations
const revealEls = document.querySelectorAll(".reveal");
const revealIO = new IntersectionObserver(
    (entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");
        });
    },
    { threshold: 0.12 }
);
revealEls.forEach((el) => revealIO.observe(el));