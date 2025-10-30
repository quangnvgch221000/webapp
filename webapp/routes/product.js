const express = require('express');
const router = express.Router();
const Product = require('../models/ProductModel');
const Category = require('../models/CategoryModel');

// List products (with optional search, filter, sort)
router.get('/', async (req, res) => {
  try {
    const { keyword = '', category = 'all', sort = 'asc' } = req.query;
    const query = {};
    if (keyword) query.name = new RegExp(keyword, 'i');
    if (category !== 'all') query.category = category;

    const sortObj = { name: sort === 'desc' ? -1 : 1 };

    const [products, categories] = await Promise.all([
      Product.find(query).populate('category').sort(sortObj),
      Category.find()
    ]);

    res.render('product/index', { title: 'Products', products, categories, query: req.query });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Add form
router.get('/add', async (req, res) => {
  const categories = await Category.find();
  res.render('product/add', { title: 'Add Product', categories });
});

// Handle add
router.post('/add', async (req, res) => {
  try {
    const { name, price = 0, category, description } = req.body;
    await Product.create({ name, price, category, description });
    res.redirect('/product');
  } catch (err) {
    const categories = await Category.find();
    res.render('product/add', { error: err.message, form: req.body, categories });
  }
});

// Edit form
router.get('/edit/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find();
    if (!product) return res.redirect('/product');
    res.render('product/edit', { title: 'Edit Product', product, categories });
  } catch (err) {
    res.redirect('/product');
  }
});

// Handle edit
router.post('/edit/:id', async (req, res) => {
  try {
    const { name, price = 0, category, description } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, category, description });
    res.redirect('/product');
  } catch (err) {
    res.redirect('/product');
  }
});

// Delete
router.get('/delete/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/product');
  } catch (err) {
    res.redirect('/product');
  }
});

module.exports = router;
