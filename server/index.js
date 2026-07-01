// ============================================================
// FILE: server/index.js
// PURPOSE: Express server entry point — mounts all routes
// ============================================================
require('dotenv').config();
const express       = require('express');
const cors          = require('cors');
const session       = require('express-session');

const donateRouter        = require('./src/routes/donate');
const ccavenueRouter      = require('./src/routes/ccavenueCallback');
const adminRouter         = require('./src/routes/admin');

const app  = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(cors({
  origin:'*',
  credentials: true,
}));

// Parse JSON bodies for API routes
app.use(express.json());

// Parse URL-encoded bodies — needed for CCAvenue POST callback
app.use(express.urlencoded({ extended: true }));

// Session middleware (used for admin auth + donor data across CCAvenue redirect)
app.use(session({
  secret:            process.env.SESSION_SECRET || 'change_me_in_production',
  resave:            false,
  saveUninitialized: false,
  cookie: {
    secure:   false,   // set true when running over HTTPS in production
    httpOnly: true,
    maxAge:   30 * 60 * 1000,  // 30 minutes
  },
}));

// ---- Routes ----
app.use('/api/donate',   donateRouter);
app.use('/api/ccavenue', ccavenueRouter);
app.use('/api/admin',    adminRouter);

// ---- Health check ----
app.get('/api/healthz', (_req, res) => res.json({ status: 'ok' }));

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`Donation server running at http://localhost:${PORT}`);
});
