const express = require('express');
const router = express.Router();

const Product = require('../models/Products'); 
const products = require('../data');           

router.get('/', async (req, res) => {
  console.log('Seed route was triggered');

  try {
    await Product.deleteMany();

    const inserted = await Product.insertMany(products);

    res.status(201).json({
      message: 'Database seeded successfully',
      insertedCount: inserted.length,
    });
  } catch (err) {
    console.error('Error during seeding:', err);
    res.status(500).json({
      error: 'Seeding failed',
      details: err.message,
    });
  }
});

module.exports = router;
