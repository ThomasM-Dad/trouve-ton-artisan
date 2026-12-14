const Categorie = require('./Categorie');
const Specialite = require('./Specialite');
const Artisan = require('./Artisan');

// Une catégorie contient plusieurs spécialités, une spécialité appartient à une catégorie
Categorie.hasMany(Specialite, { foreignKey: 'categorie_id', as: 'specialites' });
Specialite.belongsTo(Categorie, { foreignKey: 'categorie_id', as: 'categorie' });

// Une spécialité a plusieurs artisans, un artisan a une seule spécialité
Specialite.hasMany(Artisan, { foreignKey: 'specialite_id', as: 'artisans' });
Artisan.belongsTo(Specialite, { foreignKey: 'specialite_id', as: 'specialite' });

// J'exporte tous les modèles au même endroit
module.exports = { Categorie, Specialite, Artisan };