/* =========================================
   NAVIGATION
   ========================================= */

const homeLink = document.querySelector('.nav-links a[href="#top"]');
const aboutLink = document.querySelector('.nav-links a[href="#about"]');
const handsOnLink = document.querySelector('.nav-links a[href="#hands-on"]');
const writingLink = document.querySelector('.nav-links a[href="#writing"]');

const aboutSection = document.getElementById("about");
const handsOnSection = document.getElementById("hands-on");
const writingSection = document.getElementById("writing");

document.querySelectorAll('a[href="#top"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.removeProperty("scroll-behavior");
    history.replaceState(null, "", window.location.pathname + window.location.search);
    updateActiveNavigation();
  });
});

function updateActiveNavigation() {
  const aboutTop = aboutSection?.getBoundingClientRect().top ?? Infinity;
  const handsOnTop = handsOnSection?.getBoundingClientRect().top ?? Infinity;
  const writingTop = writingSection?.getBoundingClientRect().top ?? Infinity;
  const threshold = 150;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;

  let active = "home";

  if (writingTop <= threshold || (atBottom && writingTop < window.innerHeight)) {
    active = "writing";
  } else if (handsOnTop <= threshold) {
    active = "hands-on";
  } else if (aboutTop <= threshold) {
    active = "about";
  }

  const links = { home: homeLink, about: aboutLink, "hands-on": handsOnLink, writing: writingLink };

  Object.entries(links).forEach(([name, link]) => {
    if (!link) return;
    const selected = name === active;
    link.classList.toggle("active", selected);
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
window.addEventListener("resize", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);
window.addEventListener("pageshow", updateActiveNavigation);
window.addEventListener("hashchange", updateActiveNavigation);

updateActiveNavigation();