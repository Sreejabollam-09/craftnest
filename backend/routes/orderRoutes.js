
const express = require('express');
const router = express.Router();
const Order = require('../models/order');
const Cart = require('../models/Cart');
const verifyToken = require('../middleware/verifyToken');

router.get('/my', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate('items.product', 'title price image')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/seller', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate({ path: 'items.product', populate: { path: 'seller', select: 'name' } })
      .populate('buyer', 'name email')
      .sort({ createdAt: -1 });

    const filtered = orders.map(order => ({
      ...order.toObject(),
      items: order.items.filter(i =>
        i.product?.seller?._id?.toString() === req.user.id
      )
    })).filter(order => order.items.length > 0);

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/place', verifyToken, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: 'Cart is empty' });

    const totalAmount = cart.items.reduce((sum, item) =>
      sum + (item.product.price * item.quantity), 0);

    const order = new Order({
      buyer: req.user.id,
      items: cart.items.map(i => ({ product: i.product._id, quantity: i.quantity })),
      totalAmount,
      paymentMethod: 'COD'
    });

    await order.save();
    await Cart.findOneAndDelete({ user: req.user.id });

    const populated = await Order.findById(order._id)
      .populate('items.product', 'title price image');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/buy-now', verifyToken, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const Product = require('../models/product');
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const order = new Order({
      buyer: req.user.id,
      items: [{ product: productId, quantity }],
      totalAmount: product.price * quantity,
      paymentMethod: 'COD'
    });

    await order.save();
    const populated = await Order.findById(order._id)
      .populate('items.product', 'title price image');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id/status', verifyToken, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;