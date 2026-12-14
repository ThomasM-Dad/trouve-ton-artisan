const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modèle Specialite : correspond à la table "specialites"
const Specialite = sequelize.define(
  'Specialite',
  {
    nom: { type: DataTypes.STRING(50), allowNull: false },
    // Clé étrangère vers la table categories
    categorie_id: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  },
  {
    tableName: 'specialites',
    timestamps: false,
  }
);

module.exports = Specialite;