require('dotenv').config();

const express = require('express');
const cors    = require('cors');
const { getDB } = require('./db/database');

const authRoutes  = require('./routes/auth');
const stockRoutes = require('./routes/stocks');

const app  = express();
const PORT = process.env.PORT || 5000;

// Initialize DB on startup
getDB();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth',   authRoutes);
app.use('/api/stocks', stockRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Stock Prediction API is live!',
    timestamp: new Date().toISOString(),
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Global Error:', err.stack);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║  🚀 Stock Prediction Backend Running      ║
  ║  Port  : ${PORT}                              ║
  ║  Health: http://localhost:${PORT}/api/health  ║
  ╚═══════════════════════════════════════════╝
  `);
});
