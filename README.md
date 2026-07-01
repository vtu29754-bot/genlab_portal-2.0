# Medical Trust Donation Portal
React 19 + Node.js + CCAvenue Sandbox

---

## Project Structure

```
donation_react_node/
├── client/                         ← React 19.2.7 frontend (Vite)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx                ← App entry point
│       ├── App.jsx                 ← React Router routes
│       ├── index.css               ← All styles
│       ├── pages/
│       │   ├── HomePage.jsx        ← Donation form + hero + recent donations
│       │   ├── SuccessPage.jsx     ← Shown after successful payment
│       │   ├── FailurePage.jsx     ← Shown after failed/cancelled payment
│       │   └── AdminPage.jsx       ← Admin login + dashboard
│       └── components/
│           ├── Header.jsx
│           ├── Hero.jsx            ← Live stats from DB
│           ├── DonationForm.jsx    ← Form + CCAvenue redirect logic
│           ├── RecentDonations.jsx ← Last 5 successful donations
│           ├── AdminLogin.jsx      ← Password-protected login
│           └── AdminDashboard.jsx  ← Full transactions table + stats
│
├── server/                         ← Node.js Express backend
│   ├── index.js                    ← Entry point — mounts all routes
│   ├── .env.example                ← Copy to .env and fill in values
│   ├── package.json
│   └── src/
│       ├── config.js               ← Reads from .env
│       ├── db.js                   ← MySQL2 connection pool
│       ├── ccavenue.js             ← AES-128-CBC encrypt/decrypt
│       ├── mailer.js               ← Nodemailer email functions
│       └── routes/
│           ├── donate.js           ← /api/donate/* (stats, recent, initiate)
│           ├── ccavenueCallback.js ← /api/ccavenue/response (CCAvenue POST)
│           └── admin.js            ← /api/admin/* (login, logout, data)
│
├── database/
│   └── setup.sql                   ← Run once in phpMyAdmin
└── README.md
```

---

## Prerequisites

- Node.js v18 or later
- MySQL (XAMPP or any MySQL server)
- A CCAvenue Sandbox merchant account (https://test.ccavenue.com)
- A Gmail account with App Password enabled (for emails)

---

## Step 1 — Create the Database

1. Open **phpMyAdmin** → http://localhost/phpmyadmin
2. Click the **SQL** tab
3. Open `database/setup.sql`, copy everything, paste it, click **Go**

You should see: `✅ donations table ready!`

---

## Step 2 — Configure the Server

```bash
cd server
cp .env.example .env
```

Open `.env` and fill in:

| Key                    | Value                                              |
|------------------------|----------------------------------------------------|
| `DB_HOST`              | `localhost`                                        |
| `DB_USER`              | `root`                                             |
| `DB_PASSWORD`          | *(leave blank for XAMPP default)*                  |
| `DB_NAME`              | `donation_db`                                      |
| `CCAVENUE_MERCHANT_ID` | Your CCAvenue sandbox Merchant ID                  |
| `CCAVENUE_ACCESS_CODE` | Your CCAvenue sandbox Access Code                  |
| `CCAVENUE_WORKING_KEY` | Your CCAvenue sandbox Working Key                  |
| `CCAVENUE_REDIRECT_URL`| `http://localhost:5000/api/ccavenue/response`      |
| `CCAVENUE_CANCEL_URL`  | `http://localhost:5000/api/ccavenue/response`      |
| `FRONTEND_SUCCESS_URL` | `http://localhost:5173/success`                    |
| `FRONTEND_FAILURE_URL` | `http://localhost:5173/failure`                    |
| `SMTP_USER`            | your_email@gmail.com                               |
| `SMTP_PASS`            | 16-char Gmail App Password (no spaces)             |
| `ADMIN_EMAIL`          | Email to receive new donation alerts               |
| `ADMIN_PASSWORD`       | Your chosen admin dashboard password               |
| `SESSION_SECRET`       | Any long random string                             |

---

## Step 3 — Install Dependencies & Run

### Terminal 1 — Start the Node.js Server

```bash
cd server
npm install
npm run dev        # uses nodemon — auto-restarts on changes
# or: npm start   # plain node (no auto-restart)
```

Server runs at: **http://localhost:5000**

### Terminal 2 — Start the React Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## React Version Note

This project uses `"react": "19.2.7"` in `client/package.json` as specified.  
If npm reports `No matching version`, change it to `"^19.0.0"` to use the latest React 19 release.

---

## CCAvenue Payment Flow

```
Donor fills form
     │
     ▼
POST /api/donate/initiate         (Node.js encrypts order params)
     │
     ▼
React auto-submits hidden form ──► CCAvenue Sandbox payment page
                                           │
                              Donor pays / cancels
                                           │
                                           ▼
                                POST /api/ccavenue/response
                                (Node.js decrypts, saves to DB,
                                 sends emails, redirects browser)
                                           │
                          ┌────────────────┴────────────────┐
                          ▼                                  ▼
               /success?transactionId=...           /failure?reason=...
               (React SuccessPage)                  (React FailurePage)
```

---

## Admin Dashboard

URL: **http://localhost:5173/admin**  
Default password: `admin123` (change `ADMIN_PASSWORD` in `.env`)

Displays:
- Total amount raised, successful count, failed count, total transactions
- Table: Donor Name | Email | Phone | Amount | Transaction ID | Status | Date | Time | Gateway
- Live search by name, email, or transaction ID

---

## Email Notifications (Nodemailer)

On successful payment:
- **Donor** receives a payment receipt (amount, transaction ID, date/time)
- **Admin** receives a new donation alert (all donor + transaction details)

Gmail setup (one-time):
1. Go to Google Account → Security → Turn on 2-Step Verification
2. Search "App passwords" → Generate for "Mail"
3. Paste the 16-char password (no spaces) into `SMTP_PASS` in `.env`

---

## Going Live (Production)

1. Complete CCAvenue KYC and get **live** Merchant ID / Access Code / Working Key
2. Change `CCAVENUE_URL` to the live CCAvenue URL
3. Update `CCAVENUE_REDIRECT_URL` to your real domain (e.g. `https://yourdomain.com/api/ccavenue/response`)
4. Update `FRONTEND_SUCCESS_URL` / `FRONTEND_FAILURE_URL` to your real domain
5. Build the React app: `cd client && npm run build`  
   Serve the `dist/` folder via Nginx or Express static middleware
6. Set `NODE_ENV=production` and use HTTPS
