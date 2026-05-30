const mongoose = require('mongoose');

// Monetary fields (e.g. coverageAmount) are stored in minor units (cents).
// See src/lib/money.js for the conversion helpers used at the API boundary.
const policySchema = new mongoose.Schema(
  {
    policyNumber: { type: String, required: true, unique: true },
    holderName: { type: String, required: true },
    dob: { type: Date, required: true },
    coverageAmount: { type: Number, required: true }, // minor units (cents)
    risk_class: {
      type: String,
      enum: ['standard', 'preferred', 'high'],
      default: 'standard',
    },
    productType: {
      type: String,
      enum: ['term_life', 'auto', 'home'],
      required: true,
    },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Policy', policySchema);
