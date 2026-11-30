const header = document.querySelector<HTMLElement>('[data-header]');
const marks = [...document.querySelectorAll<HTMLElement>('.scroll-meter i')];
let queued = false;
function updateScroll() {
  queued = false;
  const total = document.documentElement.scrollHeight - innerHeight;
  const progress = total > 0 ? scrollY / total : 0;
  if (header) header.dataset.scrolled = String(scrollY > 16);
  const active = Math.min(marks.length - 1, Math.round(progress * (marks.length - 1)));
  marks.forEach((mark, index) => {
    mark.dataset.active = String(index === active);
    mark.dataset.near = String(Math.abs(index - active) === 1);
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(updateScroll); } }, { passive: true });
updateScroll();

for (const card of document.querySelectorAll<HTMLElement>('[data-tool-card]')) {
  card.addEventListener('pointermove', event => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
  });
}

document.querySelectorAll<HTMLAnchorElement>('[data-case-link]').forEach(link => {
  link.addEventListener('click', () => {
    try { sessionStorage.setItem('case-source', JSON.stringify({ source: location.pathname, target: link.pathname, scroll: scrollY, id: link.id, time: Date.now() })); } catch { /* Navigation works without storage. */ }
  });
});
const back = document.querySelector<HTMLAnchorElement>('[data-case-back]');
if (back) {
  try {
    const source = JSON.parse(sessionStorage.getItem('case-source') || 'null');
    if (source && source.target === location.pathname && ['/', '/work/'].includes(source.source) && Date.now() - source.time < 3600000) {
      back.href = source.source;
      const label = back.querySelector('span');
      if (label) label.textContent = source.source === '/' ? '返回首页' : '返回实践';
      back.addEventListener('click', () => sessionStorage.setItem('restore-case-source', 'true'));
    }
  } catch { /* Keep the static fallback link. */ }
}
try {
  if (sessionStorage.getItem('restore-case-source') === 'true') {
    sessionStorage.removeItem('restore-case-source');
    const source = JSON.parse(sessionStorage.getItem('case-source') || 'null');
    if (source?.source === location.pathname && typeof source.scroll === 'number') {
      addEventListener('load', () => {
        scrollTo({ top: source.scroll, behavior: 'instant' });
        document.getElementById(source.id)?.focus({ preventScroll: true });
      }, { once: true });
    }
  }
} catch { /* Native browser history remains available. */ }

const headings = document.querySelectorAll<HTMLElement>('.prose section[id]');
if (headings.length >= 4 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) document.querySelectorAll('.toc a').forEach(link => link.setAttribute('aria-current', String(link.getAttribute('href') === `#${entry.target.id}`)));
  }, { rootMargin: '-15% 0px -60% 0px' });
  headings.forEach(heading => observer.observe(heading));
}
