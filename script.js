const tabs = [...document.querySelectorAll('.feature-tab')];
const featureImage = document.querySelector('#feature-image');
const featureLabel = document.querySelector('#feature-label');
const featureIndex = document.querySelector('#feature-index');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    if (tab.classList.contains('is-active')) return;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    featureImage.classList.add('is-changing');
    window.setTimeout(() => {
      featureImage.src = tab.dataset.image;
      featureImage.alt = `${tab.dataset.label} dans Retro Chip Vault`;
      featureLabel.textContent = tab.dataset.label;
      featureIndex.textContent = tab.dataset.index;
      featureImage.classList.remove('is-changing');
    }, 160);
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section-shell, .workflow, .section-intro').forEach((section) => {
    section.classList.add('reveal');
    revealObserver.observe(section);
  });
}
