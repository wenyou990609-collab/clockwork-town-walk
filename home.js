const movie = document.querySelector('#movie');
const credits = document.querySelector('#authors');
const video = movie.querySelector('video');
document.querySelector('#watch').addEventListener('click', () => {
  movie.showModal();
  video.play().catch(() => {});
});
movie.addEventListener('close', () => video.pause());
document.querySelector('#credits').addEventListener('click', () => credits.showModal());
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

if (location.hash === '#movie') document.querySelector('#watch').click();
