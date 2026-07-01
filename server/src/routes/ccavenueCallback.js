// ============================================================
// FILE: server/src/routes/ccavenueCallback.js
// PURPOSE: CCAvenue POSTs an encrypted response here after payment
//   1. Decrypt the "encResp" field
//   2. Parse the response and determine payment status
//   3. Save donation to MySQL
//   4. Send emails (success only)
//   5. Redirect browser to React success or failure page
// ============================================================
const express   = require('express');
const { decrypt } = require('../ccavenue');
const config    = require('../config');
const db        = require('../db');
const { sendDonorReceipt, sendAdminAlert } = require('../mailer');

const router = express.Router();

// ---------------------------------------------------------------
// POST /api/ccavenue/response
// Called directly by CCAvenue servers — not by the React client
// ---------------------------------------------------------------
router.post('/response', async (req, res) => {
  try {
    // STEP 1: Decrypt the encrypted response from CCAvenue
    if (!req.body.encResp) {
      return res.redirect(`${config.frontend.failureUrl}?reason=no_response`);
    }

    const decrypted = decrypt(req.body.encResp, config.ccavenue.workingKey);

    // STEP 2: Parse the decrypted key=value string
    const data = {};
    decrypted.split('&').forEach(pair => {
      const [key, ...rest] = pair.split('=');
      if (key) data[key.trim()] = decodeURIComponent(rest.join('=').trim());
    });

    // STEP 3: Extract important fields from CCAvenue response
    const ccOrderStatus  = (data.order_status    || '').toLowerCase();
    const trackingId     = data.tracking_id      || '';
    const transDateRaw   = data.trans_date       || '';  // "DD/MM/YYYY HH:MM:SS"

    // STEP 4: Parse CCAvenue date/time → MySQL DATE / TIME
    let transactionDate = null;
    let transactionTime = null;

    if (transDateRaw) {
      // CCAvenue format: "DD/MM/YYYY HH:MM:SS"
      const match = transDateRaw.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, dd, mm, yyyy, hh, min, ss] = match;
        transactionDate = `${yyyy}-${mm}-${dd}`;
        transactionTime = `${hh}:${min}:${ss}`;
      }
    }
    if (!transactionDate) transactionDate = new Date().toISOString().slice(0, 10);
    if (!transactionTime) transactionTime = new Date().toTimeString().slice(0, 8);

    // STEP 5: Retrieve donor details from session (stored in donate.js)
    const donorName  = req.session.donorName  || data.billing_name  || 'Anonymous';
    const donorEmail = req.session.donorEmail || data.billing_email || '';
    const donorPhone = req.session.donorPhone || data.billing_tel   || '';
    const amount     = req.session.amount     || data.amount        || 0;
    const message    = req.session.message    || '';
    const orderId    = req.session.orderId    || data.order_id      || '';

    // STEP 6: Map CCAvenue status → our DB enum
    // CCAvenue: "Success" | "Failure" | "Aborted" | "Invalid"
    const dbStatus = ccOrderStatus === 'success' ? 'success' : 'failed';

    // STEP 7: Save donation to DB (for both success and failure)
    await db.query(
      `INSERT INTO donations
         (donor_name, donor_email, donor_phone, amount, currency,
          transaction_id, order_id, payment_status, payment_gateway,
          transaction_date, transaction_time, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'CCAvenue', ?, ?, ?)`,
      [
        donorName, donorEmail, donorPhone,
        Number(amount), config.site.currency,
        trackingId, orderId,
        dbStatus,
        transactionDate, transactionTime,
        message,
      ]
    );

    // STEP 8: Clear session data
    req.session.destroy(() => {});

    // STEP 9: Handle success vs failure
    if (dbStatus === 'success') {
      // Send emails asynchronously — don't let email failures block the redirect
      sendDonorReceipt({ donorName, donorEmail, amount, transactionId: trackingId, orderId, transactionDate, transactionTime })
        .catch(err => console.error('Donor email failed:', err));

      sendAdminAlert({ donorName, donorEmail, donorPhone, amount, transactionId: trackingId, orderId, message, transactionDate, transactionTime })
        .catch(err => console.error('Admin email failed:', err));

      const params = new URLSearchParams({
        transactionId: trackingId,
        amount,
        name: donorName,
      });
      return res.redirect(`${config.frontend.successUrl}?${params.toString()}`);
    } else {
      return res.redirect(`${config.frontend.failureUrl}?reason=payment_failed`);
    }

  } catch (err) {
    console.error('CCAvenue callback error:', err);
    return res.redirect(`${config.frontend.failureUrl}?reason=server_error`);
  }
});

module.exports = router;
