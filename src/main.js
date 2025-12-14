import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'
import App from './App.js'

// Gestion des erreurs Vue
window.addEventListener('error', function(event) {
  console.error('Erreur globale:', event.error);
});

// Initialiser Vue
try {
  const app = createApp(App);
  
  // Options de configuration globale
  app.config.errorHandler = (err, instance, info) => {
    console.error('Erreur Vue:', err);
    console.log('Instance:', instance);
    console.log('Info:', info);
  };
  
  // Monter l'application
  app.mount('#app');
  console.log('Vue.js initialisé avec succès!');
} catch (error) {
  console.error('Erreur lors de l\'initialisation de Vue:', error);
}
