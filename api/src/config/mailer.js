const nodemailer = require('nodemailer');

// Je crée le "transporteur" qui se charge d'envoyer les mails
// Les infos de connexion viennent du fichier .env
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  // Sur le port 587, la connexion démarre en clair puis passe en chiffré (STARTTLS)
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

module.exports = transporter;