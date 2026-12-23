// Copy buttons on commands. Without this script the command stays selectable text.
function fallbackCopy(text) {
  const active = document.activeElement;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.cssText = 'position:fixed;top:0;left:-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch {}
  textarea.remove();
  if (active && active.focus) active.focus();
  return copied;
}

document.querySelectorAll('.cmd[data-copy]').forEach((wrap) => {
  const button = wrap.querySelector('.copy-btn');
  const code = wrap.querySelector('code');
  if (!button || !code) return;
  const status = document.createElement('span');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  wrap.appendChild(status);
  let reset;
  button.addEventListener('click', async () => {
    const text = code.textContent.replace(/\n$/, '');
    let copied = false;
    button.disabled = true;
    clearTimeout(reset);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {}
    if (!copied) copied = fallbackCopy(text);
    button.disabled = false;
    button.textContent = copied ? 'Copied' : 'Try again';
    button.classList.toggle('is-copied', copied);
    status.textContent = copied ? 'Command copied.' : 'Could not copy. Select and copy the command manually.';
    if (copied && wrap.dataset.event) window.gtag?.('event', wrap.dataset.event);
    if (copied) reset = setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('is-copied');
      status.textContent = '';
    }, 2200);
  });
});
