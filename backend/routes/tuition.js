const express = require('express');
const router = express.Router();
const TuitionPayment = require('../models/TuitionPayment');
const Student = require('../models/Student');

// Create payment
router.post('/', async (req, res) => {
  try {
    const payment = new TuitionPayment(req.body);
    await payment.save();
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all payments
router.get('/', async (req, res) => {
  try {
    const payments = await TuitionPayment.find().populate('student');
    // Filter out payments with null student references (orphaned records)
    const validPayments = payments.filter(payment => payment.student !== null);
    res.json(validPayments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single payment
router.get('/:id', async (req, res) => {
  try {
    const payment = await TuitionPayment.findById(req.params.id).populate('student');
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update payment
router.put('/:id', async (req, res) => {
  try {
    const payment = await TuitionPayment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json(payment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete payment
router.delete('/:id', async (req, res) => {
  try {
    const payment = await TuitionPayment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json({ message: 'Payment deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cleanup orphaned payments (payments with invalid student references)
router.delete('/cleanup/orphaned', async (req, res) => {
  try {
    const allPayments = await TuitionPayment.find().populate('student');
    const orphanedPayments = allPayments.filter(payment => payment.student === null);
    
    const orphanedIds = orphanedPayments.map(payment => payment._id);
    await TuitionPayment.deleteMany({ _id: { $in: orphanedIds } });
    
    res.json({ 
      message: `Cleaned up ${orphanedIds.length} orphaned payment records`,
      deletedCount: orphanedIds.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
