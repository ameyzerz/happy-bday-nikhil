/**
 * Spotify embed. Converts a normal share link (playlist/track/album) into
 * the embed iframe URL — just paste a share link into content.js, no need
 * to hand-craft embed URLs.
 */
import { CONTENT } from "../content.js";

function toEmbedUrl(shareUrl) {
  try {
    const url = new URL(shareUrl);
    const [, type, id] = url.pathname.split("/"); // "", "playlist", "ID"
    if (!type || !id) return null;
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

export function initMusic() {
  const wrap = document.getElementById("spotifyEmbedWrap");
  const caption = document.getElementById("musicCaption");
  if (!wrap) return;

  const embedUrl = toEmbedUrl(CONTENT.music.playlistUrl);
  if (caption) caption.textContent = CONTENT.music.caption;

  if (!embedUrl) {
    wrap.innerHTML = `<p class="music-fallback">Add a Spotify playlist link in content.js to embed the player here.</p>`;
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.width = "100%";
  iframe.height = "352";
  iframe.style.borderRadius = "16px";
  iframe.style.border = "0";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.loading = "lazy";
  iframe.title = "Spotify playlist";
  wrap.appendChild(iframe);
}
