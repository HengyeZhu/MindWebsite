function attachDialog(modal, label, closeControl) {
  const dialog = document.createElement('dialog');
  dialog.className = 'docs-dialog';
  dialog.setAttribute('aria-label', label);
  modal.before(dialog);
  dialog.append(modal);

  function sync() {
    const active = modal.classList.contains('is-active');
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeControl.click();
  });
  new MutationObserver(sync).observe(modal, {attributes: true, attributeFilter: ['class']});
  sync();
}

function labelIconControl(control, label) {
  control.setAttribute('role', 'button');
  control.setAttribute('aria-label', label);
  control.tabIndex = 0;
  control.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      control.click();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const settings = document.getElementById('documenter-settings');
  attachDialog(settings, 'Settings', settings.querySelector('.delete'));

  const observer = new MutationObserver(attachSearch);
  function attachSearch() {
    const search = document.getElementById('search-modal');
    if (!search) return;
    observer.disconnect();
    const close = search.querySelector('.close-search-modal');
    labelIconControl(close, 'Close search');
    labelIconControl(search.querySelector('.link-icon'), 'Copy search link');
    search.querySelector('.documenter-search-input').setAttribute('aria-label', 'Search documentation');
    attachDialog(search, 'Search documentation', close);
  }

  observer.observe(document.body, {childList: true});
  attachSearch();
});
