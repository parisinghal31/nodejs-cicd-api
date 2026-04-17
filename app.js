const express = require('express');
const app = express();

app.use(express.json());

// GET /health - Returns server status
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.send('Welcome to the Node.js CI/CD API');
});

module.exports = app;