# Engagement Invitation

A mobile-first, single-page digital invitation for a Hindu engagement ceremony (Nischayathartham / Sagai). It is a static site with no build step and no dependencies.

- **Cover:** an ivory-and-blush card with a Ganesha emblem, tied with a rose-gold ribbon bow. Tap it to untie the bow; the card doors swing open and petals fall.
- **Page 1:** "Shree Ganeshaya Namah", a Ganesha emblem, the names, "Engagement Ceremony", the date and time, and an illustration of the exchanged rings.
- **Page 2:** a tamboolam thali illustration, a "Save the date" panel, a live countdown, an **Add to calendar** (.ics) button, and the venue and family home with Map and Directions links.
- **Page 3:** family blessings, contacts (WhatsApp / Call), **RSVP** via WhatsApp, and **Share**.
- Full-screen pages that snap as you scroll, with nav dots and optional background music.

## Customise

Edit **`config.js`**. That file holds every name, date, venue, phone number and message on the invitation, plus the event name (`eventTitle`, `eventSubtitle`) and the page illustrations (`backgrounds`).

For music, put an mp3 at `assets/music.mp3` and set `music: "assets/music.mp3"`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Upload the folder to any static host: GitHub Pages (Settings → Pages → deploy from `main`, root), Cloudflare Pages / Workers, Netlify or Vercel.
