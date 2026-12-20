// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Nav: scrolled state + mobile toggle =====
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Typing effect for hero role =====
const roles = [
  "AI Engineer",
  "AI Quality Engineer",
  "LLM Evaluation Specialist",
  "GenAI Builder",
];
const typeTarget = document.getElementById("typeTarget");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeTarget && !prefersReduced) {
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const word = roles[roleIdx];
    charIdx += deleting ? -1 : 1;
    typeTarget.textContent = word.slice(0, charIdx);

    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx === word.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  };
  tick();
} else if (typeTarget) {
  typeTarget.textContent = roles[0];
}

// ===== Count-up stats =====
const animateCount = (el) => {
  const target = parseFloat(el.dataset.count);
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
};

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".stat-num").forEach((el) => {
  if (prefersReduced) el.textContent = el.dataset.count;
  else statObserver.observe(el);
});

// ===== Active nav link highlight =====
const sections = document.querySelectorAll("main section[id]");
const navAnchors = navLinks.querySelectorAll("a");
const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach((a) =>
          a.style.setProperty("color", a.getAttribute("href") === `#${id}` ? "var(--text)" : "")
        );
      }
    });
  },
  { threshold: 0.5 }
);
sections.forEach((s) => spyObserver.observe(s));
