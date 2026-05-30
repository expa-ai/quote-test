// Local mock of the third-party "Acme Quote API".
// Treat this as an external service. Its contract lives in openapi/quote-api.yaml.

const express = require('express');

const app = express();
app.use(express.json());

const API_KEY = process.env.QUOTE_API_KEY || 'test-key-123';
const PORT = process.env.MOCK_PORT || 4000;

// Premium = sumInsured (minor units) * rate, rounded to nearest minor unit.
const RISK_RATES = { standard: 0.0025, preferred: 0.002, substandard: 0.004 };
const PRODUCTS = ['life', 'auto', 'home'];
const RISK_CATEGORIES = ['standard', 'preferred', 'substandard'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

app.post('/v1/quotes', (req, res) => {
  const key = req.header('X-Api-Key');
  if (!key || key !== API_KEY) {
    return res
      .status(401)
      .json({ error: 'unauthorized', message: 'Missing or invalid X-Api-Key header.' });
  }

  const { product, sumInsured, dateOfBirth, riskCategory } = req.body || {};
  const messages = [];
  if (!PRODUCTS.includes(product)) {
    messages.push(`product must be one of: ${PRODUCTS.join(', ')}`);
  }
  if (!Number.isInteger(sumInsured) || sumInsured < 0) {
    messages.push('sumInsured must be a non-negative integer in minor units (cents).');
  }
  if (!DATE_RE.test(dateOfBirth || '')) {
    messages.push('dateOfBirth must be a string in YYYY-MM-DD format.');
  }
  if (!RISK_CATEGORIES.includes(riskCategory)) {
    messages.push(`riskCategory must be one of: ${RISK_CATEGORIES.join(', ')}`);
  }
  if (messages.length) {
    return res.status(422).json({ error: 'validation_error', messages });
  }

  const premium = Math.round(sumInsured * RISK_RATES[riskCategory]); // minor units (cents)
  const quoteId = 'q_' + Math.random().toString(36).slice(2, 10);
  const validUntil = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  return res.status(200).json({ quoteId, premium, currency: 'USD', validUntil });
});

app.use((req, res) => res.status(404).json({ error: 'not_found' }));

app.listen(PORT, () => console.log(`[mock] Acme Quote API listening on http://localhost:${PORT}`));
