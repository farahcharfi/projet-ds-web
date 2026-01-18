// ===== PARCOURS PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Lightbox pour les images de diplômes
    const images = document.querySelectorAll('.img-diplome');
    
    images.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';
            overlay.innerHTML = `
                <img src='${img.src}' class='lightbox-img' alt='${img.alt}'>
                <span class='lightbox-close'>&times;</span>
            `;
            document.body.appendChild(overlay);
            
            overlay.querySelector('.lightbox-close').onclick = function() {
                overlay.remove();
            };
            
            overlay.onclick = function(e) {
                if (e.target === overlay) {
                    overlay.remove();
                }
            };
        });
    });

    // Animation d'apparition pour les items
    const items = document.querySelectorAll('.parcours-item');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150);
    });
});
