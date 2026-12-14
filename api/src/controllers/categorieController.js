const { Categorie } = require('../models');

// Renvoie toutes les catégories, dans l'ordre de l'id (c'est l'ordre du menu du header)
async function listerCategories(req, res) {
  try {
    const categories = await Categorie.findAll({ order: [['id', 'ASC']] });
    res.json(categories);
  } catch (erreur) {
    // Je garde le détail de l'erreur dans la console, mais je n'envoie rien de technique au client
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

module.exports = { listerCategories };