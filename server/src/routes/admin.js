// ============================================================
// FILE: server/src/routes/admin.js
// PURPOSE: Admin-only endpoints (session-protected)
//   POST /api/admin/login     — validate password, set session
//   GET  /api/admin/logout    — destroy session
//   GET  /api/admin/stats     — summary stats
//   GET  /api/admin/donations — all donations, newest first
// ============================================================
const express = require('express');
const config  = require('../config');
const db      = require('../db');

const router = express.Router();

// ---------------------------------------------------------------
// Middleware: verify admin is logged in
// ---------------------------------------------------------------
function requireAdmin(req, res, next) {
  if (req.session && req.session.adminLoggedIn) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

// ---------------------------------------------------------------
// POST /api/admin/login
// Body: { password }
// ---------------------------------------------------------------
router.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === config.admin.password) {
    req.session.adminLoggedIn = true;
    return res.json({ success: true });
  }
  res.status(401).json({ error: 'Wrong password' });
});

// ---------------------------------------------------------------
// GET /api/admin/logout
// ---------------------------------------------------------------
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

// ---------------------------------------------------------------
// GET /api/admin/check
// Used by the React admin page to check if already logged in
// ---------------------------------------------------------------
router.get('/check', (req, res) => {
  res.json({ loggedIn: !!(req.session && req.session.adminLoggedIn) });
});

// ---------------------------------------------------------------
// GET /api/admin/stats
// Summary statistics for dashboard cards
// ---------------------------------------------------------------
router.get('/stats', requireAdmin, async (_req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        COUNT(*)                                                   AS totalCount,
        COALESCE(SUM(CASE WHEN payment_status='success' THEN amount ELSE 0 END), 0) AS totalAmount,
        SUM(CASE WHEN payment_status='success' THEN 1 ELSE 0 END) AS successCount,
        SUM(CASE WHEN payment_status='failed'  THEN 1 ELSE 0 END) AS failedCount
      FROM donations
    `);
    res.json(rows[0]);
  } catch (err) {
    console.error('Admin stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ---------------------------------------------------------------
// GET /api/admin/donations
// All donations, newest first — used by admin dashboard table
// ---------------------------------------------------------------
router.get('/donations', requireAdmin, async (_req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        id, donor_name, donor_email, donor_phone,
        amount, transaction_id, order_id,
        payment_status, payment_gateway,
        transaction_date, transaction_time,
        created_at
      FROM donations
      ORDER BY id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Admin donations error:', err);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

module.exports = router;
