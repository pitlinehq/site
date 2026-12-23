// Operating system tabs on the install page. Without this script both panels are shown.
const tabs = [...document.querySelectorAll('.os-tab')];

function showOS(os, focus) {
  tabs.forEach((tab) => {
    const active = tab.dataset.os === os;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls'))?.classList.toggle('is-active', active);
    if (active && focus) tab.focus();
  });
  try { localStorage.setItem('pitline-install-os', os); } catch {}
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showOS(tab.dataset.os, false));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    showOS(tabs[next].dataset.os, true);
  });
});

if (tabs.length) {
  let preference;
  try { preference = localStorage.getItem('pitline-install-os'); } catch {}
  if (!tabs.some((tab) => tab.dataset.os === preference)) {
    preference = /Mac|iPhone|iPad/.test(navigator.platform || '') ? 'macos' : 'linux';
  }
  showOS(preference, false);
}
