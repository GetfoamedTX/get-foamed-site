# Get Foamed LLC — Marketing Website

North Houston's Veteran-Owned Foam Party Experience. A fast, mobile-first, conversion-focused
single-page site built with **React + Vite + Tailwind CSS v4**. Navy-blue + orange brand,
Fredoka One / DM Sans type, with foam-mound + rising-bubble animations.

Sections: Hero → social proof → What is a foam party → Packages → Event Sizes (tiers) →
Glow add-on → Gallery (with lightbox) → What You Need → FAQ → Booking form → Footer.

## ✏️ Editing your content

**Almost everything lives in one file:** [`src/config.js`](src/config.js)

- Business name, email, phone, service areas
- All section copy (hero, benefits, packages, FAQ, etc.)
- Packages & pricing
- Reviews (swap placeholders for real ones)
- Gallery images and the hero video

### Adding your logo
1. Drop your logo file into the `public/` folder (e.g. `public/logo.png`).
2. In `src/config.js`, set `business.logoUrl: "/logo.png"`.
   (Leave it `""` to use the built-in text logo.)

### Adding your foam video
1. Drop your video into `public/` (e.g. `public/foam.mp4`).
2. Set `hero.videoUrl: "/foam.mp4"` and optionally `hero.posterUrl: "/foam-poster.jpg"`.

### Adding gallery photos
1. Drop photos into `public/` (e.g. `public/gallery-1.jpg`).
2. In `gallery.images`, set each `src` (e.g. `"/gallery-1.jpg"`).
   Empty `src` shows a styled "Photo coming soon" placeholder.

## 💻 Running locally

```bash
npm install      # one time
npm run dev      # start dev server → http://localhost:5173
```

Other commands:
```bash
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## 🚀 Deploying to Netlify

This project is deploy-ready (`netlify.toml` included).

**Option A — drag & drop:** run `npm run build`, then drag the `dist/` folder
into the Netlify dashboard.

**Option B — connect a Git repo (recommended):** push to GitHub and "Add new site →
Import from Git" in Netlify. It auto-detects:
- Build command: `npm run build`
- Publish directory: `dist`

### Booking form (Netlify Forms)
The booking form is wired for **Netlify Forms** — no backend needed. Submissions show up
under **Forms → "booking"** in your Netlify dashboard. Set up email notifications there
(Forms → Settings → Notifications) so new booking requests hit your inbox — point them at
book@getfoamedtx.com (or forward that address to your gmail).

> Form detection relies on the hidden static form in `index.html`. If you rename any
> field, update it in **both** `index.html` and `src/components/BookingForm.jsx`.

## ✨ Notes
- All animations respect `prefers-reduced-motion` (foam stops / bubbles hide).
- Built mobile-first with large tap targets and a sticky "Free Quote" button on phones.
