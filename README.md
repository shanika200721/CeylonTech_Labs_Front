
<img width="1536" height="1024" alt="ChatGPT Image Sep 16, 2026, 05_39_58 PM" src="https://github.com/user-attachments/assets/d87754ce-e0bd-483c-887b-60e0f622a4e0" />

---

# CeylonTech Labs website

The public website for **CeylonTech Labs**. It is a frontend-only React site: there is no backend, database or admin dashboard.

## Tech stack

- React 19 and React Router, built with Vite
- Plain CSS (`src/styles/tokens.css` holds the brand colours and fonts)
- Self-hosted fonts: Sofia Sans and Sofia Sans Extra Condensed

## Getting started

```bash
npm install
npm run dev
```

`npm run build` creates the production build in `dist/`, `npm run preview` serves it, and `npm run lint` checks the code.

## Editing content

- **Portfolio projects:** `src/content/projects.js`. Each card links to the live site. Put a 1440 x 900 screenshot (WebP) in `public/projects/`
- **Blog posts:** `src/content/posts.js`
- **Email and WhatsApp number:** `src/content/site.js`

Each blog post is one object with a `slug`, `title`, `excerpt`, optional `cover_url` (put images in `public/`), `created_at` and Markdown `content`. The comment at the top of each file shows an example.

The quote form has no server. It writes the visitor's request into WhatsApp or their email app, and they press send there.

---

Contact: ceylontechlabs@gmail.com | Colombo, Sri Lanka
