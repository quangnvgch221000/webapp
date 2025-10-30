const express = require('express');
const router = express.Router();
const Category = require('../models/CategoryModel');

// List categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.render('category/index', { title: 'Categories', categories });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Show add form
router.get('/add', (req, res) => {
  res.render('category/add', { title: 'Add Category' });
});

// Handle add
router.post('/add', async (req, res) => {
  try {
    const { name, description } = req.body;
    await Category.create({ name, description });
    res.redirect('/category');
  } catch (err) {
    res.render('category/add', { error: err.message, form: req.body });
  }
});

// Show edit form
router.get('/edit/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.redirect('/category');
    res.render('category/edit', { title: 'Edit Category', category });
  } catch (err) {
    res.redirect('/category');
  }
});

// Handle edit
router.post('/edit/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    await Category.findByIdAndUpdate(req.params.id, { name, description });
    res.redirect('/category');
  } catch (err) {
    res.redirect('/category');
  }
});

// Delete
router.get('/delete/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.redirect('/category');
  } catch (err) {
    res.redirect('/category');
  }
});

module.exports = router;
