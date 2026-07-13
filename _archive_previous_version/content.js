/**
 * ============================================================================
 *  CONTENT.JS — everything you'll actually want to edit lives in this file.
 *  Layout/animation code never needs to change when you swap in real content.
 * ============================================================================
 */

export const CONTENT = {

  meta: {
    title: "Happy Birthday Nikhil 🎂",
    recipientName: "Nikhil",
    heroHeadline: "Happy Birthday Nikhil",
    heroSubline: "I made you a whole tiny website. Don't get used to it.",
    startButtonLabel: "Open your gift",
  },

  // ── SECTION 2: MUSIC ──────────────────────────────────────────────────────
  music: {
    // Paste a Spotify playlist/track SHARE link and we'll convert it to an
    // embed automatically — e.g. https://open.spotify.com/playlist/XXXXXXXX
    // [PLAYLIST LINK GOES HERE]
    playlistUrl: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
    caption: "Our soundtrack — hit play and keep scrolling.",
  },

  // ── SECTION 3: PHOTO GALLERY ──────────────────────────────────────────────
  // [PHOTOS + CAPTIONS GO HERE] — replace src with real photos in assets/img/
  photos: [
    { src: "assets/img/placeholder-1.jpg", caption: "That one weekend we said we'd never forget (we almost did).", rotate: -6 },
    { src: "assets/img/placeholder-2.jpg", caption: "You, mid-laugh, refusing to let me take a normal photo.", rotate: 4 },
    { src: "assets/img/placeholder-3.jpg", caption: "The trip where everything went wrong and it was somehow perfect.", rotate: -3 },
    { src: "assets/img/placeholder-4.jpg", caption: "First one of these. There will be many more.", rotate: 5 },
    { src: "assets/img/placeholder-5.jpg", caption: "You said this photo was 'illegal.' I disagree.", rotate: -8 },
    { src: "assets/img/placeholder-6.jpg", caption: "Exhibit A in the case for us being disgustingly cute.", rotate: 2 },
  ],

  // ── SECTION 4: DIGITAL BOUQUET ────────────────────────────────────────────
  // [5–8 FLOWER MESSAGES GO HERE]
  bouquet: [
    { flower: "rose", message: "Because you remember the small things I mention once and forget I ever said." },
    { flower: "tulip", message: "Because you make ordinary Tuesdays feel like a whole event." },
    { flower: "daisy", message: "Because of that one inside joke we still can't explain to anyone else." },
    { flower: "sunflower", message: "Because you're the calm in every single one of my spirals." },
    { flower: "lavender", message: "Because you laugh at my terrible jokes like they're actually funny." },
    { flower: "poppy", message: "Because you'd drop everything for me, and somehow make it look easy." },
  ],

  // ── SECTION 5: TRIVIA GAME (unlock mechanic) ──────────────────────────────
  // Correct answer on question N unlocks the section named in `unlocks`.
  // [TRIVIA QUESTIONS + ANSWERS GO HERE]
  trivia: [
    {
      question: "Where did we go on our first date?",
      options: ["The place we always joke about", "A coffee shop that no longer exists", "Somewhere we got hilariously lost", "My idea of a 'good plan'"],
      correctIndex: 1,
      unlocks: "gallery",
    },
    {
      question: "What's my go-to order that you always make fun of?",
      options: ["Something way too complicated", "The blandest item on the menu", "Whatever you're having", "Extra of something unnecessary"],
      correctIndex: 0,
      unlocks: "bouquet",
    },
    {
      question: "What do you call me when you're being extra sweet?",
      options: ["A nickname only you use", "My full government name", "Something ridiculous from a meme", "Whatever's cutest in the moment"],
      correctIndex: 2,
      unlocks: "future",
    },
    {
      question: "What's the one thing we argue about (lovingly) most?",
      options: ["Directions / who's right", "Thermostat wars", "What to watch tonight", "Who texted first"],
      correctIndex: 0,
      unlocks: "cakes",
    },
    {
      question: "Which of these is most 'us'?",
      options: ["Overplanning a trip and winging it anyway", "Falling asleep during the movie", "Sending 40 memes a day", "Cooking something and setting off the smoke alarm"],
      correctIndex: 3,
      unlocks: null,
    },
    {
      question: "Last one — finish the bit: 'happy birthday, ___'",
      options: ["you absolute menace", "my favorite person", "old man", "light of my life"],
      correctIndex: 1,
      unlocks: "closing",
    },
  ],

  // ── SECTION 6: BRANCHING FUTURE PATHS ─────────────────────────────────────
  // [DESCRIPTIONS + IMAGES PER PATH GO HERE]
  futurePaths: [
    {
      id: "nyc",
      title: "NYC → Nantucket Pipeline",
      teaser: "High-rise chaos, summer escape hatch.",
      description: "A cramped NYC apartment with one good window, a coffee order the barista has memorized, and a running tab of 'we should move' — until Memorial Day, when we disappear to Nantucket and pretend the city doesn't exist for three months.",
      image: "assets/img/future-nyc.jpg",
    },
    {
      id: "london",
      title: "The London Flat",
      teaser: "Rain, tea, and main-character walks.",
      description: "A slightly-too-small flat above a bakery that ruins us for all other bread. Grey skies, extremely dramatic walks along the Thames, and a permanent, unspoken agreement to complain about the weather together.",
      image: "assets/img/future-london.jpg",
    },
    {
      id: "bali",
      title: "Alone in an Isolated Bali Villa",
      teaser: "Suspiciously peaceful. Too peaceful.",
      description: "Just the two of us, an infinity pool, and no cell signal for a suspicious number of days. Ten out of ten couples said this was either the best decision of their lives or the plot of a thriller. We're finding out which.",
      image: "assets/img/future-bali.jpg",
    },
    {
      id: "houseboat",
      title: "The Egyptian Houseboat",
      teaser: "Feral, freeing, faintly unhinged.",
      description: "A houseboat on the Nile, a very questionable Wi-Fi situation, and a shared understanding that we've fully left our old lives behind. Extremely niche. Extremely us.",
      image: "assets/img/future-houseboat.jpg",
    },
  ],

  // ── SECTION 7: CAKE BAKERY WINDOW ─────────────────────────────────────────
  // [CAKE FLAVOR NAMES + DESCRIPTIONS GO HERE]
  cakes: [
    { name: "Classic You", flavor: "Vanilla bean & brown butter", description: "Simple, dependable, somehow still everyone's favorite in the room." },
    { name: "Chaotic Good", flavor: "Dark chocolate & salted caramel", description: "Rich, a little unpredictable, impossible not to love." },
    { name: "Inside Joke", flavor: "Pistachio & rosewater", description: "An acquired taste that's become one of my favorite things, same as most of our humor." },
    { name: "Golden Hour", flavor: "Honey & toasted almond", description: "Warm, a little nostalgic — for every evening we didn't want to end." },
    { name: "Try Again Tomorrow", flavor: "Lemon & lavender", description: "Bright enough to fix a bad day, which you do, constantly." },
    { name: "The Whole Damn Bakery", flavor: "Red velvet & cream cheese", description: "Extra. Over the top. Exactly how I like celebrating you." },
  ],

  // ── SECTION 8: CLOSING ────────────────────────────────────────────────────
  // [CLOSING MESSAGE GOES HERE]
  closing: {
    heading: "That's the whole gift.",
    message: "Happy birthday, Nikhil. Thank you for every ordinary day you make ridiculous, and every ridiculous day you make feel ordinary. Here's to another year of us. I love you.",
    signature: "— Ameya",
    replayLabel: "Read it again",
  },

  // ── SECTION NAV / UNLOCK CONFIG ───────────────────────────────────────────
  // `locked: false` sections are visible immediately. Locked sections are
  // revealed by the trivia game above (see `unlocks` field on each question).
  sections: [
    { id: "hero",    label: "Start",    locked: false },
    { id: "music",   label: "Our Song", locked: false },
    { id: "game",    label: "Game",     locked: false },
    { id: "gallery", label: "Gallery",  locked: true },
    { id: "bouquet", label: "Bouquet",  locked: true },
    { id: "future",  label: "Future",   locked: true },
    { id: "cakes",   label: "Bakery",   locked: true },
    { id: "closing", label: "The End",  locked: true },
  ],
};
