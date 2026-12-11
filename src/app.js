require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { getWeather } = require('./controllers/weatherController');
const rateLimiter = require('./middleware/ratelimiter');

const app = express();

// 1. Percayai reverse proxy pertama di cloud (Vercel)
app.set('trust proxy', 1);

// 2. Pasang HTTP Security Headers
app.use(helmet());

// 3. Konfigurasi CORS (izinkan akses publik khusus method GET)
app.use(cors({
  origin: '*',
  methods: ['GET']
}));

app.use(express.json());

// 4. Pasang Rate Limiter secara global sebelum route
app.use(rateLimiter);

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Weather API is running'
  });
});

app.get('/weather/:city', getWeather);

module.exports = app;