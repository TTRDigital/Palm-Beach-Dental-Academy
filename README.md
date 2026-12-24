# Palm Beach Dental Academy website

Static site built with [Astro](https://astro.build) and Tailwind CSS.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build in dist/
```

## Pages

| URL | File | Role |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Membership home and sales page |
| `/live-patient-intensive` | `src/pages/live-patient-intensive.astro` | 2-Day Live Patient Aesthetic Intensive |
| `/one-on-one` | `src/pages/one-on-one.astro` | One on One consultation |
| `/about`, `/testimonials` | `src/pages/` | Supporting pages |
| `/register`, `/register/thank-you`, `/thank-you` | `src/pages/register/` | Intensive registration form and payment step |
| `/welcome/membership`, `/welcome/live-patient-intensive`, `/welcome/one-on-one` | `src/pages/welcome/[product].astro` | Where Stripe sends a buyer after payment |
| `/terms`, `/privacy` | `src/pages/` | Legal |
| `/study-club`, `/about-us`, `/mentorship`, `/photography`, `/terms-and-conditions` | retired | Addresses of the previous site, forwarded in `astro.config.mjs` |

## Things that change

Dates, prices, Stripe links, video IDs and tracking IDs all live in `src/config/site.ts`.

- **Membership checkout links**: set `membership.foundingCheckoutUrl` and `membership.standardCheckoutUrl`.
  While they are empty the join buttons open an email to the academy.
- **Founding Member Special**: promoted from launch and switched off automatically after
  `foundingEnd` (US Eastern time). After that the page shows only the standard card and the top
  banner promotes the next Intensive. Add `?offer=standard` or `?offer=founding` to any URL to preview either state.
- **Design**: colours and fonts follow the client's membership mockup and are defined in `src/styles/global.css`.

## After a payment

A Stripe payment link sends its buyer to `/welcome/<product>?session_id={CHECKOUT_SESSION_ID}`
(in the link's settings, after payment: don't show Stripe's confirmation page). Stripe fills in the braces.

- The texts are in the Studio under "Welcome page (after payment)". The next steps are hidden while empty.
- The Meta pixel gets one `Purchase` per session id and browser, with the product and the price shown on
  the site. Without an id, or with a Stripe test id (`cs_test_`), it gets only the page view.
- The page can be opened by anyone and a buyer may never reach it, so it is no proof of payment.
  Stripe's list of payments is the record. An exact count would need a Stripe webhook on a server.

## Content (Sanity CMS)

All page copy, images, prices, dates and checkout links live in Sanity
(project `kzm0bb3d`, dataset `production`) and are edited in the Studio at
`/studio` on the deployed site.

- `content/seed.mjs` is the starting content. The site falls back to it,
  field by field, for anything not yet published in Sanity.
- `content/schema.mjs` builds the Studio's fields from the shape of the seed.
- `studio/` is the Sanity Studio. `npm run build` builds it into
  `public/studio` and then builds the site.
- Pages are rendered on Vercel and cached for 60 seconds, so a published edit
  shows on the site about a minute later with no redeploy.
- `SANITY_WRITE_TOKEN=... npm run seed` loads the seed into Sanity without
  touching documents that already exist (`-- --force` overwrites them).

The dataset is private: set `SANITY_READ_TOKEN` (a Viewer token) in the Vercel
project's environment variables so the site can read it. The Studio's
Presentation view (`/studio/presentation`) gives hover-to-edit on the live pages.
It signs the browser in to edit mode through `/api/edit-mode`, for 12 hours.

The site's address must be listed under CORS origins (with credentials) in the
Sanity project settings for the Studio to sign in.

### Edit link without a Sanity account

`/edit/<EDIT_LINK_KEY>` signs the browser into the Studio with `SANITY_EDIT_TOKEN`
(an Editor token) and opens the hover-to-edit view. Both values are Vercel
environment variables. Anyone who has the link can edit the site, and edits made
through it are not attributed to a person. To retire a link, change
`EDIT_LINK_KEY` (and ideally delete the token in Sanity) and redeploy.
