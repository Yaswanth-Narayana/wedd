/* ============================================================
   EDIT ONLY THIS FILE to change the engagement details.
   Everything on the invitation is filled in from here.
   ============================================================ */
window.INVITE = {
  bride: "Laharika",
  groom: "Kishore",
  // Shown on the cover and the first page
  eventTitle: "Engagement Ceremony",
  eventSubtitle: "Nischitartham",          // or "Sagai", "Mangni", "Nischayathartham"… leave "" to hide
  tagline: "Together with their families",
  inviteLine: "request the pleasure of your presence and blessings at the",

  // Date & time in local time. Format: YYYY-MM-DDTHH:MM
  start: "2026-12-10T10:30",   // TODO: confirm the time
  durationHours: 2,
  timeText: "10:30 AM onwards",

  venue: {
    title: "The Engagement Venue",
    name: "Koraganji Function Hall",
    address: "Vijayawada, Andhra Pradesh",
    mapsUrl: "https://maps.google.com/?q=Koraganji+Function+Hall+Vijayawada"
  },

  // phone: digits with the country code, no + or spaces. name: optional label above the person, e.g. "Bride’s side"
  contacts: [
    { name: "", person: "P Chandra Shekhar", phone: "918333822628" },
    { name: "", person: "P Rambabu", phone: "916301888746" },
    { name: "", person: "D Lakshmi Narayana", phone: "" },   // TODO: add number
    { name: "", person: "P Yaswanth Narayana", phone: "" }   // TODO: add number
  ],

  // Illustrations on each page. Swap in your own images (put them in assets/).
  // Images with a transparent or white background look best. Leave "" to hide one.
  backgrounds: {
    hero: "assets/couple-ring.webp", // first page: the couple (or "assets/rings.svg" for the rings)
    date: "assets/thali.svg"         // tamboolam thali at the bottom of page 2
  },

  // Optional background music. Put an mp3 in assets/ and set the path, e.g. "assets/music.mp3"
  music: ""
};
