/**
 * Progress bar + dot nav. Renders once, then re-renders reactively whenever
 * Journey state changes (sections unlocking, journey starting).
 */
import { Journey } from "./state.js";

export function initNav() {
  const track = document.querySelector(".progress-track");
  const fill = document.querySelector(".progress-fill");
  const dotsWrap = document.querySelector(".progress-dots");
  const nav = document.querySelector(".progress-nav");

  if (!track || !fill || !dotsWrap || !nav) return;

  // Build dots once
  Journey.sections.forEach((section) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "progress-dot";
    dot.dataset.sectionId = section.id;
    dot.setAttribute("aria-label", section.label);
    dot.innerHTML = `<span class="progress-dot-tooltip">${section.label}</span>`;
    dot.addEventListener("click", () => {
      if (!Journey.isUnlocked(section.id)) {
        dot.classList.add("shake");
        setTimeout(() => dot.classList.remove("shake"), 420);
        return;
      }
      document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
    });
    dotsWrap.appendChild(dot);
  });

  const render = (state) => {
    fill.style.width = `${Journey.progressPercent}%`;
    nav.classList.toggle("is-visible", Journey.started);

    dotsWrap.querySelectorAll(".progress-dot").forEach((dot) => {
      const unlocked = Journey.isUnlocked(dot.dataset.sectionId);
      dot.classList.toggle("is-locked", !unlocked);
      dot.classList.toggle("is-unlocked", unlocked);
    });
  };

  Journey.subscribe(render);

  // Highlight the dot for whichever unlocked section is currently in view
  const sectionEls = Journey.sections
    .map((s) => document.getElementById(s.id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dotsWrap.querySelectorAll(".progress-dot").forEach((dot) => {
            dot.classList.toggle("is-active", dot.dataset.sectionId === entry.target.id);
          });
        }
      });
    },
    { threshold: 0.5 }
  );
  sectionEls.forEach((el) => observer.observe(el));
}

/** Small "New section unlocked!" toast with a jump link. */
export function showUnlockToast(section) {
  const container = document.querySelector(".toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="toast-icon">✨</span>
    <span class="toast-text"><strong>${section.label}</strong> unlocked!</span>
    <button type="button" class="toast-link">Take me there</button>
  `;
  toast.querySelector(".toast-link").addEventListener("click", () => {
    document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
    dismiss();
  });

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("is-visible"));

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 400);
  };

  setTimeout(dismiss, 5000);
}
