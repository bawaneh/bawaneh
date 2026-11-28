const figureDialog = document.querySelector('dialog');
const previewImage = figureDialog.querySelector('img');

if (typeof figureDialog.showModal === 'function') {
  document.querySelectorAll('.figure-button').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      previewImage.src = link.href;
      previewImage.alt = link.querySelector('img').alt;
      figureDialog.showModal();
    });
  });

  figureDialog.addEventListener('close', () => previewImage.removeAttribute('src'));
}
