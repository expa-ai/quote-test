require('dotenv').config();
const mongoose = require('mongoose');
const { connect } = require('./db');
const Policy = require('./models/policy');

// NOTE: coverageAmount values below are in minor units (cents).
// 5_000_000 cents = $50,000.00 of coverage.
const policies = [
  {
    policyNumber: 'POL-1001',
    holderName: 'Aung Min',
    dob: new Date('1988-04-12'),
    coverageAmount: 5_000_000, // $50,000.00
    risk_class: 'standard',
    productType: 'term_life',
    status: 'active',
  },
  {
    policyNumber: 'POL-1002',
    holderName: 'Su Su Hlaing',
    dob: new Date('1995-11-03'),
    coverageAmount: 12_000_000, // $120,000.00
    risk_class: 'preferred',
    productType: 'term_life',
    status: 'active',
  },
  {
    policyNumber: 'POL-1003',
    holderName: 'David Tran',
    dob: new Date('1979-07-21'),
    coverageAmount: 2_500_000, // $25,000.00
    risk_class: 'high',
    productType: 'auto',
    status: 'active',
  },
  {
    policyNumber: 'POL-1004',
    holderName: 'Mary Okafor',
    dob: new Date('1990-01-30'),
    coverageAmount: 30_000_000, // $300,000.00
    risk_class: 'standard',
    productType: 'home',
    status: 'active',
  },
  {
    policyNumber: 'POL-1005',
    holderName: 'Kyaw Zin',
    dob: new Date('1985-09-09'),
    coverageAmount: 7_500_000, // $75,000.00
    risk_class: 'standard',
    productType: 'term_life',
    status: 'archived',
  },
];

async function run() {
  await connect();
  await Policy.deleteMany({});
  await Policy.insertMany(policies);
  console.log(`[seed] inserted ${policies.length} policies`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
