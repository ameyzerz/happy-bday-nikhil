/**
 * Generic lock/unlock behavior for any <section data-lock-id="...">.
 * Locked sections show a blurred teaser + lock overlay; unlocking removes
 * it with a little reveal animation and (optionally) fires a toast.
 */
import { Journey } from "./state.js";
import { showUnlockToast } from "./nav.js";

export function initLockedSections() {
  const sections = document.querySelectorAll("[data-lock-id]");
  const known = new Set();

  const render = () => {
    sections.forEach((section) => {
      const id = section.dataset.lockId;
      const unlocked = Journey.isUnlocked(id);
      const wasLocked = section.classList.contains("is-locked");

      section.classList.toggle("is-locked", !unlocked);

      if (unlocked && wasLocked && known.has(id)) {
        section.classList.add("just-unlocked");
        setTimeout(() => section.classList.remove("just-unlocked"), 900);
        const meta = Journey.sections.find((s) => s.id === id);
        if (meta) showUnlockToast(meta);
      }
      known.add(id);
    });
  };

  Journey.subscribe(render);
}
