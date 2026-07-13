/**
 * Hero entrance: envelope-opening animation + typed headline, then a start
 * button that kicks off the whole journey (unlocks nav, starts "music",
 * fires confetti, scrolls down).
 */
import { CONTENT } from "../content.js";
import { Journey } from "./state.js";
import { Confetti } from "./confetti-helper.js";

function typeText(el, text, speed = 42) {
  el.textContent = "";
  el.classList.add("is-typing");
  let i = 0;
  return new Promise((resolve) => {
    const tick = () => {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i += 1;
        setTimeout(tick, speed);
      } else {
        el.classList.remove("is-typing");
        resolve();
      }
    };
    tick();
  });
}

function spawnFloatingBits(container) {
  if (!container) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const glyphs = ["💛", "✨", "🌸", "💌"];
  const count = window.innerWidth < 600 ? 10 : 18;

  for (let i = 0; i < count; i += 1) {
    const bit = document.createElement("span");
    bit.className = "floating-bit";
    bit.textContent = glyphs[i % glyphs.length];
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    bit.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
    bit.style.setProperty("--delay", `${Math.random() * 10}s`);
    bit.style.fontSize = `${14 + Math.random() * 16}px`;
    container.appendChild(bit);
  }
}

export function initHero() {
  const envelope = document.getElementById("envelope");
  const headlineEl = document.getElementById("heroHeadline");
  const sublineEl = document.getElementById("heroSubline");
  const startBtn = document.getElementById("startBtn");
  const floatingBg = document.querySelector(".floating-bg");
  const heroSection = document.getElementById("hero");

  spawnFloatingBits(floatingBg);

  if (headlineEl) headlineEl.textContent = "";
  if (sublineEl) sublineEl.style.opacity = "0";
  if (startBtn) startBtn.style.opacity = "0";

  // Entrance sequence: flap opens -> letter slides up -> headline types ->
  // subline + button fade in. Runs automatically, no interaction required.
  const sequence = async () => {
    await wait(500);
    envelope?.classList.add("is-open");
    await wait(750);
    envelope?.classList.add("letter-out");
    await wait(650);
    if (headlineEl) await typeText(headlineEl, CONTENT.meta.heroHeadline);
    if (sublineEl) {
      sublineEl.textContent = CONTENT.meta.heroSubline;
      sublineEl.style.opacity = "1";
      sublineEl.classList.add("fade-in-up");
    }
    await wait(350);
    if (startBtn) {
      startBtn.textContent = CONTENT.meta.startButtonLabel;
      startBtn.style.opacity = "1";
      startBtn.classList.add("fade-in-up");
    }
  };

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  sequence();

  startBtn?.addEventListener("click", () => {
    if (Journey.started) return;
    Journey.start();
    Confetti.fireworks();
    heroSection?.classList.add("journey-started");
    window.dispatchEvent(new CustomEvent("journey:start"));

    setTimeout(() => {
      document.getElementById("music")?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  });
}
