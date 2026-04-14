// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── FAQ ACCORDION ──
function toggleFaq(el) {
  const item = el.parentElement;
  const icon = el.querySelector('.faq-icon');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-icon').textContent = '+';
  });

  if (!isOpen) {
    item.classList.add('open');
    icon.textContent = '−';
  }
}