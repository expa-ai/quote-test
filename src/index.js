require('dotenv').config();
const express = require('express');
const { connect } = require('./db');
const policiesRouter = require('./routes/policies');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/policies', policiesRouter);

// Fallback error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'internal_error', message: err.message });
});

const PORT = process.env.PORT || 3000;

connect()
  .then(() => {
    app.listen(PORT, () => console.log(`[api] listening on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('[api] failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
