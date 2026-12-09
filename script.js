const helloButton = document.getElementById('hello-button');
const welcomeMessage = document.getElementById('welcome-message');

helloButton.addEventListener('click', () => {
  welcomeMessage.textContent = 'Welcome to my first website!';
});
