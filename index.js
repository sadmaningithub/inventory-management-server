const express = require('express')
const cors = require('cors');
require('dotenv').config()
const app = express()
const port = process.env.PORT || 5000

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Inventory management server')
})

app.listen(port, () => {
  console.log(`Inventory management server listening on port ${port}`)
})
