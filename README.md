# CYBERTUSK IT Consultants

Company website for CYBERTUSK IT Consultants, a software development and IT consulting company based in Dubai, United Arab Emirates, founded in 2026.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` and `npm start` to preview the production Next.js server. Run `npm run typecheck` for TypeScript checks.

## Deploy to Vercel

Import this project into Vercel with the Next.js framework preset. Use the repository root as the project directory and keep Vercel’s default install, build and output settings. The build command is `npm run build`.

Copy `.env.example` to `.env.local` and set these build-time values in the hosting environment:

- `SITE_URL` is the final public HTTPS origin used for canonical links, structured data, the sitemap and `llms.txt`.
- Set `SITE_INDEXABLE=true` when serving the official public version. Preview builds default to `noindex, follow`.
- `CONTACT_EMAIL` is an optional public contact address.
- `NEXT_PUBLIC_CONTACT_API_URL` is the full URL of the CyberTusk intake endpoint on the shared admin dashboard.

Leave `SITE_STATIC_EXPORT` unset on Vercel. Set `SITE_URL` to the official production origin before enabling indexing, then redeploy. Review deployments can keep `SITE_INDEXABLE=false`.

Vercel handles Next.js deployment directly. See the [official framework documentation](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Static preview

Run `npm run build:static` to create a separate static export in `out/`. This command sets `SITE_STATIC_EXPORT=true` only for its build process. Publish `out/` to a static host with directory-index support. The private Sites preview uses this output.

The site includes a services overview, three service detail pages and a delivery approach page, plus `/robots.txt`, `/sitemap.xml` and `/llms.txt`. Once the public company domain is live, submit the sitemap in Google Search Console and Bing Webmaster Tools.

## Contact inquiries

The contact form posts to `/api/cybertusk-contact` in the shared `admin-dashboard` app. That route uses the same MongoDB submissions collection as Neural Mesh Tech and records the source as **CYBERTUSK IT Consultants**. The existing dashboard displays incoming inquiries under that company heading.

Deploy the receiver on the shared dashboard first. Set `NEXT_PUBLIC_CONTACT_API_URL` to its full URL in the CyberTusk build environment and rebuild. The dashboard accepts the CyberTusk Vercel and Sites origins and can allow additional exact origins through `CYBERTUSK_CONTACT_ORIGINS`.

For local development with the dashboard on port 3001, set `NEXT_PUBLIC_CONTACT_API_URL=http://localhost:3001/api/cybertusk-contact` in CyberTusk's `.env.local`. The receiving app allows localhost in development. For a local submission test, run the dashboard with a test MongoDB database.

## Update the site

Company details, services and FAQs are in `lib/company.ts`. Metadata and structured data are in `lib/seo.ts`.

The site palette is defined in `app/globals.css`. The homepage, header, footer, services diagram and favicon use `public/brand/cybertusk-symbol.svg`, which retains the elephant and power-chip paths from the supplied logo on a transparent canvas. The original SVG and PNG are in `public/brand/`, and the PNG is used for social previews and organization metadata.

