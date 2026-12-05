import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Declarative scroll reveals for a section. Mark up elements with:
 *   data-split     headline → line-masked text reveal
 *   data-reveal    block → fade/slide up (batched + staggered)
 *   data-line      hairline → draws in left to right
 * Nothing is hidden unless motion is allowed, so reduced-motion users (and
 * anyone whose JS fails) see the content as normal.
 */
export function useReveals(
  scope: RefObject<HTMLElement | null>,
  dependencies: unknown[] = [],
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: "power4.out",
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        root.querySelectorAll<HTMLElement>("[data-line]").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });

        const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
        if (items.length) {
          gsap.set(items, { y: 36, opacity: 0 });
          ScrollTrigger.batch(items, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.09,
                overwrite: true,
              }),
          });
        }
      });

      return () => mm.revert();
    },
    { scope, dependencies, revertOnUpdate: true },
  );
}
