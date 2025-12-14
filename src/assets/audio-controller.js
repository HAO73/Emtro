// Contrôleur audio indépendant de Vue.js
document.addEventListener('DOMContentLoaded', () => {
    console.log("Contrôleur audio initialisé");
    
    // Attendre un peu pour s'assurer que Vue.js a fini de charger
    setTimeout(() => {
        setupAudioButton();
    }, 1000);
});

function setupAudioButton() {
    // Chercher le bouton de contrôle audio ajouté par Vue
    const audioButton = document.querySelector('.audio-toggle');
    if (!audioButton) {
        console.error("Bouton audio non trouvé");
        return;
    }
    
    console.log("Bouton audio trouvé, configuration en cours...");
    
    // Créer notre propre élément audio
    const audio = new Audio('./src/assets/EmTro-Eclipseum.wav');
    audio.loop = true;
    
    // Variable pour suivre l'état
    let isPlaying = false;
    
    // Remplacer le gestionnaire d'événements du bouton
    audioButton.addEventListener('click', (e) => {
        e.stopPropagation(); // Empêcher Vue.js de gérer l'événement
        
        console.log("Clic sur le bouton audio détecté");
        
        if (isPlaying) {
            audio.pause();
            audioButton.textContent = 'Jouer la musique';
            isPlaying = false;
            console.log("Audio mis en pause");
        } else {
            // Essayer de jouer avec une promesse
            audio.play()
                .then(() => {
                    audioButton.textContent = 'Couper le son';
                    isPlaying = true;
                    console.log("Audio en cours de lecture");
                })
                .catch(error => {
                    console.error("Erreur de lecture:", error);
                    alert("Erreur lors de la lecture audio: " + error.message);
                });
        }
    });
    
    console.log("Configuration du bouton audio terminée");
}
