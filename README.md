# BM Experts — Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS, built from the BM Experts Figma design.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero with orbit graphic, stats, interactive service tabs, process, testimonial, blog previews, CTA |
| `/services` | Six detailed service sections + three engagement plans + CTA |
| `/blogs` | Blog listing with featured post and grid |
| `/blogs/[slug]` | Individual blog posts (6 included, statically generated) |
| `/contact` | Audit request form, direct lines card, next-steps checklist, FAQ |
| `POST /api/contact` | Backend for the form — validation, rate-limiting, email notification |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Contact form email setup

The form posts to `/api/contact`. To receive submissions by email:

1. Create a free account at [resend.com](https://resend.com) and get an API key.
2. Copy `.env.example` to `.env.local` and fill in:

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL="BM Experts <hello@yourdomain.com>"   # optional; needs a verified domain in Resend
```

Without these variables the site still works — submissions succeed and are
printed to the server logs (visible in Vercel → Functions → Logs), so nothing
is lost while you set up email.

The API includes input validation and a light per-IP rate limit (5 requests/minute).

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → New Project → import the repo. Vercel auto-detects Next.js; no config needed.
3. Add the three environment variables above under Project → Settings → Environment Variables.
4. Deploy. Attach your domain under Settings → Domains.

## Editing content

- **Services, plans, contact details** → `lib/services.ts` (email, phone and hours are in the `company` object at the bottom).
- **Blog posts** → `lib/posts.ts`. Add an object to the `posts` array and the listing page, post page and home-page previews all update automatically.
- **Design tokens** (brand blue, washes, gradients) → `tailwind.config.ts`.
- Inter is bundled locally in `app/fonts/` — no external font requests.

## Notes

- The design file had no footer, so a minimal one consistent with the design language was added (`components/Footer.tsx`) — easy to change or remove.
- Placeholder details from the design (`hello@BMExperts.com`, `+92-30000000`) are used as-is; update them in `lib/services.ts` before launch.
