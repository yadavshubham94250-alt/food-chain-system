const express = require('express');
const { getDB } = require('../db/database');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/stocks/watchlist
router.get('/watchlist', protect, (req, res) => {
  try {
    const db = getDB();
    const items = db.prepare('SELECT * FROM watchlist WHERE user_id = ? ORDER BY added_at DESC').all(req.user.id);
    return res.json({ success: true, watchlist: items });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch watchlist.' });
  }
});

// POST /api/stocks/watchlist
router.post('/watchlist', protect, (req, res) => {
  try {
    const { symbol } = req.body;
    if (!symbol) return res.status(400).json({ success: false, message: 'Symbol required.' });
    const db = getDB();
    db.prepare('INSERT OR IGNORE INTO watchlist (user_id, symbol) VALUES (?, ?)').run(req.user.id, symbol.toUpperCase());
    return res.json({ success: true, message: `${symbol.toUpperCase()} added to watchlist.` });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to add to watchlist.' });
  }
});

// DELETE /api/stocks/watchlist/:symbol
router.delete('/watchlist/:symbol', protect, (req, res) => {
  try {
    const db = getDB();
    db.prepare('DELETE FROM watchlist WHERE user_id = ? AND symbol = ?').run(req.user.id, req.params.symbol.toUpperCase());
    return res.json({ success: true, message: 'Removed from watchlist.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to remove from watchlist.' });
  }
});

// POST /api/stocks/save-prediction
router.post('/save-prediction', protect, (req, res) => {
  try {
    const { symbol, prediction, confidence } = req.body;
    const db = getDB();
    db.prepare('INSERT INTO predictions (user_id, symbol, prediction, confidence) VALUES (?, ?, ?, ?)').run(
      req.user.id, symbol, prediction, confidence
    );
    return res.json({ success: true, message: 'Prediction saved.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to save prediction.' });
  }
});

module.exports = router;
