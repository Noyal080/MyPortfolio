import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/data/profile";

const SEEN_KEY = "nn-intro-seen";
const MAX_WAIT_MS = 3500;

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * Intro overlay whose percentage is *real*: three things the page needs are
 * tracked (fonts, hero image, window load). It never waits more than 3.5s, is
 * skipped under reduced motion, and shows once per browser session.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [skip] = useState(() => prefersReducedMotion() || alreadySeen());
  const [gone, setGone] = useState(skip);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  // Skipped: tell the app straight away.
  useEffect(() => {
    if (skip) doneRef.current();
  }, [skip]);

  // Block scrolling while the overlay is up.
  useEffect(() => {
    if (skip || gone) return;
    document.documentElement.classList.add("is-loading");
    return () => document.documentElement.classList.remove("is-loading");
  }, [skip, gone]);

  useGSAP(
    () => {
      if (skip) return;
      let alive = true;
      let finished = false;
      const progress = { value: 0 };
      const startedAt = performance.now();
      const MIN_MS = 1100;

      const paint = () => {
        if (count.current)
          count.current.textContent = String(Math.round(progress.value)).padStart(3, "0");
        if (bar.current) gsap.set(bar.current, { scaleX: progress.value / 100 });
      };

      // Entrance of the name
      gsap.fromTo(
        "[data-pre-name]",
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: "power4.out", delay: 0.1 },
      );
      gsap.fromTo(
        "[data-pre-meta]",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.6, delay: 0.4 },
      );

      const finish = () => {
        if (finished || !alive) return;
        finished = true;
        const wait = Math.max(0, MIN_MS - (performance.now() - startedAt)) / 1000;

        gsap.to(progress, {
          value: 100,
          duration: 0.4,
          ease: "power2.out",
          onUpdate: paint,
        });

        const exit = gsap.timeline({
          delay: wait + 0.35,
          onComplete: () => {
            try {
              sessionStorage.setItem(SEEN_KEY, "1");
            } catch {
              /* ignore */
            }
            if (alive) setGone(true);
          },
        });
        exit
          .to("[data-pre-name]", { yPercent: -110, duration: 0.7, ease: "power3.in" })
          .to("[data-pre-meta]", { autoAlpha: 0, duration: 0.3 }, "<")
          .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.2")
          // Hand over to the hero while the panel is still lifting
          .add(() => doneRef.current(), "-=0.55");
      };

      let completed = 0;
      const tasks = [
        document.fonts?.ready ?? Promise.resolve(),
        new Promise<void>((resolve) => {
          const img = new Image();
          img.src = "/me.webp";
          if (img.decode) img.decode().then(() => resolve(), () => resolve());
          else {
            img.onload = img.onerror = () => resolve();
          }
        }),
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((resolve) =>
              window.addEventListener("load", () => resolve(), { once: true }),
            ),
      ];

      tasks.forEach((task) =>
        task.then(() => {
          if (!alive) return;
          completed += 1;
          gsap.to(progress, {
            value: (completed / tasks.length) * 100,
            duration: 0.6,
            ease: "power2.out",
            onUpdate: paint,
            overwrite: true,
            onComplete: () => completed === tasks.length && finish(),
          });
        }),
      );

      const failsafe = window.setTimeout(finish, MAX_WAIT_MS);
      return () => {
        alive = false;
        window.clearTimeout(failsafe);
      };
    },
    { scope: root, dependencies: [skip] },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-bg p-6 md:p-10"
    >
      <div
        data-pre-meta
        className="label flex items-center justify-between opacity-0"
      >
        <span>Portfolio</span>
        <span>{new Date().getFullYear()}</span>
      </div>

      <div className="overflow-hidden pb-[0.22em] -mb-[0.22em]">
        <p
          data-pre-name
          className="font-display text-[clamp(2.75rem,10vw,9rem)] leading-[1.05]"
        >
          {profile.name}
        </p>
      </div>

      <div data-pre-meta className="opacity-0">
        <div className="mb-3 flex items-end justify-between">
          <span className="label">{profile.title}</span>
          <span ref={count} className="font-mono text-sm tabular-nums">
            000
          </span>
        </div>
        <div className="h-px w-full bg-line">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </div>
  );
}
