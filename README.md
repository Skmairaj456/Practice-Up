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

## Deploying to Cloudflare (Workers)

The site runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).
Config: `wrangler.jsonc` and `open-next.config.ts`. Every page is static; only `/api/contact` runs code.

Local check of the Cloudflare build: `npm run cf:preview` (opens on http://localhost:8787).
Use this command, not plain `wrangler dev`: it also loads the prebuilt pages.

**From the Cloudflare dashboard (recommended):**

1. Workers & Pages → Create → Import a repository → pick `Practice-Up` and the branch to deploy.
2. Build command: `npx opennextjs-cloudflare build`. Deploy command: `npx opennextjs-cloudflare deploy`.
3. Settings → Variables and secrets:
   - `RESEND_API_KEY` (as a secret), `CONTACT_TO_EMAIL`, optionally `CONTACT_FROM_EMAIL`.
   - Until `{{DOMAIN}}` is set in `src/site.config.ts`, add `SITE_URL` as a *build* variable
     (e.g. `https://practice-up.<you>.workers.dev`) so sitemap and share-preview links are right.
4. Settings → Domains & Routes → add your domain once it is on Cloudflare.

**From your computer:** `npx wrangler login`, then `npm run cf:deploy`.
Secrets: `npx wrangler secret put RESEND_API_KEY` (and the same for `CONTACT_TO_EMAIL`).

Notes:
- After adding a file to `public/screenshots/`, redeploy: the list of screenshots is read at build time.
- The footer year is also set at build time, so redeploy once in the new year.
- The contact form's rate limit lives in Worker memory, so it is approximate. The honeypot still blocks basic bots.
