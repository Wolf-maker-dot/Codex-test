// Год обновляется автоматически.
document.querySelector('#year').textContent = new Date().getFullYear();

// Браузер сначала проверяет обязательные поля и формат email.
const form = document.querySelector('form');
const statusMessage = form.querySelector('[role="status"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  statusMessage.textContent = 'Demo complete. Your message was not sent.';
});

form.addEventListener('input', () => {
  statusMessage.textContent = '';
});
