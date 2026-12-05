import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once, here, for the whole app.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, SplitText);

// Mobile browser toolbars resize the viewport while scrolling; don't refresh for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, ScrollToPlugin, SplitText, useGSAP };

/** Media queries shared by every animation (used with gsap.matchMedia). */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
export const DESKTOP = "(min-width: 1024px)";
export const MOTION_DESKTOP = `${MOTION_OK} and ${DESKTOP}`;
export const MOTION_FINE = `${MOTION_OK} and ${FINE_POINTER}`;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
