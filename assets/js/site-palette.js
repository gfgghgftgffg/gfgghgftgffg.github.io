(() => {
  const root = document.documentElement;
  const storageKey = 'site-palette';
  const palettes = new Set(['cobalt', 'sage', 'warm']);

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (palettes.has(saved)) root.dataset.sitePalette = saved;
  } catch {
    // The default color still works when storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.site-palette-picker');
    if (!picker) return;
    const buttons = [...picker.querySelectorAll('[data-palette-choice]')];

    function updatePressedState() {
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.paletteChoice === root.dataset.sitePalette));
      }
    }

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const choice = button.dataset.paletteChoice;
        root.dataset.sitePalette = choice;
        updatePressedState();
        try {
          window.localStorage.setItem(storageKey, choice);
        } catch {
          // The selection still applies to the current page.
        }
      });
    }

    updatePressedState();
    picker.hidden = false;
  });
})();
