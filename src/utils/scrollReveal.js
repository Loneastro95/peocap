/**
 * Lightweight, dependency-free scroll-reveal.
 *
 * Watches the page for elements matching REVEAL_SELECTOR and, the first
 * time each one enters the viewport, plays a fade/slide-in transition
 * (defined in styles/base/animations.css) by toggling a couple of
 * classes. Once the transition finishes the classes are removed again,
 * so revealed elements return to their original, untouched class list —
 * nothing here persists on the DOM long-term or fights existing hover/
 * focus styles.
 *
 * Re-scans automatically on route changes via a MutationObserver, since
 * pages are lazy-loaded and swap #main's contents after this runs.
 */

const REVEAL_SELECTOR = [
  ".section-head",
  ".split > *",
  ".grid > *",
  ".timeline > li",
  ".approach-grid > *",
  ".partners-strip",
  ".page-banner img",
  ".cta-band .container",
  ".terms-cta",
].join(",");

const CLEANUP_FALLBACK_MS = 900;

let intersectionObserver = null;
let started = false;

function getObserver() {
  if (intersectionObserver) return intersectionObserver;

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        intersectionObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
  );

  return intersectionObserver;
}

function revealElement(el) {
  el.classList.add("is-visible");

  const cleanup = () => {
    el.classList.remove("reveal-up", "reveal-fade", "is-visible");
    el.removeEventListener("transitionend", cleanup);
  };

  el.addEventListener("transitionend", cleanup);
  setTimeout(cleanup, CLEANUP_FALLBACK_MS);
}

function scan(root) {
  const observer = getObserver();
  root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.dataset.revealBound) return;
    el.dataset.revealBound = "true";
    el.classList.add("reveal-up");
    observer.observe(el);
  });
}

export function initScrollReveal() {
  if (started) return;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  started = true;

  scan(document);

  const mutationObserver = new MutationObserver(() => scan(document));
  mutationObserver.observe(document.body, { childList: true, subtree: true });
}
