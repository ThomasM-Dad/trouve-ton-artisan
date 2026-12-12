-- =====================================================
-- Script de création de la base "Trouve ton artisan !"
-- =====================================================

-- Je supprime la base si elle existe déjà, pour pouvoir relancer le script sans erreur
DROP DATABASE IF EXISTS trouve_ton_artisan;

-- Je crée la base avec utf8mb4 pour bien gérer les accents
CREATE DATABASE trouve_ton_artisan
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- J'utilise cette base pour toutes les commandes suivantes
USE trouve_ton_artisan;

-- -----------------------------------------------------
-- Table categories : Bâtiment, Services, Fabrication, Alimentation
-- -----------------------------------------------------
CREATE TABLE categories (
  id  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom VARCHAR(50)  NOT NULL,
  PRIMARY KEY (id),
  -- Deux catégories ne peuvent pas avoir le même nom
  UNIQUE KEY uq_categories_nom (nom)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Table specialites : chaque spécialité appartient à UNE seule catégorie
-- -----------------------------------------------------
CREATE TABLE specialites (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom          VARCHAR(50)  NOT NULL,
  categorie_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_specialites_nom (nom),
  -- Clé étrangère : on ne peut pas utiliser une catégorie qui n'existe pas
  CONSTRAINT fk_specialites_categorie
    FOREIGN KEY (categorie_id) REFERENCES categories (id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Table artisans : chaque artisan a UNE seule spécialité
-- -----------------------------------------------------
CREATE TABLE artisans (
  id            INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  nom           VARCHAR(100)  NOT NULL,
  -- Note sur 5 avec une décimale (ex : 4.5)
  note          DECIMAL(2,1)  NOT NULL,
  ville         VARCHAR(100)  NOT NULL,
  a_propos      TEXT          NOT NULL,
  email         VARCHAR(255)  NOT NULL,
  -- Le site web est facultatif : certains artisans n'en ont pas
  site_web      VARCHAR(255)  NULL,
  -- L'image est facultative : on affichera une image par défaut si elle est vide
  image         VARCHAR(255)  NULL,
  -- 1 = artisan du mois (affiché sur la page d'accueil), 0 = non
  top           BOOLEAN       NOT NULL DEFAULT FALSE,
  specialite_id INT UNSIGNED  NOT NULL,
  PRIMARY KEY (id),
  -- La note doit être comprise entre 0 et 5
  CONSTRAINT ck_artisans_note CHECK (note BETWEEN 0 AND 5),
  CONSTRAINT fk_artisans_specialite
    FOREIGN KEY (specialite_id) REFERENCES specialites (id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB;