const { Op } = require('sequelize');
const { Artisan, Specialite, Categorie } = require('../models');

// Ce que je renvoie avec chaque artisan : sa spécialité et la catégorie de cette spécialité.
// J'utilise une fonction pour avoir un objet tout neuf à chaque appel (je le modifie parfois)
function inclureSpecialite() {
  return {
    model: Specialite,
    as: 'specialite',
    attributes: ['id', 'nom'],
    include: [{ model: Categorie, as: 'categorie', attributes: ['id', 'nom'] }],
  };
}

// Liste des artisans, avec filtres facultatifs : ?categorie=1 et ?recherche=boucherie
async function listerArtisans(req, res) {
  try {
    const { categorie, recherche } = req.query;
    const where = {};
    const include = inclureSpecialite();

    // Filtre par catégorie : je vérifie que c'est bien un nombre entier positif
    if (categorie !== undefined) {
      const idCategorie = Number(categorie);
      if (!Number.isInteger(idCategorie) || idCategorie < 1) {
        return res.status(400).json({ message: 'Catégorie invalide' });
      }
      include.where = { categorie_id: idCategorie };
    }

    // Recherche par nom : je limite la longueur du texte à 100 caractères
    if (recherche) {
      const texte = String(recherche).trim().slice(0, 100);
      where.nom = { [Op.like]: `%${texte}%` };
    }

    const artisans = await Artisan.findAll({
      where,
      include: [include],
      order: [['nom', 'ASC']],
    });
    res.json(artisans);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// Les 3 artisans du mois (ceux qui ont top = true), les mieux notés en premier
async function listerArtisansDuMois(req, res) {
  try {
    const artisans = await Artisan.findAll({
      where: { top: true },
      include: [inclureSpecialite()],
      order: [['note', 'DESC']],
      limit: 3,
    });
    res.json(artisans);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// La fiche complète d'un artisan, à partir de son id
async function recupererArtisan(req, res) {
  try {
    // Je vérifie que l'id est bien un nombre entier positif
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }

    const artisan = await Artisan.findByPk(id, { include: [inclureSpecialite()] });

    // Si aucun artisan n'a cet id, je renvoie une erreur 404
    if (!artisan) {
      return res.status(404).json({ message: 'Artisan introuvable' });
    }
    res.json(artisan);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

module.exports = { listerArtisans, listerArtisansDuMois, recupererArtisan };