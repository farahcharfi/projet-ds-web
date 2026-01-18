// ===== TEMOIGNAGE PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation d'apparition pour le contenu
    const content = document.querySelector('.temoignage-content');
    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(20px)';
        setTimeout(() => {
            content.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
        }, 100);
    }

    // Animation pour l'icône
    const icon = document.querySelector('.icon');
    if (icon) {
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0.8)';
        setTimeout(() => {
            icon.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
        }, 400);
    }
});
