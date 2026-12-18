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
| `/terms`, `/privacy` | `src/pages/` | Legal |
| `/study-club` | retired | Redirects to `/` (`public/_redirects`, `vercel.json`, HTML fallback) |

## Things that change

Dates, prices, Stripe links, video IDs and tracking IDs all live in `src/config/site.ts`.

- **Membership checkout links**: set `membership.foundingCheckoutUrl` and `membership.standardCheckoutUrl`.
  While they are empty the join buttons open an email to the academy.
- **Founding Member Special**: promoted from launch and switched off automatically after
  `foundingEnd` (US Eastern time). After that the page shows only the standard card and the top
  banner promotes the next Intensive. Add `?offer=standard` or `?offer=founding` to any URL to preview either state.
- **Design**: colours and fonts follow the client's membership mockup and are defined in `src/styles/global.css`.
