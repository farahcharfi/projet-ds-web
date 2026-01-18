// js/script.js

// Initialise EmailJS
emailjs.init("GVj03ylbHGNNa6PFN"); // Remplacez par votre User ID EmailJS

// Sélection du formulaire et du paragraphe de statut
const form = document.getElementById('contact-form');
const status = document.getElementById('status');

// Gestion de l'envoi du formulaire
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    emailjs.sendForm('service_u8ilg3y', 'template_rw5r4ud', this)
        .then(() => {
            status.textContent = "Message envoyé avec succès !";
            status.style.color = "green";
            form.reset(); // Réinitialise le formulaire
        })
        .catch((err) => {
            status.textContent = "Erreur lors de l'envoi : " + JSON.stringify(err);
            status.style.color = "red";
        });
});
