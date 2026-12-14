const express = require('express');
const { listerCategories } = require('../controllers/categorieController');

const router = express.Router();

// GET /api/categories
router.get('/', listerCategories);

module.exports = router;