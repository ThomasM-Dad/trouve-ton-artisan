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

// J'exporte l'application pour la démarrer dans server.js
module.exports = app;