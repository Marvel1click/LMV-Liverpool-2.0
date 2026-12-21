# LMV Liverpool Mobile Valeting

One-page website for a mobile car valeting business in Liverpool: services and starting prices, photos of work and contact details. Built with Next.js, TypeScript and Tailwind CSS as a static export.

Live site: https://lmvliverpool.onrender.com

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to out/
npm run lint
npm run typecheck
npm test
```

`out/` is build output and is not committed. The host must run `npm run build` and publish `./out`.

## What is real and what is not

- The business, phone number, email address, prices and photos come from the existing site. The owner of the business is responsible for keeping them accurate.
- The contact form has no backend and sends nothing. It opens the visitor's own email or messaging app with the message written, and the visitor presses send.
- The gallery titles, locations and descriptions have not been confirmed against specific jobs.
- There are no customer reviews on the site. Add them only if they are genuine.

## Where things are

- `app/page.tsx`: the page content
- `app/layout.tsx`: metadata and structured data
- `lib/callback.ts`: builds the email and text message
- `lib/site.ts`: site address, name, Instagram link and structured data
