const nodemailer = require('nodemailer');
const { validationResult } = require('express-validator');
const { Artisan } = require('../models');
const transporter = require('../config/mailer');

// Envoie le message d'un visiteur à l'artisan choisi
async function envoyerMessage(req, res) {
  try {
    // Je regarde si les champs ont passé la validation
    const erreurs = validationResult(req);
    if (!erreurs.isEmpty()) {
      return res.status(400).json({
        erreurs: erreurs.array().map((e) => ({ champ: e.path, message: e.msg })),
      });
    }

    // Je retrouve l'artisan dans la base : son e-mail vient de là, jamais du visiteur
    const artisan = await Artisan.findByPk(Number(req.params.id), {
      attributes: ['id', 'nom', 'email'],
    });
    if (!artisan) {
      return res.status(404).json({ message: 'Artisan introuvable' });
    }

    const { nom, email, objet, message } = req.body;

    const info = await transporter.sendMail({
      // L'expéditeur est l'adresse du site
      from: process.env.MAIL_FROM,
      to: artisan.email,
      // Quand l'artisan clique sur "Répondre", il écrit directement au visiteur
      replyTo: email,
      subject: `[Trouve ton artisan] ${objet}`,
      // J'envoie du texte brut uniquement (pas de HTML)
      text: `Message de ${nom} (${email}) :\n\n${message}`,
    });

    // Avec Ethereal, j'affiche le lien pour voir le mail dans la console
    const apercu = nodemailer.getTestMessageUrl(info);
    if (apercu) {
      console.log('Aperçu du mail :', apercu);
    }

    res.json({ message: 'Votre message a bien été envoyé' });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: "Le message n'a pas pu être envoyé" });
  }
}

module.exports = { envoyerMessage };