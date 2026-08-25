# Contour — Band Website

A minimal React + TypeScript + Vite website for Contour.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Replace the images

Put your real images in `public/images/` using these filenames:

- `band-wallpaper.jpg` — landing-page background
- `gallery-01.jpg` through `gallery-06.jpg` — gallery
- `shop-tee.jpg`
- `shop-hoodie.jpg`
- `shop-poster.jpg`

You can add more gallery images by editing `src/data.ts`.

## Shop / Stripe

The shop is intentionally simple: each product has a `buyUrl`.

If you already have Stripe Payment Links, replace the `https://buy.stripe.com/REPLACE_ME` values in `src/data.ts` with your real links.

This means you do not need to build a payment server yourself. Stripe handles checkout and payment.

If you later want inventory, customer accounts, shipping rules, order management, etc., the shop can be upgraded to Stripe Checkout + a small backend.

## Dates

Edit the `dates` array in `src/data.ts`.

## Contact

Replace the email addresses and social URLs in `src/App.tsx`.

## Deploy

This project works well on Netlify, Vercel or Cloudflare Pages.

For Netlify:
- Build command: `npm run build`
- Publish directory: `dist`
