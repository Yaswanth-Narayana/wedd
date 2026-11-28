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

  // The bride's details come first
  brideParents: { heading: "Bride’s family", note: "Daughter of", names: ["Mr. Ravi Menon", "Mrs. Lakshmi Menon"] },
  groomParents: { heading: "Groom’s family", note: "Son of", names: ["Mr. Suresh Nair", "Mrs. Priya Nair"] },

  venue: {
    title: "The Engagement Venue",
    name: "Koraganji Function Hall",
    address: "Vijayawada, Andhra Pradesh",
    mapsUrl: "https://maps.google.com/?q=Koraganji+Function+Hall+Vijayawada"
  },
  house: {
    title: "The Family Home",
    name: "Our Home",
    address: "Tap Map for directions",
    mapsUrl: "https://maps.google.com/?q=Kochi"
  },

  // phone: digits with the country code, no + or spaces
  contacts: [
    { name: "Bride’s side", person: "Ravi", phone: "910000000000" },
    { name: "Groom’s side", person: "Suresh", phone: "910000000001" }
  ],

  // Illustrations on each page. Swap in your own images (put them in assets/).
  // Images with a transparent or white background look best. Leave "" to hide one.
  backgrounds: {
    hero: "assets/rings.svg",        // first page: engagement rings (or your couple illustration)
    date: "assets/thali.svg",        // tamboolam thali behind the date & venues
    rsvpTop: "assets/toran.svg",     // marigold toran across the top of the last page
    rsvpBottom: "assets/diyas.svg"   // diyas along the bottom of the last page
  },

  // Optional background music. Put an mp3 in assets/ and set the path, e.g. "assets/music.mp3"
  music: "",

  // {url} is replaced with the page's live link
  shareText: "You are warmly invited to the engagement of Laharika & Kishore 💍\nOpen your invitation: {url}",
  rsvpText: "Hello! We are happy to confirm our presence at the engagement of Laharika & Kishore."
};
