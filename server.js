const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'app.html'));
});

app.listen(PORT, () => {
  console.log(`Snappy Slices running on port ${PORT}`)
});