(() => {
  const publicationTools = document.querySelector('[data-publication-tools]');
  if (publicationTools) {
    const search = publicationTools.querySelector('input');
    const filters = [...publicationTools.querySelectorAll('[data-publication-filter]')];
    const cards = [...document.querySelectorAll('[data-publication]')];
    const status = publicationTools.querySelector('[data-publication-status]');
    const empty = document.querySelector('[data-publication-empty]');
    const reset = empty.querySelector('[data-publication-reset]');
    let category = 'all';

    function filterPublications() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      for (const card of cards) {
        const searchable = card.querySelector('.archive__item-title').textContent + ' ' +
          card.querySelector('.publication-card__meta').textContent;
        card.hidden = (category !== 'all' && category !== card.dataset.publication) ||
          !searchable.toLowerCase().includes(query);
        if (!card.hidden) visible++;
      }
      for (const filter of filters) {
        filter.setAttribute('aria-pressed', String(filter.dataset.publicationFilter === category));
      }
      empty.hidden = visible > 0;
      status.textContent = visible + ' of ' + cards.length + ' publications shown.';
    }

    search.addEventListener('input', filterPublications);
    for (const filter of filters) {
      filter.addEventListener('click', () => {
        category = filter.dataset.publicationFilter;
        filterPublications();
      });
    }
    reset.addEventListener('click', () => {
      category = 'all';
      search.value = '';
      filterPublications();
      search.focus();
    });
    publicationTools.hidden = false;
    filterPublications();
  }

  if (navigator.clipboard) {
    for (const details of document.querySelectorAll('.publication-card .archive__citation, .pi-routing-config')) {
      const code = details.querySelector('code');
      const button = document.createElement('button');
      const label = details.classList.contains('pi-routing-config') ? 'Copy TOML' : 'Copy BibTeX';
      const status = document.createElement('span');
      button.type = 'button';
      button.className = 'academic-copy';
      button.textContent = label;
      status.className = 'academic-copy-status';
      status.setAttribute('role', 'status');
      button.addEventListener('click', async () => {
        status.textContent = '';
        try {
          await navigator.clipboard.writeText(code.textContent);
          status.textContent = 'Copied.';
        } catch {
          status.textContent = 'Copy unavailable. Select the code to copy it manually.';
        }
      });
      details.append(button, status);
    }
  }

  for (const preview of document.querySelectorAll('[data-preview-switch]')) {
    const controls = preview.querySelector('[data-preview-controls]');
    const buttons = [...controls.querySelectorAll('[data-preview]')];
    const panels = [...preview.querySelectorAll('[data-preview-panel]')];
    function select(button) {
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      for (const panel of panels) panel.hidden = panel.id !== button.dataset.preview;
    }
    for (const button of buttons) button.addEventListener('click', () => select(button));
    select(buttons.find(button => button.getAttribute('aria-pressed') === 'true'));
    controls.hidden = false;
  }
})();
