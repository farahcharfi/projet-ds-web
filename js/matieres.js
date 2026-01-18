// ===== MATIERES PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation d'apparition pour les matières
    const matieres = document.querySelectorAll('.matière-item');
    matieres.forEach((matiere, index) => {
        matiere.style.opacity = '0';
        matiere.style.transform = 'scale(0.9)';
        setTimeout(() => {
            matiere.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            matiere.style.opacity = '1';
            matiere.style.transform = 'scale(1)';
        }, index * 80);
    });

    // Animation pour les projets
    const projets = document.querySelectorAll('.projet-item');
    projets.forEach((projet, index) => {
        projet.style.opacity = '0';
        projet.style.transform = 'translateY(20px)';
        setTimeout(() => {
            projet.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            projet.style.opacity = '1';
            projet.style.transform = 'translateY(0)';
        }, 300 + (index * 150));
    });
});
