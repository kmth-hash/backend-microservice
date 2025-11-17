const express = require('express');
const routes = require('./routes');
const { connect } = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use('/', routes);

const PORT = process.env.PORT || 3000;

connect().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to connect to DB', err);
  process.exit(1);
});
