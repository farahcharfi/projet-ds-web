// ===== COMPETENCES PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation d'apparition pour les catégories
    const categories = document.querySelectorAll('.competence-category');
    categories.forEach((category, index) => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(20px)';
        setTimeout(() => {
            category.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            category.style.opacity = '1';
            category.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animation pour les langues
    const items = document.querySelectorAll('.langue-item');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, 200 + (index * 100));
    });

    // Lightbox pour les images de diplômes
    const diplomeImages = document.querySelectorAll('.diplome-img');
    diplomeImages.forEach(img => {
        img.addEventListener('click', function() {
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';
            overlay.innerHTML = `
                <img src="${img.src}" class="lightbox-img" alt="${img.alt}">
                <span class="lightbox-close">&times;</span>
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
});
