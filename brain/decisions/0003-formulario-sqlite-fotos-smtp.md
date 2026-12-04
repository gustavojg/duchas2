# 0003 — Form: Hono + SQLite + photos on disk + SMTP with nodemailer

Estado: aceptada · 2026-11-14

## Context

F5 asks for: a form with one optional photo (JPEG/PNG/WebP/HEIC, ≤ 10 MB), an email to the company with the photo
(Mailpit locally, configurable SMTP), the request stored locally, a honeypot, 5 submissions/IP/60 min, specific
HTTP codes (201/400/413/415/429/5xx) and automatic deletion after N days. No paid services.

## Decision

- `POST /api/contacto` in the same Hono process that serves the site. Order: body limit (413) →
  per-IP limit (429) → honeypot (fake 201) → zod validation shared with the client (400 with the field)
  → photo type by **magic bytes** (415) → store → send email.
- Requests in SQLite (`node:sqlite`, table `peticiones`), photos in `DATA_DIR/fotos/` (never served).
- Persistent per-IP limit in SQLite (`envios_ip`), IP stored as an HMAC with `IP_SALT`. It counts every
  attempt that reaches the handler.
- Email with `nodemailer`: `smtp` transport (by default `127.0.0.1:1025` = Mailpit) or `file` (writes
  `.eml`, for E2E). The app receives an injected `Mailer`; tests use a fake one.
- If the email fails, the storing is undone (row and photo) and the reply is **503**: the user sees the phone
  and WhatsApp and keeps what they wrote; no requests remain that the company did not receive.
- Clock and IP injectable in `createApp` to test windows and expiry without waiting.

## Discarded alternatives

- **Formspree or other form SaaS**: attachments only on paid plans; data held elsewhere.
- **In-memory limit**: lost on restart and cannot be cleaned up like the rest.
- **Storing even if the email fails and retrying later**: needs a queue and retries; the PRD asks that
  the user sees an error if sending fails.
- **Trusting the file's `Content-Type`**: the client controls it; magic bytes it does not.

## Consequences

- A single `DATA_DIR` to back up; GDPR deletion is a `DELETE` + `unlink`.
- Behind a proxy, `TRUST_PROXY=1` must be turned on so the limit uses the real IP.
- HEIC is accepted without conversion (attachment only), with no native dependencies on the server.
