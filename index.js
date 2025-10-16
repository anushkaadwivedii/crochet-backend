const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const seedRoute = require('./routes/SeedRoutes');
const productRoutes = require('./routes/ProductRoutes');
const orderRoutes = require('./routes/OrderRoutes');
const adminLoginRoute = require('./routes/AdminLogin');

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.use('/api/seed', seedRoute);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
// app.use('/api/admin-login', require('./routes/AdminLogin'));
// app.use('/api/admin-login', require('./routes/AdminLogin'));
app.use('/api/admin', require('./routes/AdminLogin'));

app.get('/', (req, res) => {
  res.send(' API is working!');
});

console.log('🌐 Attempting to connect to MongoDB...');
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(' Connected to MongoDB');
    
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
