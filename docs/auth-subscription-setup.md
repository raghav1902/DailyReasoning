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

## 6. Password Reset Email (SMTP)
Connect `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` to your mail provider (Resend, Brevo, SES, Postmark) and invoke your mailer in the `onPasswordResetToken` hook in `server/index.mjs`. Reset tokens are hashed with SHA-256 at rest, single-use, expire in 30 minutes, and are **never** returned in HTTP responses.
