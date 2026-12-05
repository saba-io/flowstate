function words(id, value) {
  const target = document.getElementById(id);
  value.split(' ').forEach((word, index) => {
    const container = document.createElement('span');
    container.className = 'word';
    const inner = document.createElement('span');
    inner.textContent = word;
    inner.style.setProperty('--i', index);
    container.append(inner);
    target.append(container, ' ');
  });
}
words('heading', 'Deep Work in a Distracted World');
words('description', 'Cut through the noise, reclaim your attention, and do work that truly matters.');
const form = document.getElementById('waitlist');
form.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('form-message');
  if (!email.checkValidity()) {
    message.textContent = 'Please enter a valid email address.';
    email.focus();
    return;
  }
  message.textContent = 'Thanks for your interest. This preview does not store email addresses.';
  form.reset();
});

// Colour preference only: both engines read the same mode without restarting.
(() => {
  const button = document.getElementById('fluid-color-toggle');
  const key = 'flowstate.fluidColor';
  let mode = 'multi';
  try { if (localStorage.getItem(key) === 'single') mode = 'single'; } catch (_) {}
  function apply() {
    document.documentElement.dataset.fluidColor = mode;
    button.setAttribute('aria-pressed', String(mode === 'multi'));
    button.textContent = mode === 'multi' ? 'Multicolour' : 'Single colour';
  }
  apply();
  button.addEventListener('click', () => {
    mode = mode === 'multi' ? 'single' : 'multi';
    apply();
    try { localStorage.setItem(key, mode); } catch (_) {}
  });
})();
