# Deploying the Sahaj Kit website

This guide covers deploying to Vercel, connecting the contact form, self-hosting
with Node or Docker, and a checklist to work through before launch.

For a description of every environment variable, see the
[README](../README.md#environment-variables).

---

## Before you deploy: two facts to keep in mind

1. **`NEXT_PUBLIC_*` variables are fixed at build time.** `NEXT_PUBLIC_SITE_URL`
   and `NEXT_PUBLIC_CONTACT_EMAIL` are inlined into the build. If you change
   one, you must rebuild or redeploy. Setting it only at runtime has no effect.
2. **The contact form will not send until you connect it.** Without a webhook
   or Resend configured, `POST /api/contact` returns `503 not_configured`, and
   the form tells visitors their message was not sent. This is intended, so
   that no message is silently lost.

---

## Vercel (recommended)

1. **Import the repository.** In the Vercel dashboard choose *Add New →
   Project*, then import the Git repository. Vercel detects Next.js. Leave the
   build command (`next build`), output settings and install command at their
   defaults.
2. **Set the Node version.** In *Project Settings → Build and Deployment*,
   choose Node.js 22.x (20.x also works, since Next 16 needs 20.9 or later).
3. **Add environment variables** under *Project Settings → Environment
   Variables*:

   | Variable                    | Production value                               |
   | --------------------------- | ---------------------------------------------- |
   | `NEXT_PUBLIC_SITE_URL`      | Your production origin, e.g. `https://www.your-domain.in` (no trailing slash needed) |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | A real, monitored inbox, or leave unset       |
   | `CONTACT_WEBHOOK_URL`       | *or* the Resend trio below                     |
   | `RESEND_API_KEY`            |                                                |
   | `CONTACT_TO_EMAIL`          |                                                |
   | `CONTACT_FROM_EMAIL`        |                                                |

   Mark `RESEND_API_KEY` and `CONTACT_WEBHOOK_URL` as *Sensitive*.

   For **Preview** deployments, either leave `NEXT_PUBLIC_SITE_URL` unset (the
   site then falls back to `https://sahajkit.example` for canonical links,
   which keeps previews from claiming to be the real site) or set it to a
   staging domain. Do not point previews at the production contact inbox
   unless you want test messages there.
4. **Deploy.** Every push to the production branch redeploys. After you
   change any `NEXT_PUBLIC_*` variable, trigger a new deployment (*Deployments
   → ⋯ → Redeploy*).
5. **Add the domain** under *Project Settings → Domains* and follow the DNS
   instructions. Make sure `NEXT_PUBLIC_SITE_URL` matches the primary domain
   exactly, including `www` or no `www`, then redeploy.
6. **Verify.** Open `/sitemap.xml` and `/robots.txt` and confirm they use the
   production domain. View the page source of `/` and check
   `<link rel="canonical">` and `og:url`.

---

## Connecting the contact form

`POST /api/contact` validates the submission with `validateContact()` in
`lib/contact.ts`, then delivers it with the integration you configure.
Configure **one**:

- **Option A: webhook.** Set `CONTACT_WEBHOOK_URL`.
- **Option B: Resend.** Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and
  `CONTACT_FROM_EMAIL`.

If `CONTACT_WEBHOOK_URL` is set, the webhook is used and the Resend
variables are ignored. Resend is used only when there is no webhook and all
three Resend variables are set.

How the route responds (see `app/api/contact/route.ts`):

| Situation                                        | Response                               | What the visitor sees |
| ------------------------------------------------ | -------------------------------------- | --------------------- |
| Delivered (upstream returned 2xx)                | `200 { "ok": true }`                   | Success message       |
| Body is not a JSON object                        | `400 { "error": "invalid_json" }`      | Error message         |
| Validation failed                                | `400 { "errors": { field: message } }` | Errors next to fields |
| Nothing configured                               | `503 { "error": "not_configured" }`    | "Not sent", plus the email fallback if `NEXT_PUBLIC_CONTACT_EMAIL` is set |
| Upstream returned non-2xx, network error, or no reply in 10 s | `502 { "error": "delivery_failed" }` | "Not sent", plus the email fallback |

The form includes a hidden honeypot field named `website`. If it is filled
in, the route returns `200` without delivering anything, which quietly
discards simple bots. When a delivery fails, the server log records only the
upstream status code or error type. Names, email addresses and messages are
never logged.

**Webhook payload.** The route sends this JSON body with
`Content-Type: application/json` and `Accept: application/json`:

```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "organisation": "",
  "reason": "pilot",
  "reasonLabel": "Joining the pilot as a family or participant",
  "message": "…",
  "submittedAt": "2026-12-01T10:15:00.000Z",
  "source": "sahaj-kit-website"
}
```

`reason` is one of `pilot`, `clinical`, `partnership`, `design` or `general`.
`organisation` is an empty string when the visitor leaves it blank.

### Option A: Formspree

[Formspree](https://formspree.io) accepts a JSON `POST` when the request has
`Content-Type: application/json` and `Accept: application/json`.

1. Create a Formspree account and a new form. Set the notification email to
   the inbox that should receive enquiries.
2. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. Set `CONTACT_WEBHOOK_URL=https://formspree.io/f/abcdwxyz`.
4. Redeploy, submit the live form once, and confirm the message arrives in
   Formspree and in the inbox. The first submission may need confirmation in
   the Formspree dashboard.
5. Optional: in Formspree, restrict the form to your production domain and
   turn on its spam filtering.

### Other webhook options

Any HTTPS endpoint that accepts a JSON `POST` and returns a 2xx status works.

- **Basin, Getform and similar form backends.** Create a form, then use its
  JSON submission endpoint as `CONTACT_WEBHOOK_URL`.
- **Make (formerly Integromat).** Create a scenario that starts with a
  *Custom webhook* module, copy its URL into `CONTACT_WEBHOOK_URL`, then add
  steps (email, Google Sheet, Slack and so on). Send one test submission so
  Make can learn the data structure.
- **Zapier.** Create a Zap with the *Webhooks by Zapier → Catch Hook* trigger,
  copy the hook URL into `CONTACT_WEBHOOK_URL`, send a test submission, then
  add actions.
- **Web3Forms.** Its `https://api.web3forms.com/submit` endpoint requires an
  `access_key` field in the JSON body. The webhook option sends only the
  contact payload, so Web3Forms will reject it unless the route is changed to
  include the key. Formspree or a Make or Zapier hook is simpler.
- **Your own backend.** Accept `POST` with the JSON body above and return
  2xx within 10 seconds. Any other status, or a timeout, produces
  `502 delivery_failed`, and the visitor is told their message was not sent.

Treat the webhook URL as a secret. Anyone who has it can post to your inbox.

### Option B: Resend

[Resend](https://resend.com) sends email directly from the API route.

1. Create a Resend account.
2. **Verify a sending domain** under *Domains*. Add the DNS records (SPF and
   DKIM, plus DMARC if recommended) that Resend shows, then wait until the
   domain shows as verified. Using a subdomain such as `mail.your-domain.in`
   is fine.
3. Create an API key with *Sending access* and set `RESEND_API_KEY`.
4. Set `CONTACT_TO_EMAIL` to the inbox that should receive enquiries. For
   several recipients, separate addresses with commas.
5. Set `CONTACT_FROM_EMAIL` to an address **on the verified domain**, e.g.
   `Sahaj Kit website <website@mail.your-domain.in>`. Sending from an
   unverified domain fails.
6. Redeploy, submit the live form, and confirm the email arrives. The subject
   is `Sahaj Kit enquiry — <reason>`, the body is plain text, and
   `reply_to` is set to the visitor's address, so pressing *Reply* answers
   them directly.

Resend's shared test sender (`onboarding@resend.dev`) only delivers to the
email address of the Resend account owner. Do not rely on it in production.

### Testing the integration

Test with a real submission on the deployed site, not only locally:

- The form shows a success message **and** the message arrives where you
  expect.
- Temporarily break the configuration (for example an invalid webhook URL on a
  preview deployment) and confirm the visitor is told the message was not sent.
- With nothing configured, this `curl` should return the 503:

  ```bash
  curl -i -X POST https://your-preview-url/api/contact \
    -H 'Content-Type: application/json' \
    -d '{"name":"Test","email":"test@example.com","reason":"general","message":"Testing the contact form delivery."}'
  ```

---

## Self-hosting with Node

Any host that runs Node.js 20.9 or later can serve the site.

```bash
# on the server, in the project directory
npm ci

# NEXT_PUBLIC_* must be present at build time
export NEXT_PUBLIC_SITE_URL=https://www.your-domain.in
export NEXT_PUBLIC_CONTACT_EMAIL=hello@your-domain.in   # optional
npm run build

# server-only variables can be provided at runtime
export CONTACT_WEBHOOK_URL=https://formspree.io/f/abcdwxyz
PORT=3000 npm start
```

You can also put the variables in a `.env.production` or `.env.local` file in
the project directory. Next.js loads them for both `build` and `start`. `PORT`
must come from the shell or process manager, not a `.env` file.

Recommendations:

- Run the process under a supervisor (systemd, PM2 or your platform's process
  manager) so it restarts on failure.
- Put a reverse proxy (Nginx, Caddy) in front for TLS and HTTP/2, and forward
  `Host` and `X-Forwarded-*` headers.
- Keep the `.next` directory on persistent disk. Next.js stores its cache there.
- If you run several instances behind a load balancer, read the multi-instance
  caching notes in `node_modules/next/dist/docs/01-app/02-guides/self-hosting.md`.

---

## Docker (optional)

There is no Dockerfile in the repository. This minimal multi-stage example
works with the current `next.config.ts`:

```dockerfile
# syntax=docker/dockerfile:1
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* values are baked into the build
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CONTACT_EMAIL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.ts ./
USER node
EXPOSE 3000
CMD ["npm", "start"]
```

Add a `.dockerignore` containing at least `node_modules`, `.next`, `.git` and
`.env*` so local secrets and build output are not copied into the image.

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://www.your-domain.in \
  --build-arg NEXT_PUBLIC_CONTACT_EMAIL=hello@your-domain.in \
  -t sahaj-site .

docker run -p 3000:3000 \
  -e CONTACT_WEBHOOK_URL=https://formspree.io/f/abcdwxyz \
  sahaj-site
```

Pass secrets (`RESEND_API_KEY`, `CONTACT_WEBHOOK_URL`) at runtime with `-e` or
your orchestrator's secret store. Never pass them as build args, because build
args are recorded in the image history.

For a smaller image you can set `output: "standalone"` in `next.config.ts` and
copy `.next/standalone` and `.next/static` instead of `node_modules`. See the
Next.js `with-docker` example. This changes project config, so agree on it
with the team first.

---

## Pre-launch checklist

**Configuration**

- [ ] `NEXT_PUBLIC_SITE_URL` is set to the production origin, and the site
      was rebuilt afterwards. `/sitemap.xml`, `/robots.txt`, canonical links
      and `og:url` all show the real domain, not `sahajkit.example`.
- [ ] `NEXT_PUBLIC_CONTACT_EMAIL` is either a real, monitored inbox or unset.
- [ ] The contact integration has been **tested end to end on the production
      deployment**: a real submission arrives, and replies reach the sender.
- [ ] Secrets are set in the host's environment, not committed. `.env*` files
      other than `.env.example` are git-ignored.

**Content** (see [`CONTENT-GUIDE.md`](CONTENT-GUIDE.md))

- [ ] Every product's `stage` and `status` in `lib/products.ts` reflects
      reality today. No product is shown beyond the stage it has actually
      reached.
- [ ] `lib/team.ts` contains the real team, with each person's agreement to
      be listed, or is left empty so the section stays hidden.
- [ ] Optional: replace the hero illustration with a real pilot photograph by
      setting `heroPhoto` in `lib/site.ts`. Do this only with the
      participant's informed, written consent to its use on the website, and
      only if the photo shows a real prototype in genuine use.
- [ ] Statistics in `lib/stats.ts` have been rechecked against their sources.
- [ ] `pilotResults` in `lib/impact.ts` contains only measured results with
      method and sample size, or is empty.

**Legal and privacy**

- [ ] A **privacy policy** is published before the site collects pilot
      participant data, health information or anything beyond a basic
      enquiry. It should cover what the contact form collects, where it is
      sent (Formspree, Resend and so on), how long it is kept, and how to
      request deletion. Check obligations under India's Digital Personal Data
      Protection Act, 2023, and take legal advice.
- [ ] Pilot participants are recruited through a proper consent process, not
      through the website form alone.

**Quality**

- [ ] `npm run lint` and `npm run build` pass.
- [ ] `node scripts/qa.mjs` passes against `npm start`
      (see [README → Testing](../README.md#testing)).
- [ ] Keyboard-only and reduced-motion checks done on the main pages.
- [ ] Social preview checked (paste the URL into a link-preview debugger or
      a chat app).

**Optional**

- [ ] Analytics. If you add any, prefer a privacy-respecting, cookie-less
      tool (for example Vercel Web Analytics or Plausible). Mention it in the
      privacy policy, and do not send form contents to analytics.
- [ ] Uptime monitoring on `/` and an alert if contact delivery fails.
