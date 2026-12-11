require('dotenv').config();
const express = require('express');
const { getWeather } = require('./controllers/weatherController');
const rateLimiter = require('./middleware/ratelimiter');

const app = express();

// Percayai reverse proxy pertama (wajib untuk akurasi rate limiter saat deploy di cloud)
app.set('trust proxy', 1);

app.use(express.json());

// Pasang Rate Limiter secara global sebelum route
app.use(rateLimiter);

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Weather API is running'
  });
});

app.get('/weather/:city', getWeather);

module.exports = app;