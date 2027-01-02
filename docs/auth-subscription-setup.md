# Auth & Subscription Server Setup Guide

The backend server (`server/index.mjs`) uses only built-in Node.js modules (`http`, `crypto`, `fs`, `path`). It enforces **fail-closed security**:
- **Never** unlocks premium without a cryptographically verified webhook (`X-Razorpay-Signature` or `Stripe-Signature`).
- **Never** fakes Google login when `GOOGLE_CLIENT_ID` is empty (`503 google_not_configured`).
- **Never** fakes payment checkout when payment keys are empty (`503 payment_not_configured`).
- Keeps offline lessons, puzzles, and free mocks working in `dist/` even when no server URL is configured.

## 1. Local Setup
1. Copy `.env.example` to `.env`.
2. Generate a strong `SESSION_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
3. Start the server:
   ```bash
   node --env-file=.env server/index.mjs
   ```
   (On Node 20.6+, `--env-file=.env` loads variables automatically.)
4. Run the integration test suite:
   ```bash
   node server/auth-test.mjs
   ```

### When it runs for real
- Set `NODE_ENV=production`. The server then refuses to start without `SESSION_SECRET`.
- Behind a proxy or a host such as Render or Railway, set `TRUST_PROXY=1`. Without it every learner seems to come from one address and they share one limit. Without a proxy, leave it out.
- Run **one** copy of the server. The accounts are in memory and in one file (`DATA_FILE`), and two copies would overwrite each other. Move to a database such as Postgres before you need a second copy. It was tested with 20,000 accounts and 200 requests at once.
- `DATA_FILE` must be on a disk that survives a new deploy. Copy it somewhere else every day. The server keeps `store.json.bak` beside it, at most an hour old while accounts are changing. If `store.json` is damaged it uses that copy, and with no copy it stops rather than start empty.
- Limits for 15 minutes: 10 wrong passwords for an email from one address, 5 password resets for an email, 600 tries from one address.

## 2. Add Google Login Keys (Last Step)
1. Open [console.cloud.google.com](https://console.cloud.google.com) → **APIs & Services → Credentials**.
2. Create an **OAuth 2.0 Client ID (Web application)**.
3. Add your web origin (e.g. `https://app.yourdomain.com`) to **Authorized JavaScript origins**.
4. Set `GOOGLE_CLIENT_ID` in `.env` and restart the server.
5. Pass the Google Identity Services `idToken` to `POST /api/auth/google`.

## 3. Add Razorpay Keys (Recommended for India)
1. Log in to the [Razorpay Dashboard](https://dashboard.razorpay.com) → **Settings → API Keys**.
2. Copy **Key ID** and **Key Secret** into `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.
3. Under **Settings → Webhooks**, add:
   - URL: `https://api.yourdomain.com/api/subscription/webhook/razorpay`
   - Events: `payment.captured`, `order.paid`
   - Secret: generate a random string and put the exact same value in `RAZORPAY_WEBHOOK_SECRET`.
4. Always activate premium from the webhook handler — never trust the client callback alone.

## 4. Optional: Stripe Webhook
1. Create a webhook endpoint pointing to `https://api.yourdomain.com/api/subscription/webhook/stripe` for `checkout.session.completed`.
2. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`.

## 5. Wire Frontend URL
Set `window.DAILY_REASONING_API_URL = 'https://api.yourdomain.com'` in your deployed `index.html` (or build config). Leave empty for offline-only builds.

The page's security policy blocks both steps until you change it in `dist/index.html`: put the line in a small file of its own (`script-src 'self'` refuses code inside the page), and add the address of the server to `connect-src`.

Google Play asks every app with accounts for a way to delete the account, inside the app and on a web page. The server has no such request yet. Add it before sign-in opens.

## 6. Password Reset Email (SMTP)
Connect `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` to your mail provider (Resend, Brevo, SES, Postmark) and invoke your mailer in the `onPasswordResetToken` hook in `server/index.mjs`. Reset tokens are hashed with SHA-256 at rest, single-use, expire in 30 minutes, and are **never** returned in HTTP responses.
