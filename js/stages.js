// ===== STAGES PAGE JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Animation d'apparition pour les stages
    const stages = document.querySelectorAll('.stage-item');
    stages.forEach((stage, index) => {
        stage.style.opacity = '0';
        stage.style.transform = 'translateX(-30px)';
        setTimeout(() => {
            stage.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            stage.style.opacity = '1';
            stage.style.transform = 'translateX(0)';
        }, index * 200);
    });
});
