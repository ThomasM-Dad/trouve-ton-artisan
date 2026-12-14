const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modèle Categorie : correspond à la table "categories"
// La colonne "id" est ajoutée automatiquement par Sequelize
const Categorie = sequelize.define(
  'Categorie',
  {
    nom: { type: DataTypes.STRING(50), allowNull: false },
  },
  {
    tableName: 'categories',
    // Ma table n'a pas de colonnes createdAt / updatedAt, je désactive donc les timestamps
    timestamps: false,
  }
);

module.exports = Categorie;