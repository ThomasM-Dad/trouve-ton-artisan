const express = require('express');
const {
  listerArtisans,
  listerArtisansDuMois,
  recupererArtisan,
} = require('../controllers/artisanController');

const router = express.Router();

// GET /api/artisans (avec ?categorie= et ?recherche= en option)
router.get('/', listerArtisans);

// GET /api/artisans/top
// Cette route doit être AVANT /:id, sinon Express prendrait "top" pour un id
router.get('/top', listerArtisansDuMois);

// GET /api/artisans/3
router.get('/:id', recupererArtisan);

module.exports = router;