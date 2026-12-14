const express = require('express');
const {
  listerArtisans,
  listerArtisansDuMois,
  recupererArtisan,
} = require('../controllers/artisanController');
const { envoyerMessage } = require('../controllers/contactController');
const { limiteurContact } = require('../middlewares/limiteurs');
const { validationsContact } = require('../middlewares/validationsContact');

const router = express.Router();

// GET /api/artisans (avec ?categorie= et ?recherche= en option)
router.get('/', listerArtisans);

// GET /api/artisans/top
// Cette route doit être AVANT /:id, sinon Express prendrait "top" pour un id
router.get('/top', listerArtisansDuMois);

// GET /api/artisans/3
router.get('/:id', recupererArtisan);

// POST /api/artisans/3/contact
// Dans l'ordre : limite de requêtes, validation des champs, puis envoi du mail
router.post('/:id/contact', limiteurContact, validationsContact, envoyerMessage);

module.exports = router;