const { body, param } = require('express-validator');

// Règles de validation du formulaire de contact
const validationsContact = [
  // L'id de l'artisan dans l'adresse doit être un entier positif
  param('id').isInt({ min: 1 }).withMessage('Identifiant invalide'),

  body('nom')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit contenir entre 2 et 100 caractères'),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Adresse e-mail invalide')
    .isLength({ max: 255 })
    .withMessage('Adresse e-mail trop longue'),

  body('objet')
    .trim()
    .isLength({ min: 2, max: 150 })
    .withMessage("L'objet doit contenir entre 2 et 150 caractères")
    // Pas de retour à la ligne dans l'objet (pour éviter l'injection dans les en-têtes du mail)
    .matches(/^[^\r\n]+$/)
    .withMessage("L'objet ne doit pas contenir de retour à la ligne"),

  body('message')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Le message doit contenir entre 10 et 2000 caractères'),
];

module.exports = { validationsContact };