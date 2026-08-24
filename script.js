// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll-reveal for sections (respects prefers-reduced-motion via CSS transition-duration override)
const revealTargets = document.querySelectorAll('.section, .hero__col');
revealTargets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => io.observe(el));
