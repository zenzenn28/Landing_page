/* ═══════════════════════════════════════════
   KONTRAKAN BU MULYAWATI — script.js
   ═══════════════════════════════════════════ */

// ─── 1. SCROLL REVEAL ANIMATION ───
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));


// ─── 2. NAVBAR SHADOW ON SCROLL ───
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(28, 23, 17, 0.12)'
    : 'none';
});


// ─── 3. SMOOTH SCROLL UNTUK ANCHOR LINKS ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});


// ─── 4. TAB SWITCHER PAKET HUNIAN ───
const tabs   = document.querySelectorAll('.tipe-tab');
const panels = document.querySelectorAll('.tipe-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    // Update tab aktif
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Update panel aktif
    panels.forEach(p => p.classList.remove('active'));
    document.getElementById('panel-' + target)?.classList.add('active');
  });
});