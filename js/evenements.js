// ===== EVENEMENTS PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Lightbox pour les photos
    const photos = document.querySelectorAll('.photo');
    
    photos.forEach(photo => {
        photo.addEventListener('click', function() {
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';
            overlay.innerHTML = `
                <img src="${photo.src}" class="lightbox-img" alt="${photo.alt}">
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

    // Animation d'apparition pour les événements
    const evenements = document.querySelectorAll('.evenement');
    evenements.forEach((evenement, index) => {
        evenement.style.opacity = '0';
        evenement.style.transform = 'translateY(30px)';
        setTimeout(() => {
            evenement.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            evenement.style.opacity = '1';
            evenement.style.transform = 'translateY(0)';
        }, index * 150);
    });
});
