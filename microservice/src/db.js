const mongoose = require('mongoose');

async function connect() {
  // Default to localhost so MongoDB Compass / local MongoDB can connect easily.
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/mydb';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB');
}

module.exports = { connect, mongoose };
