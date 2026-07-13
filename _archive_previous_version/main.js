import { CONTENT } from "./content.js";
import { initHero } from "./modules/hero.js";
import { initNav } from "./modules/nav.js";
import { initLockedSections } from "./modules/lock.js";
import { initMusic } from "./modules/music.js";

// Browsers restore scroll position on reload by default, which fights the
// hero entrance animation — always start at the top of the journey instead.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

// Module scripts are deferred by the browser and execute after the DOM is
// already parsed, so waiting on "DOMContentLoaded" here would race the event
// (it may already have fired). Just run init directly.
document.title = CONTENT.meta.title;
initNav();
initLockedSections();
initHero();
initMusic();
