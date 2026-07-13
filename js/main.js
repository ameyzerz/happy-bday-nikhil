/**
 * ============================================================================
 *  MAIN.JS — interaction logic for the birthday scrapbook site.
 *  You shouldn't need to edit this file to change content — see content.js.
 * ============================================================================
 */
// CONTENT comes from content.js, loaded as a plain script right before this
// one (see index.html) — no bundler/module system, so this file can be
// opened directly (double-click index.html) with no local server needed.

document.title = CONTENT.meta.title;

/* ---------------------------------------------------------------------------
   Password gate — see CONTENT.passwordGate in content.js. Plain client-side
   check (view-source would reveal the password) — a simple front door for a
   birthday gift, not real security.
--------------------------------------------------------------------------- */
(function initPasswordGate() {
  const gate = document.getElementById("passwordGate");
  const input = document.getElementById("passwordInput");
  const error = document.getElementById("passwordError");

  function tryUnlock() {
    if (input.value === CONTENT.passwordGate.password) {
      gate.classList.add("is-unlocked");
      document.body.style.overflow = "";
      return;
    }
    error.textContent = "ACCESS DENIED";
    error.classList.add("is-shown");
    input.value = "";
  }

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    tryUnlock();
  });

  document.body.style.overflow = "hidden";
  input.focus();
})();

/* ---------------------------------------------------------------------------
   Modal open / close (shared by all four mini pages)
--------------------------------------------------------------------------- */
let lastFocused = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  lastFocused = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = modal.querySelector(".modal__close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.open));
});

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.closest(".modal")));
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const openPanel = document.querySelector(".modal.is-open");
  if (openPanel) closeModal(openPanel);
});

/* ---------------------------------------------------------------------------
   Mini page 1: Spotify player
--------------------------------------------------------------------------- */
(function initSpotify() {
  const iframe = document.getElementById("spotifyIframe");
  const url = CONTENT.spotify.embedUrl;
  if (url && url.startsWith("http")) {
    iframe.src = url;
  } else {
    // No real embed URL yet — swap the iframe for a visible placeholder
    // instead of letting the browser fail to load a bracketed string.
    const placeholder = document.createElement("p");
    placeholder.style.color = "#F5EDE1";
    placeholder.style.fontFamily = "var(--font-body)";
    placeholder.style.fontSize = "0.85em";
    placeholder.style.textAlign = "center";
    placeholder.style.padding = "2em 1em";
    placeholder.style.margin = "0";
    placeholder.textContent = url;
    iframe.replaceWith(placeholder);
  }
  const cassetteImg = document.getElementById("cassetteImg");
  withImageFallback(cassetteImg, CONTENT.spotify.image, "[CASSETTE — assets/img/cassette.png]");
})();

/* ---------------------------------------------------------------------------
   Shared helper: swap a broken/missing image for a clearly labeled
   placeholder box instead of letting the browser show a broken-image icon.
   Used everywhere real photos/cutouts haven't been dropped in yet.
--------------------------------------------------------------------------- */
function withImageFallback(imgEl, src, label) {
  imgEl.alt = label;
  imgEl.addEventListener(
    "error",
    () => {
      const placeholder = document.createElement("div");
      placeholder.className = "img-placeholder";
      placeholder.textContent = label;
      imgEl.replaceWith(placeholder);
    },
    { once: true }
  );
  imgEl.src = src;
}

/* ---------------------------------------------------------------------------
   Background collage — see CONTENT.background in content.js
--------------------------------------------------------------------------- */
(function initBackground() {
  const page = document.getElementById("scrapbookPage");
  const src = CONTENT.background.image;
  const probe = new Image();
  probe.onload = () => {
    page.style.backgroundImage = `url("${src}")`;
  };
  probe.onerror = () => {
    page.classList.add("bg-missing");
  };
  probe.src = src;
})();

/* ---------------------------------------------------------------------------
   Flower cluster — three independently-clickable flower cutouts, each one a
   different "future": clicking a flower opens its full-screen future photo
   (modal-flower-future), bordered in that flower's frameColor. See
   CONTENT.flowers in content.js.
--------------------------------------------------------------------------- */
(function initFlowers() {
  const cluster = document.getElementById("flowerCluster");
  const futureFrame = document.getElementById("futureImageFrame");

  CONTENT.flowers.forEach((flower, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sticker flower-sticker flower-sticker--${i + 1}`;
    btn.style.setProperty("--rot", `${flower.rotate || 0}deg`);
    btn.setAttribute("aria-label", `Open flower ${i + 1}: future ${i + 1}`);

    const img = document.createElement("img");
    withImageFallback(img, flower.image, `[FLOWER ${i + 1} — assets/img/flower-${i + 1}.png]`);
    btn.appendChild(img);

    btn.addEventListener("click", () => {
      // Rebuild the image slot fresh each time in case a previous future's
      // photo errored into a placeholder box.
      futureFrame.querySelector(".future-image-img, .img-placeholder").remove();
      const freshImg = document.createElement("img");
      freshImg.className = "future-image-img";
      freshImg.id = "futureImageImg";
      freshImg.style.setProperty("--frame-color", flower.frameColor || "var(--navy)");
      futureFrame.appendChild(freshImg);
      withImageFallback(freshImg, flower.futureImage, `[FUTURE ${i + 1} — assets/img/future-${i + 1}.jpg]`);
      openModal("modal-flower-future");
    });

    cluster.appendChild(btn);
  });
})();

/* ---------------------------------------------------------------------------
   Sealed letter — see CONTENT.envelopeLetter in content.js
--------------------------------------------------------------------------- */
// Small celebratory burst using canvas-confetti (loaded via CDN in
// index.html — see the <script> tag before content.js). Confetti-only
// colors, picked separately from the rest of the site's palette.
function fireConfetti() {
  if (typeof window.confetti !== "function") return;
  window.confetti({
    particleCount: 90,
    spread: 70,
    startVelocity: 38,
    origin: { y: 0.6 },
    colors: ["#D1B284", "#E0B8C0", "#BDDACA"],
  });
}

(function initEnvelopeLetter() {
  const btn = document.getElementById("envelopeLetterBtn");
  const img = document.getElementById("envelopeImg");
  withImageFallback(img, CONTENT.envelopeLetter.image, "[ENVELOPE — assets/img/envelope-red.png]");
  document.getElementById("letterText").textContent = CONTENT.envelopeLetter.text;
  btn.addEventListener("click", () => {
    fireConfetti();
    openModal("modal-letter");
  });
})();

/* ---------------------------------------------------------------------------
   Film roll -> the museum — see CONTENT.filmRoll in content.js
--------------------------------------------------------------------------- */
(function initFilmRoll() {
  const img = document.getElementById("filmRollImg");
  withImageFallback(img, CONTENT.filmRoll.image, "[FILM ROLL — assets/img/film-roll.png]");
})();

/* ---------------------------------------------------------------------------
   Mini page: the museum — a hotspot over each major painting opens that
   painting's photo (modal-painting-photo). See CONTENT.museum in content.js.
--------------------------------------------------------------------------- */
(function initMuseum() {
  const frame = document.getElementById("museumFrame");
  const museumImg = document.getElementById("museumImg");
  const paintingImageFrame = document.getElementById("paintingImageFrame");

  withImageFallback(museumImg, CONTENT.museum.image, "[MUSEUM — assets/img/museum.png]");

  CONTENT.museum.paintings.forEach((painting, i) => {
    const hotspot = document.createElement("button");
    hotspot.type = "button";
    hotspot.className = "painting-hotspot";
    hotspot.style.top = painting.top;
    hotspot.style.left = painting.left;
    hotspot.style.width = painting.width;
    hotspot.style.height = painting.height;
    hotspot.setAttribute("aria-label", `Open painting ${i + 1}`);

    hotspot.addEventListener("click", () => {
      // Rebuild the image slot fresh each time in case a previous painting's
      // photo errored into a placeholder box.
      paintingImageFrame.querySelector(".future-image-img, .img-placeholder").remove();
      const freshImg = document.createElement("img");
      freshImg.className = "future-image-img";
      freshImg.id = "paintingPhotoImg";
      freshImg.style.setProperty("--frame-color", "var(--gold)");
      paintingImageFrame.appendChild(freshImg);
      withImageFallback(freshImg, painting.photo, `[PHOTO FOR PAINTING ${i + 1} — assets/img/museum-photo-${i + 1}.jpg]`);
      closeModal(document.getElementById("modal-museum"));
      openModal("modal-painting-photo");
    });

    frame.appendChild(hotspot);
  });

  // The painting-photo viewer's back control returns to the museum instead
  // of closing straight to the main scene (it isn't a plain [data-close]).
  function backToMuseum() {
    closeModal(document.getElementById("modal-painting-photo"));
    openModal("modal-museum");
  }
  document.getElementById("paintingBackBtn").addEventListener("click", backToMuseum);
  document.getElementById("paintingBackdrop").addEventListener("click", backToMuseum);
})();
