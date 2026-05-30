const express = require('express');
const Policy = require('../models/policy');
const { toMinorUnits } = require('../lib/money');

const router = express.Router();

// List policies
router.get('/', async (req, res, next) => {
  try {
    const policies = await Policy.find().sort({ createdAt: -1 }).lean();
    res.json(policies);
  } catch (err) {
    next(err);
  }
});

// Fetch a single policy
router.get('/:id', async (req, res, next) => {
  try {
    const policy = await Policy.findById(req.params.id).lean();
    if (!policy) return res.status(404).json({ error: 'policy_not_found' });
    res.json(policy);
  } catch (err) {
    next(err);
  }
});

// Create a policy. coverageAmount comes in as dollars and is stored in minor units.
router.post('/', async (req, res, next) => {
  try {
    const { policyNumber, holderName, dob, coverageAmount, risk_class, productType } =
      req.body || {};
    const policy = await Policy.create({
      policyNumber,
      holderName,
      dob,
      coverageAmount: toMinorUnits(coverageAmount),
      risk_class,
      productType,
    });
    res.status(201).json(policy);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
