const express = require('express');
const router = express.Router();
const Order = require('../models/Orders');

router.post('/', async (req, res) => {
  try {
    const { name, email, address, phone, notes, items } = req.body;

    if (!name || !email || !address || !phone || !items || items.length === 0) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newOrder = new Order({ name, email, address, phone, notes, items });
    const savedOrder = await newOrder.save();

    res.status(201).json({ message: 'Order saved successfully', orderId: savedOrder._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save order', details: err.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.status = order.status === 'pending' ? 'completed' : 'pending';
    await order.save();

    res.json({ message: 'Order status updated', status: order.status });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order', details: err.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('items.productId');
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders', details: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedOrder = await Order.findByIdAndDelete(id);

    if (!deletedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete order', details: err.message });
  }
});


module.exports = router;
