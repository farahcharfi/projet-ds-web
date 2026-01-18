document.addEventListener('DOMContentLoaded', function () {
  const images = document.querySelectorAll('.img-diplome');
  images.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function () {
      let overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay';
      overlay.innerHTML = `<img src='${img.src}' class='lightbox-img'><span class='lightbox-close'>&times;</span>`;
      document.body.appendChild(overlay);
      overlay.querySelector('.lightbox-close').onclick = function () {
        overlay.remove();
      };
      overlay.onclick = function (e) {
        if (e.target === overlay) overlay.remove();
      };
    });
  });
});
