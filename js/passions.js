// ===== PASSIONS PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation des cartes au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Appliquer l'animation aux cartes de passion
    const passionCards = document.querySelectorAll('.passion-card');
    passionCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        setTimeout(() => {
            observer.observe(card);
        }, index * 150);
    });
    
    // Appliquer l'animation aux qualités
    const qualiteItems = document.querySelectorAll('.qualite-item');
    qualiteItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        setTimeout(() => {
            observer.observe(item);
        }, 300 + (index * 100));
    });
    
    // Lightbox pour les images de passions
    const passionImages = document.querySelectorAll('.passion-image');
    passionImages.forEach(imageContainer => {
        const img = imageContainer.querySelector('img');
        if (img) {
            imageContainer.addEventListener('click', function() {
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
        }
    });
    
    // Gestion des images manquantes
    const images = document.querySelectorAll('.passion-image img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23e5e7eb"/><text x="200" y="150" font-family="Arial" font-size="20" fill="%236b7280" text-anchor="middle">Image non disponible</text></svg>';
            this.alt = 'Image non disponible';
        });
    });
});