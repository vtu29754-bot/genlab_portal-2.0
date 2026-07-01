// ============================================================
// FILE: server/src/mailer.js
// PURPOSE: Send emails via Nodemailer (Gmail SMTP)
//          Replaces PHPMailer from the original PHP project
// ============================================================
const nodemailer = require('nodemailer');
const config     = require('./config');

// Re-use a single transporter instance
const transporter = nodemailer.createTransport({
  host:   config.smtp.host,
  port:   config.smtp.port,
  secure: false,          // STARTTLS on port 587
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,
  },
});

// ---------------------------------------------------------------
// Helper: format date/time for emails
// ---------------------------------------------------------------
function formatDateTime(dateStr, timeStr) {
  try {
    const d = dateStr ? new Date(`${dateStr}T${timeStr || '00:00:00'}`) : new Date();
    return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  }
}

// ---------------------------------------------------------------
// FUNCTION 1: Send receipt email to the donor
// ---------------------------------------------------------------
async function sendDonorReceipt({ donorName, donorEmail, amount, transactionId, orderId, transactionDate, transactionTime }) {
  const displayDT  = formatDateTime(transactionDate, transactionTime);
  const amountFmt  = Number(amount).toFixed(2);
  const siteName   = config.site.name;

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:20px;">
    <div style="background:#4CAF50;padding:30px;text-align:center;border-radius:8px 8px 0 0;">
      <h1 style="color:#fff;margin:0;font-size:28px;">✅ Payment Successful!</h1>
      <p style="color:#e8f5e9;margin:8px 0 0;font-size:16px;">Thank you for your generosity</p>
    </div>
    <div style="background:#fff;padding:30px;border-radius:0 0 8px 8px;">
      <p style="font-size:16px;">Dear <strong>${donorName}</strong>,</p>
      <p style="color:#555;">Your donation has been received successfully via CCAvenue.</p>

      <div style="background:#f0f9f0;border-left:4px solid #4CAF50;padding:20px;margin:20px 0;border-radius:4px;">
        <table style="width:100%;font-size:15px;">
          <tr><td style="color:#777;padding:6px 0;">Amount Donated</td>
              <td style="font-weight:bold;color:#2e7d32;font-size:22px;text-align:right;">₹${amountFmt}</td></tr>
          <tr><td style="color:#777;padding:6px 0;">Transaction ID</td>
              <td style="font-family:monospace;text-align:right;color:#333;">${transactionId || 'N/A'}</td></tr>
          <tr><td style="color:#777;padding:6px 0;">Order ID</td>
              <td style="font-family:monospace;text-align:right;color:#333;">${orderId}</td></tr>
          <tr><td style="color:#777;padding:6px 0;">Date &amp; Time</td>
              <td style="text-align:right;color:#333;">${displayDT}</td></tr>
          <tr><td style="color:#777;padding:6px 0;">Payment Gateway</td>
              <td style="text-align:right;color:#333;">CCAvenue</td></tr>
          <tr><td style="color:#777;padding:6px 0;">Status</td>
              <td style="text-align:right;">
                <span style="background:#4CAF50;color:#fff;padding:3px 12px;border-radius:20px;font-size:13px;">Success ✓</span>
              </td></tr>
        </table>
      </div>

      <p style="color:#555;">This email is your official payment receipt. Please save it for your records.</p>
      <p style="color:#777;font-size:13px;margin-top:30px;border-top:1px solid #eee;padding-top:15px;">
        Automated email from <strong>${siteName}</strong>. Please do not reply.
      </p>
    </div>
  </div>`;

  await transporter.sendMail({
    from:    `"${config.smtp.fromName}" <${config.smtp.user}>`,
    to:      `"${donorName}" <${donorEmail}>`,
    subject: `✅ Payment Receipt - ${siteName}`,
    html,
    text: `Dear ${donorName}, thank you for donating ₹${amountFmt}. Transaction ID: ${transactionId}`,
  });
}

// ---------------------------------------------------------------
// FUNCTION 2: Send new-donation alert to admin
// ---------------------------------------------------------------
async function sendAdminAlert({ donorName, donorEmail, donorPhone, amount, transactionId, orderId, message, transactionDate, transactionTime }) {
  const displayDT = formatDateTime(transactionDate, transactionTime);
  const amountFmt = Number(amount).toFixed(2);
  const siteName  = config.site.name;
  const phone     = donorPhone || 'Not provided';
  const msg       = message   || 'No message';

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:20px;">
    <div style="background:#1565C0;padding:30px;text-align:center;border-radius:8px 8px 0 0;">
      <h1 style="color:#fff;margin:0;font-size:26px;">💰 New Donation Received</h1>
      <p style="color:#bbdefb;margin:8px 0 0;font-size:16px;">${siteName} — Admin Notification</p>
    </div>
    <div style="background:#fff;padding:30px;border-radius:0 0 8px 8px;">
      <div style="background:#e3f2fd;border-left:4px solid #1565C0;padding:20px;margin:0 0 20px;border-radius:4px;text-align:center;">
        <p style="margin:0;color:#777;font-size:14px;">Amount Credited</p>
        <p style="margin:4px 0 0;font-size:36px;font-weight:bold;color:#1565C0;">₹${amountFmt}</p>
      </div>

      <h3 style="color:#333;border-bottom:1px solid #eee;padding-bottom:8px;">Donor Details</h3>
      <table style="width:100%;font-size:15px;">
        <tr><td style="color:#777;padding:7px 0;">Name</td>    <td><strong>${donorName}</strong></td></tr>
        <tr><td style="color:#777;padding:7px 0;">Email</td>   <td><a href="mailto:${donorEmail}" style="color:#1565C0;">${donorEmail}</a></td></tr>
        <tr><td style="color:#777;padding:7px 0;">Phone</td>   <td>${phone}</td></tr>
        <tr><td style="color:#777;padding:7px 0;">Message</td> <td style="font-style:italic;color:#555;">${msg}</td></tr>
      </table>

      <h3 style="color:#333;border-bottom:1px solid #eee;padding-bottom:8px;margin-top:20px;">Transaction Details</h3>
      <table style="width:100%;font-size:14px;">
        <tr><td style="color:#777;padding:7px 0;">Transaction ID</td>  <td style="font-family:monospace;">${transactionId || 'N/A'}</td></tr>
        <tr><td style="color:#777;padding:7px 0;">Order ID</td>        <td style="font-family:monospace;">${orderId}</td></tr>
        <tr><td style="color:#777;padding:7px 0;">Date &amp; Time</td> <td>${displayDT}</td></tr>
        <tr><td style="color:#777;padding:7px 0;">Gateway</td>         <td>CCAvenue</td></tr>
        <tr><td style="color:#777;padding:7px 0;">Status</td>
            <td><span style="background:#4CAF50;color:#fff;padding:3px 12px;border-radius:20px;font-size:13px;">Credited ✓</span></td></tr>
      </table>

      <p style="color:#777;font-size:13px;margin-top:30px;border-top:1px solid #eee;padding-top:15px;">
        Auto-alert from <strong>${siteName}</strong>.
      </p>
    </div>
  </div>`;

  await transporter.sendMail({
    from:    `"${config.smtp.fromName}" <${config.smtp.user}>`,
    to:      `"${config.admin.name}" <${config.admin.email}>`,
    subject: `💰 New Donation ₹${amountFmt} from ${donorName}`,
    html,
    text: `New donation: ₹${amountFmt} from ${donorName} (${donorEmail}). Transaction ID: ${transactionId}`,
  });
}

module.exports = { sendDonorReceipt, sendAdminAlert };
