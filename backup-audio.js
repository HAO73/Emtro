// Script de secours pour l'audio - indépendant de Vue.js
console.log("Script de contrôle audio chargé");

// Ajouter un bouton directement dans le document, sans dépendre de Vue.js
document.addEventListener('DOMContentLoaded', function() {
    console.log("Création du bouton audio");
    
    // Créer le bouton
    const audioButton = document.createElement('button');
    audioButton.id = 'audio-control-button';
    audioButton.textContent = 'Jouer la musique';
    audioButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 15px 25px;
        background-color: rgba(0, 0, 0, 0.7);
        color: white;
        border: 2px solid white;
        border-radius: 5px;
        cursor: pointer;
        font-family: Arial, sans-serif;
        z-index: 9999;
        font-size: 16px;
        transition: all 0.3s ease;
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
    `;
    
    // Ajouter des styles pour le survol
    audioButton.onmouseover = function() {
        this.style.backgroundColor = 'rgba(50, 50, 50, 0.9)';
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.5)';
    };
    
    audioButton.onmouseout = function() {
        this.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.3)';
    };
    
    // Créer l'élément audio
    const audio = new Audio('./src/assets/EmTro-Eclipseum.wav');
    audio.loop = true;
    
    // État de lecture
    let isPlaying = false;
    
    // Ajouter un gestionnaire d'événements
    audioButton.addEventListener('click', function() {
        console.log("Clic sur le bouton audio détecté");
        
        if (isPlaying) {
            audio.pause();
            this.textContent = 'Jouer la musique';
            isPlaying = false;
            console.log("Audio mis en pause");
        } else {
            console.log("Tentative de lecture audio...");
            
            // Créer un nouveau contexte audio pour forcer l'interaction
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Tenter de jouer le son
            audio.play()
                .then(function() {
                    audioButton.textContent = 'Couper le son';
                    isPlaying = true;
                    console.log("Lecture audio réussie!");
                })
                .catch(function(error) {
                    console.error("Erreur de lecture:", error);
                    alert("Erreur lors de la lecture: " + error.message);
                });
        }
    });
    
    // Ajouter le bouton au document
    document.body.appendChild(audioButton);
    console.log("Bouton audio ajouté au document");
    
    // Essayer de charger l'audio en avance
    audio.load();
    audio.addEventListener('canplaythrough', function() {
        console.log("Audio préchargé et prêt à être joué");
    });
    
    audio.addEventListener('error', function(e) {
        console.error("Erreur lors du chargement de l'audio:", e);
    });
});
