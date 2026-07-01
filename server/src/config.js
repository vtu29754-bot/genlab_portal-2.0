// ============================================================
// FILE: server/src/config.js
// PURPOSE: Central config — reads from .env
//          Copy .env.example → .env and fill in your values
// ============================================================
module.exports = {
  // MySQL
  db: {
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'donation_db',
  },

  // CCAvenue Sandbox credentials
  ccavenue: {
    merchantId:  process.env.CCAVENUE_MERCHANT_ID || 'YOUR_MERCHANT_ID',
    accessCode:  process.env.CCAVENUE_ACCESS_CODE || 'YOUR_ACCESS_CODE',
    workingKey:  process.env.CCAVENUE_WORKING_KEY || 'YOUR_WORKING_KEY',

    // Sandbox payment page (switch to live URL for production)
    url:         process.env.CCAVENUE_URL
                  || 'https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction',

    // Server-side endpoint CCAvenue POSTs the result to
    redirectUrl: process.env.CCAVENUE_REDIRECT_URL
                  || 'http://localhost:5000/api/ccavenue/response',
    cancelUrl:   process.env.CCAVENUE_CANCEL_URL
                  || 'http://localhost:5000/api/ccavenue/response',
  },

  // Where to send the user after processing (React frontend routes)
  frontend: {
    successUrl: process.env.FRONTEND_SUCCESS_URL || 'http://localhost:5173/success',
    failureUrl: process.env.FRONTEND_FAILURE_URL || 'http://localhost:5173/failure',
  },

  // Nodemailer SMTP
  smtp: {
    host:     process.env.SMTP_HOST      || 'smtp.gmail.com',
    port:     Number(process.env.SMTP_PORT) || 587,
    user:     process.env.SMTP_USER      || '',
    pass:     process.env.SMTP_PASS      || '',
    fromName: process.env.SMTP_FROM_NAME || 'Donation Portal',
  },

  // Admin
  admin: {
    email:    process.env.ADMIN_EMAIL    || 'admin@example.com',
    name:     process.env.ADMIN_NAME     || 'Site Admin',
    password: process.env.ADMIN_PASSWORD || 'admin123',
  },

  // Site info
  site: {
    name:     process.env.SITE_NAME || 'HelpHand Donation Portal',
    currency: process.env.CURRENCY  || 'INR',
  },
};
