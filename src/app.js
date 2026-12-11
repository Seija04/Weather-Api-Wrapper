require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { getWeather } = require('./controllers/weatherController');
const rateLimiter = require('./middleware/ratelimiter');
const redisClient = require('./config/redis');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET']
}));
app.use(express.json());
app.use(rateLimiter);

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Weather API is running'
  });
});

// Deep Health Check Endpoint
app.get('/health', async (req, res) => {
  try {
    const redisPing = await redisClient.ping();
    const isRedisHealthy = redisPing === 'PONG';

    if (!isRedisHealthy) {
      return res.status(503).json({
        status: 'ERROR',
        timestamp: new Date().toISOString(),
        uptime: Math.floor(process.uptime()),
        dependencies: {
          redis: 'disconnected'
        }
      });
    }

    return res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      dependencies: {
        redis: 'connected'
      }
    });
  } catch (error) {
    return res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      dependencies: {
        redis: 'disconnected',
        error: error.message
      }
    });
  }
});

app.get('/weather/:city', getWeather);

module.exports = app;