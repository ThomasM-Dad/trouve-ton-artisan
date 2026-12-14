const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

// Je récupère les routes et la limite de requêtes
const categorieRoutes = require('./routes/categorieRoutes');
const artisanRoutes = require('./routes/artisanRoutes');
const { limiteurGlobal } = require('./middlewares/limiteurs');

const app = express();

// Helmet ajoute des en-têtes de sécurité à chaque réponse
app.use(helmet());

// CORS : seul le site du client (défini dans le .env) a le droit d'appeler l'API
app.use(cors({ origin: process.env.CLIENT_URL }));

// Pour pouvoir lire le JSON envoyé dans les requêtes (taille limitée à 10 ko)
app.use(express.json({ limit: '10kb' }));

// Limite générale du nombre de requêtes par adresse IP
app.use('/api', limiteurGlobal);

// Route de test pour vérifier que l'API répond
app.get('/api/sante', (req, res) => {
  res.json({ statut: 'ok' });
});

// Les routes de l'API
app.use('/api/categories', categorieRoutes);
app.use('/api/artisans', artisanRoutes);

// Si aucune route ne correspond à l'adresse demandée, je renvoie une erreur 404 en JSON
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

// Gestionnaire d'erreurs général : il attrape les erreurs non prévues (ex : JSON mal formé)
// Il doit rester le TOUT DERNIER app.use du fichier
app.use((erreur, req, res, next) => {
  // Une erreur causée par le client (JSON invalide, requête trop grosse...) : je renvoie un 4xx
  if (erreur.status && erreur.status < 500) {
    return res.status(erreur.status).json({ message: 'Requête invalide' });
  }
  // Pour tout le reste, je garde le détail dans la console et je ne montre rien au client
  console.error(erreur);
  res.status(500).json({ message: 'Erreur serveur' });
});

// J'exporte l'application pour la démarrer dans server.js
module.exports = app;