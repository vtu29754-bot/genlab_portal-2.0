// ============================================================
// FILE: server/src/routes/donate.js
// PURPOSE: Two endpoints:
//   GET  /api/donate/stats          — public totals for hero section
//   GET  /api/donate/recent         — last 5 successful donations
//   POST /api/donate/initiate       — create CCAvenue encrypted payload
// ============================================================
const express    = require('express');
const qs         = require('qs');
const { encrypt } = require('../ccavenue');
const config     = require('../config');
const db         = require('../db');

const router = express.Router();

// ---------------------------------------------------------------
// GET /api/donate/stats
// Returns total amount raised and donation count (public)
// ---------------------------------------------------------------
router.get('/stats', async (_req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT
         COALESCE(SUM(amount), 0) AS totalAmount,
         COUNT(*)                 AS totalCount
       FROM donations
       WHERE payment_status = 'success'`
    );
    res.json(rows[0]);
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ---------------------------------------------------------------
// GET /api/donate/recent
// Returns last 5 successful donations for the homepage feed
// ---------------------------------------------------------------
router.get('/recent', async (_req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT donor_name, amount, created_at
       FROM donations
       WHERE payment_status = 'success'
       ORDER BY id DESC
       LIMIT 5`
    );
    res.json(rows);
  } catch (err) {
    console.error('Recent donations error:', err);
    res.status(500).json({ error: 'Failed to fetch recent donations' });
  }
});

// ---------------------------------------------------------------
// POST /api/donate/initiate
// Body: { donorName, donorEmail, donorPhone, amount, message }
//
// 1. Validate input
// 2. Generate unique order ID
// 3. Store donor details in session (retrieved on CCAvenue callback)
// 4. Build CCAvenue parameter string, encrypt it
// 5. Return { encRequest, accessCode, ccavenueUrl } to React
//    React will auto-submit a form to ccavenueUrl
// ---------------------------------------------------------------
router.post('/initiate', async (req, res) => {
  const { donorName, donorEmail, donorPhone, amount, message } = req.body;

  // Basic validation
  if (!donorName || !donorEmail || !amount || Number(amount) < 1) {
    return res.status(400).json({ error: 'Name, email and a valid amount are required.' });
  }

  // Unique order ID: DON-<timestamp>-<4-digit random>
  const orderId = `DON-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // Save donor info in session so we can retrieve it on CCAvenue callback
  req.session.donorName  = donorName;
  req.session.donorEmail = donorEmail;
  req.session.donorPhone = donorPhone || '';
  req.session.amount     = amount;
  req.session.message    = message || '';
  req.session.orderId    = orderId;

  // Build CCAvenue parameter string
  const params = {
    merchant_id:     config.ccavenue.merchantId,
    order_id:        orderId,
    amount:          Number(amount).toFixed(2),
    currency:        config.site.currency,
    redirect_url:    config.ccavenue.redirectUrl,
    cancel_url:      config.ccavenue.cancelUrl,
    language:        'EN',
    // Pre-fill billing details on the CCAvenue payment page
    billing_name:    donorName,
    billing_email:   donorEmail,
    billing_tel:     donorPhone || '',
    billing_address: 'India',
    billing_city:    'India',
    billing_state:   'IN',
    billing_zip:     '000000',
    billing_country: 'India',
  };

  // Encode as query string (key=value&key=value — no URL encoding of values)
  const paramString = Object.entries(params)
    .map(([k, v]) => `${k}=${v}`)
    .join('&');

  // Encrypt using Working Key
  const encRequest = encrypt(paramString, config.ccavenue.workingKey);

  res.json({
    encRequest,
    accessCode:   config.ccavenue.accessCode,
    ccavenueUrl:  config.ccavenue.url,
  });
});

module.exports = router;
