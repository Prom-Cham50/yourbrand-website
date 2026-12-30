// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {

  navbar.classList.toggle("open");

  const isOpen = navbar.classList.contains("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});


// ==============================
// CLOSE MENU AFTER CLICKING
// ==============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// ==============================
// ACTIVE NAVIGATION ON SCROLL
// ==============================

const sections = document.querySelectorAll(
  "#home, #about, #services, #why-us, #testimonials, #contact"
);

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      navLinks.forEach(link => {

        link.classList.remove("active");

        if (
          link.getAttribute("href") ===
          "#" + entry.target.id
        ) {

          link.classList.add("active");

        }

      });

    }

  });

}, {
  rootMargin: "-25% 0px -60% 0px"
});

sections.forEach(section => {

  observer.observe(section);

});