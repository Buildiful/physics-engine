(() => {
  const key = 'buildiful.physics-engine.theme';
  let theme = 'light';
  try { theme = localStorage.getItem(key) === 'dark' ? 'dark' : 'light'; } catch (_) {}
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/></svg>';
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>';
  const button = document.getElementById('theme-toggle');
  function apply() { document.documentElement.dataset.theme = theme; if (button) { button.innerHTML = theme === 'dark' ? sun : moon; const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`; button.setAttribute('aria-label', label); button.title = label; } }
  apply(); button?.addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(key,theme); } catch (_) {} apply(); });
})();
