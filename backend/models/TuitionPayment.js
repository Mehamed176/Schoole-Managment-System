const mongoose = require('mongoose');

const tuitionPaymentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  amount: { type: Number, required: true },
  paidAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['paid', 'pending'], default: 'paid' }
});

module.exports = mongoose.model('TuitionPayment', tuitionPaymentSchema);
