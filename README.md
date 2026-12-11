# Practice Up website

Marketing site for Practice Up (Next.js App Router, TypeScript, plain CSS modules).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Business details

All business details live in **`src/site.config.ts`**. Replace every `{{PLACEHOLDER}}` there:
`{{BUSINESS_LEGAL_NAME}}`, `{{ADDRESS}}`, `{{EMAIL}}`, `{{PHONE}}`, `{{WHATSAPP_NUMBER}}`,
`{{UDYAM_NUMBER}}` (optional; shown in the footer once filled), `{{GRIEVANCE_OFFICER_NAME}}`, `{{DOMAIN}}`.

## Contact form

`POST /api/contact` validates input, rate-limits by IP (5 per 10 minutes per server instance),
ignores submissions that fill the hidden honeypot field, and emails the request through Resend.

| Env var | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives requests |
| `CONTACT_FROM_EMAIL` | Optional sender on a Resend-verified domain, e.g. `Practice Up <website@yourdomain.in>` |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the request is logged on the server and the
visitor still sees success. See `.env.example`.

## Brand images

The logo artwork is `public/practice-up-logo-new.jpg` (unchanged). `node scripts/make-brand-assets.mjs`
crops it into `public/logo-wordmark.png` (header), `public/logo-full.png` (footer, About, OG image)
and the square icons (`src/app/icon.png`, `src/app/apple-icon.png`, `public/icon-512.png`).

## App screenshots

Drop real screenshots into `public/screenshots/` and rebuild; the Features page swaps out the
placeholders automatically. See `public/screenshots/README.txt` for file names and sizes.
