/**
 * Thin wrapper around the global `confetti` (canvas-confetti, loaded via CDN
 * in index.html). Keeps call sites readable and gives us one place to tune
 * "moments" as the site grows.
 */

function fire(opts) {
  if (typeof window.confetti !== "function") return;
  window.confetti(opts);
}

export const Confetti = {
  /** Small celebratory pop — used for level-ups. */
  burst() {
    fire({
      particleCount: 90,
      spread: 65,
      startVelocity: 38,
      origin: { y: 0.65 },
      colors: ["#ff8fa3", "#ffd166", "#f7b2bd", "#fff3b0", "#ffffff"],
    });
  },

  /** Big two-sided cannon burst — used for the hero start + finale. */
  fireworks() {
    const end = Date.now() + 900;
    const colors = ["#ff8fa3", "#ffd166", "#f7b2bd", "#fff3b0"];

    (function frame() {
      fire({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      fire({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  },

  /** Gentle single-origin pop from the center-top, for the closing section. */
  finale() {
    fire({
      particleCount: 160,
      spread: 100,
      startVelocity: 45,
      origin: { y: 0.4 },
      colors: ["#ff8fa3", "#ffd166", "#f7b2bd", "#fff3b0", "#ffffff"],
    });
  },
};
