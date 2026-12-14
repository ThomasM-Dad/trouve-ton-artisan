const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modèle Artisan : correspond à la table "artisans"
const Artisan = sequelize.define(
  'Artisan',
  {
    nom: { type: DataTypes.STRING(100), allowNull: false },
    note: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
      // MySQL renvoie la note sous forme de texte ("4.5"), je la convertis en nombre
      get() {
        const valeur = this.getDataValue('note');
        return valeur === null ? null : Number(valeur);
      },
    },
    ville: { type: DataTypes.STRING(100), allowNull: false },
    a_propos: { type: DataTypes.TEXT, allowNull: false },
    email: { type: DataTypes.STRING(255), allowNull: false },
    // Le site web et l'image sont facultatifs
    site_web: { type: DataTypes.STRING(255), allowNull: true },
    image: { type: DataTypes.STRING(255), allowNull: true },
    // true = artisan du mois
    top: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    // Clé étrangère vers la table specialites
    specialite_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  },
  {
    tableName: 'artisans',
    timestamps: false,
  }
);

module.exports = Artisan;