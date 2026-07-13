/**
 * ============================================================================
 *  CONTENT.JS — this is the only file you should need to touch to drop in
 *  your own photos, captions, links, and notes. Layout/animation code in
 *  main.js and style.css never needs to change just because content changes.
 *
 *  Every placeholder below is marked with [BRACKETS]. Replace the bracketed
 *  text/paths with your real content and leave the structure (keys, array
 *  shape) alone unless you're also comfortable editing main.js.
 * ============================================================================
 */

const CONTENT = {

  // ── PAGE META ──────────────────────────────────────────────────────────
  meta: {
    title: "Happy Birthday", // <title> tag text
  },

  // ── PASSWORD GATE ─────────────────────────────────────────────────────
  // Whatever's typed into the password box must match this exactly
  // (case-sensitive) before the site shows. This is a simple front-door,
  // not real security — change it to whatever word/phrase you want.
  passwordGate: {
    password: "traphousegoose",
  },


  // ── MINI PAGE 1: SPOTIFY PLAYER ─────────────────────────────────────────
  spotify: {
    // Paste a Spotify embed URL here. To get one: Spotify → Share → Embed
    // track/playlist → copy the URL inside the iframe's src="...".
    // It should look like: https://open.spotify.com/embed/playlist/XXXXXXXXXXXXXXXXXXXXXX
    embedUrl: "https://open.spotify.com/embed/track/2ZB8Zwf6wd3PUMlSJKR2bG?utm_source=generator&theme=0",
    // The cassette sticker photo on the main scene (opens this mini page).
    // Expects a portrait-oriented photo of a cassette — assets/img/cassette.png.
    image: "assets/img/cassette.png",
  },

  // ── BACKGROUND COLLAGE ───────────────────────────────────────────────────
  // Expects: a portrait photo, e.g. your Pinterest collage screenshot.
  // Drop the file in at this path — shown full-bleed, cover-sized.
  background: {
    image: "assets/img/background-3.png",
  },

  // ── FLOWER CLUSTER (bottom-left of the collage) ─────────────────────────
  // Each entry is one flower cutout, independently clickable — and each one
  // is a different "future". `image` is the flower cutout shown on the page
  // (transparent PNG, roughly square crop, ~600x600px works well). `rotate`
  // is the tilt in degrees for the hand-placed feel. `futureImage` is the
  // full-screen photo that flower opens into (any aspect ratio — the viewer
  // crops to fill the screen). `frameColor` is the thin border color drawn
  // around that photo — pick whichever site palette variable best matches
  // the image's own dominant tone (var(--navy), var(--secondary),
  // var(--tertiary), var(--primary), var(--gold), or var(--slate)).
  flowers: [
    { image: "assets/img/flower-1.png", rotate: -8, futureImage: "assets/img/future-1.jpg", frameColor: "var(--navy)" },
    { image: "assets/img/flower-2.png", rotate: 6, futureImage: "assets/img/future-2.jpg", frameColor: "var(--secondary)" },
    { image: "assets/img/flower-3.png", rotate: -4, futureImage: "assets/img/future-3.jpg", frameColor: "var(--tertiary)" },
  ],

  // ── NEW SEALED LETTER ────────────────────────────────────────────────────
  // `image` is the envelope sticker shown on the page. `text` is the full
  // letter shown in its mini page — as long as you like, it scrolls if needed.
  envelopeLetter: {
    image: "assets/img/envelope-red.png",
    text: "dear nikhil,\n\nhappy birthday! have the perfect day, p \nbtw i made this website with claude code \n\nlove love love,\nameya & chip <3",
  },

  // ── FILM ROLL STICKER ────────────────────────────────────────────────────
  // `image` is the film-roll sticker shown on the page (opens the museum
  // mini page below), positioned to sit exactly atop the film-roll graphic
  // already in the background photo — see .sticker--filmroll in
  // css/style.css.
  filmRoll: {
    image: "assets/img/film-roll.png",
  },

  // ── MINI PAGE: THE MUSEUM ────────────────────────────────────────────────
  // `image` is the museum illustration (assets/img/museum.png). `paintings`
  // is one entry per clickable painting hotspot: `top`/`left`/`width`/
  // `height` position and size the hotspot as a percentage of the museum
  // image (so they only need to change if you swap in a differently-shaped
  // museum image), and `photo` is the full-screen photo of you two that
  // painting opens into — drop those in at the paths below (any aspect
  // ratio, recommend portrait or landscape to taste).
  museum: {
    image: "assets/img/museum.png",
    paintings: [
      { id: "tree", top: "5.5%", left: "0.3%", width: "11%", height: "28.2%", photo: "assets/img/museum-photo-1.jpg" },
      { id: "silhouette", top: "46.4%", left: "0%", width: "8.8%", height: "23.2%", photo: "assets/img/museum-photo-2.jpg" },
      { id: "abstract", top: "35.8%", left: "15.5%", width: "15.8%", height: "10.6%", photo: "assets/img/museum-photo-3.jpg" },
      { id: "mountain", top: "21.7%", left: "68.4%", width: "13.9%", height: "10.6%", photo: "assets/img/museum-photo-4.jpg" },
      { id: "splatter", top: "36.8%", left: "67.8%", width: "9.1%", height: "20.2%", photo: "assets/img/museum-photo-5.jpg" },
      { id: "swirl", top: "5.5%", left: "89.5%", width: "10.5%", height: "24.7%", photo: "assets/img/museum-photo-6.jpg" },
      { id: "landscape", top: "46.4%", left: "89.9%", width: "10.2%", height: "24.2%", photo: "assets/img/museum-photo-7.jpg" },
    ],
  },
};
