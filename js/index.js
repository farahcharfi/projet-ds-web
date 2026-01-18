// ===== INDEX PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation d'entrée pour la section bio
    const bio = document.querySelector('.bio');
    if (bio) {
        bio.style.opacity = '0';
        bio.style.transform = 'translateY(20px)';
        setTimeout(() => {
            bio.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            bio.style.opacity = '1';
            bio.style.transform = 'translateY(0)';
        }, 100);
    }

    // Animation pour les icônes sociales
    const icons = document.querySelectorAll('.icon');
    icons.forEach((icon, index) => {
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0.8)';
        setTimeout(() => {
            icon.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
        }, 300 + (index * 100));
    });
});
