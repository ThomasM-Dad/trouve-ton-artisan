// Je récupère la classe Sequelize pour pouvoir me connecter à MySQL
const { Sequelize } = require('sequelize');

// Je crée la connexion avec les infos du fichier .env
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    // Je désactive l'affichage de toutes les requêtes SQL dans la console
    logging: false,
    dialectOptions: {
      // MySQL 8 demande la clé publique du serveur pour vérifier le mot de passe.
      // Je l'autorise uniquement parce que je suis en local (localhost).
      // En ligne, il faudra utiliser une connexion chiffrée (SSL) à la place.
      allowPublicKeyRetrieval: true,
    },
  }
);

// J'exporte la connexion pour l'utiliser dans les autres fichiers
module.exports = sequelize;