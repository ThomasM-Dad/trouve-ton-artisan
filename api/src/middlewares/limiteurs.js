const { rateLimit } = require('express-rate-limit');

// Limite générale : 200 requêtes maximum par adresse IP toutes les 15 minutes
const limiteurGlobal = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de requêtes, réessayez dans quelques minutes' },
});

// Limite plus stricte pour le formulaire de contact (contre le spam) :
// 5 envois maximum par adresse IP toutes les 15 minutes
const limiteurContact = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de messages envoyés, réessayez plus tard' },
});

module.exports = { limiteurGlobal, limiteurContact };