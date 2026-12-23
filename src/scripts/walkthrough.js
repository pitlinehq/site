// Approval walkthrough on the homepage. Without this script both steps are shown.
const buttons = document.querySelectorAll('[data-demo]');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-demo-step]').forEach((element) => {
      element.classList.toggle('is-active', element.dataset.demoStep === button.dataset.demo);
    });
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  });
});
