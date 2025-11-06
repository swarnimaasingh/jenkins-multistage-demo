const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let inventory = [
  { id: 1, name: 'Item 1', quantity: 10 },
  { id: 2, name: 'Item 2', quantity: 5 }
];

app.get('/inventory', (req, res) => {
  res.json(inventory);
});

app.listen(port, () => {
  console.log(`Inventory API listening at http://localhost:${port}`);
});

module.exports = app;
