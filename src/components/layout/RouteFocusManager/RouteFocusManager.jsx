import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function focusMain() {
  const main = document.getElementById("main");
  if (!main) return false;

  if (!main.hasAttribute("tabindex")) {
    main.setAttribute("tabindex", "-1");
  }
  // preventScroll: focusing a tall landmark otherwise makes the browser
  // auto-scroll it into view, fighting the explicit window.scrollTo(0, 0)
  // calls below.
  main.focus({ preventScroll: true });

  // The browser's scroll-anchoring feature can silently re-adjust
  // scrollTop to compensate for the layout shift as the new page's
  // content mounts, undoing an earlier scrollTo(0, 0). Re-assert it here,
  // once the new content has actually settled.
  // The site-wide `scroll-behavior: smooth` (for in-page anchor links)
  // would otherwise turn this reset into a ~700ms animated scroll —
  // force an instant jump for route changes specifically.
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  return true;
}

function RouteFocusManager() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // The site-wide `scroll-behavior: smooth` (for in-page anchor links)
  // would otherwise turn this reset into a ~700ms animated scroll —
  // force an instant jump for route changes specifically.
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // The route's content is lazy-loaded behind Suspense, so #main may not
    // exist in the DOM yet at the instant the pathname changes. Wait for it.
    if (focusMain()) return;

    const observer = new MutationObserver(() => {
      if (focusMain()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export default RouteFocusManager;
