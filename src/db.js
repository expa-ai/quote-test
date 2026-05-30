const mongoose = require('mongoose');

async function connect() {
  const url = process.env.MONGO_URL || 'mongodb://localhost:27017/quotes_exercise';
  await mongoose.connect(url);
  console.log(`[db] connected to ${url}`);
  return mongoose.connection;
}

module.exports = { connect };
