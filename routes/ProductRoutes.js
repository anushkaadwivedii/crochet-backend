const express = require('express');
const router = express.Router();
const Product = require('../models/Products');

router.get('/', async (req, res) => {
  try {
    const allProducts = await Product.find({});
    res.status(200).json(allProducts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products', details: err.message });
  }
});

module.exports = router;
