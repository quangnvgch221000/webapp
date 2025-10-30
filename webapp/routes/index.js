const express = require('express');
const router = express.Router();
const Category = require('../models/CategoryModel');
const Product = require('../models/ProductModel');

router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().limit(5);
    const products = await Product.find().populate('category').limit(8);
    res.render('index', { title: 'Home', categories, products });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
