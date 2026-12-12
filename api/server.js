// Je charge les variables du fichier .env, avant tout le reste
require('dotenv').config();

const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function demarrer() {
  try {
    // Je vérifie que la connexion à la base fonctionne
    await sequelize.authenticate();
    console.log('Connexion à la base de données réussie');

    // Si la base répond, je lance le serveur
    app.listen(PORT, () => {
      console.log(`API lancée sur http://localhost:${PORT}`);
    });
  } catch (erreur) {
    // Sinon j'affiche l'erreur et j'arrête le programme
    console.error('Impossible de se connecter à la base :', erreur.message);
    process.exit(1);
  }
}

demarrer();