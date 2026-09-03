(() => {
  const nav = document.getElementById('toc-nav');
  const sections = [...document.querySelectorAll('[data-toc]')];
  const links = new Map();

  sections.forEach((section) => {
    const a = document.createElement('a');
    a.href = `#${section.id}`;
    a.textContent = section.dataset.toc;
    const level = section.dataset.tocLevel || '2';
    a.className = `level-${level}`;
    nav.appendChild(a);
    links.set(section.id, a);
  });

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    links.forEach(link => link.classList.remove('active'));
    links.get(visible[0].target.id)?.classList.add('active');
  }, { rootMargin: '-90px 0px -70% 0px', threshold: [0, 1] });
  sections.forEach(section => observer.observe(section));

  document.querySelectorAll('[data-copy-target]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.querySelector(button.dataset.copyTarget);
      const text = target?.innerText || '';
      try {
        await navigator.clipboard.writeText(text);
        const label = button.querySelector('strong');
        const before = label.textContent;
        label.textContent = 'Copied';
        setTimeout(() => label.textContent = before, 1400);
      } catch (_) {
        // Clipboard may be unavailable on local file:// previews.
      }
    });
  });

  const backTop = document.getElementById('back-top');
  window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 700), { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
