import type { MouseEvent } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** Smooth-scroll to a section by id, then move focus there for keyboard/AT users. */
export function scrollToId(id: string, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const duration = instant || prefersReducedMotion() ? 0 : 1.1;

  gsap.to(window, {
    duration,
    ease: "power3.inOut",
    scrollTo: { y: id === "top" ? 0 : el, autoKill: true },
    overwrite: true,
    onComplete: () => {
      const url = id === "top" ? window.location.pathname : `#${id}`;
      window.history.replaceState(null, "", url);
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    },
  });
}

/**
 * Click handler for in-page anchors. Plain left-clicks scroll with GSAP;
 * modified clicks (new tab etc.) and no-JS keep native behaviour.
 */
export function onAnchorClick(
  e: MouseEvent<HTMLAnchorElement>,
  id: string,
  after?: () => void,
) {
  if (e.defaultPrevented || e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  after?.();
  scrollToId(id);
}
