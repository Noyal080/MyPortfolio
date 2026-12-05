import { useRef } from "react";
import { gsap, useGSAP, MOTION_FINE } from "@/lib/gsap";

/**
 * A follower ring layered over the native cursor (the real cursor is never
 * hidden). Grows over links/buttons and shows a label where an element sets
 * data-cursor="Label". Mounted only for fine pointers with motion enabled.
 */
export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_FINE, () => {
        const w = wrap.current;
        const r = ring.current;
        const l = label.current;
        if (!w || !r || !l) return;

        gsap.set(w, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
        const x = gsap.quickTo(w, "x", { duration: 0.4, ease: "power3" });
        const y = gsap.quickTo(w, "y", { duration: 0.4, ease: "power3" });
        let visible = false;

        const onMove = (e: PointerEvent) => {
          if (!visible) {
            visible = true;
            gsap.set(w, { x: e.clientX, y: e.clientY });
            gsap.to(w, { autoAlpha: 1, duration: 0.3 });
          }
          x(e.clientX);
          y(e.clientY);
        };

        const onOver = (e: PointerEvent) => {
          const target = (e.target as Element | null)?.closest<HTMLElement>(
            "[data-cursor], a, button, input, textarea",
          );
          const text = target?.dataset.cursor ?? "";
          l.textContent = text;
          gsap.to(r, {
            scale: text ? 5 : target ? 2.4 : 1,
            backgroundColor: text ? "var(--accent)" : "transparent",
            borderColor: text ? "var(--accent)" : "var(--fg)",
            duration: 0.35,
            ease: "power3.out",
            overwrite: true,
          });
          gsap.to(l, { autoAlpha: text ? 1 : 0, duration: 0.2, overwrite: true });
        };

        const onLeaveDoc = () => {
          visible = false;
          gsap.to(w, { autoAlpha: 0, duration: 0.2 });
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerover", onOver, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeaveDoc);
        return () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerover", onOver);
          document.documentElement.removeEventListener("pointerleave", onLeaveDoc);
        };
      });

      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 invisible"
    >
      <div ref={ring} className="size-4 rounded-full border border-fg" />
      <span
        ref={label}
        className="absolute inset-0 grid place-items-center font-mono text-[0.65rem] font-medium uppercase tracking-wider text-accent-ink opacity-0"
      />
    </div>
  );
}
