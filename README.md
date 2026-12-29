# Meghana & Kunal Wedding Invitation

A premium, responsive wedding invitation website for Meghana and Kunal, built with React, Vite, Tailwind CSS, Framer Motion, Lucide icons, and shadcn/ui-inspired components.

## Features

- Full-screen cinematic hero with animated typography
- Interactive love-story timeline and auto-rickshaw illustration
- Editable wedding event cards with venue and Google Maps links
- Responsive editorial photo gallery with keyboard-accessible lightbox
- Live countdown to the wedding date
- RSVP button linked to the couple's Google Form
- Smooth scrolling, mobile navigation, scroll animations, and reduced-motion support
- Centralized wedding details, event information, and gallery content

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build in dist/
npm run preview  # Preview production build locally
npm run lint     # Run Oxlint
```

## Configuration

Update the invitation details in:

- `src/data/weddingConfig.js` — couple names, tagline, wedding date, hero imagery, closing imagery, and Google Form URL
- `src/data/events.js` — event names, dates, times, venues, descriptions, images, and map links
- `src/data/gallery.js` — gallery images and categories

The Google Form currently opens in a new tab from the RSVP section. Responses are managed in the Google Form's connected Google Sheet.

## Project structure

```text
src/
├── components/
│   ├── ui/
│   ├── Countdown.jsx
│   ├── Events.jsx
│   ├── Footer.jsx
│   ├── Gallery.jsx
│   ├── Hero.jsx
│   ├── LoveStory.jsx
│   ├── Navbar.jsx
│   └── RSVP.jsx
├── data/
│   ├── events.js
│   ├── gallery.js
│   └── weddingConfig.js
├── lib/
│   └── utils.js
├── App.jsx
├── index.css
└── main.jsx
```

## Deployment

Run `npm run build`, then deploy the contents of `dist/` to a static host such as Netlify, Vercel, Cloudflare Pages, or GitHub Pages.

## Notes

Images are loaded from Unsplash placeholders. Replace them with optimized couple and wedding photographs before publishing.
