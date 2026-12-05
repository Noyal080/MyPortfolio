import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK, MOTION_DESKTOP } from "@/lib/gsap";
import { onAnchorClick } from "@/lib/scroll";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/data/profile";

function useLocalTime(timeZone: string) {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 20_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const time = useLocalTime(profile.timeZone);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // Entrance timeline: built paused, played when the preloader hands over.
      mm.add(MOTION_OK, () => {
        gsap.set(q("[data-hero-line]"), { yPercent: 115 });
        gsap.set(q("[data-hero-fade]"), { y: 28, autoAlpha: 0 });
        gsap.set(q("[data-hero-image]"), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(q("[data-hero-img-inner]"), { scale: 1.3 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
        tl.to(q("[data-hero-line]"), { yPercent: 0, duration: 1.3, stagger: 0.12 })
          .to(
            q("[data-hero-image]"),
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
            0.1,
          )
          .to(q("[data-hero-img-inner]"), { scale: 1, duration: 1.8, ease: "power3.out" }, 0.1)
          .to(
            q("[data-hero-fade]"),
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 },
            0.65,
          );
        intro.current = tl;
        return () => {
          intro.current = null;
        };
      });

      // Restrained parallax, desktop only.
      mm.add(MOTION_DESKTOP, () => {
        const scrub = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.fromTo(
          q("[data-hero-img-inner]"),
          { yPercent: -5 },
          { yPercent: 5, ease: "none", scrollTrigger: scrub },
        );
        gsap.to(q("[data-hero-name='0']"), { xPercent: -4, ease: "none", scrollTrigger: scrub });
        gsap.to(q("[data-hero-name='1']"), { xPercent: 4, ease: "none", scrollTrigger: scrub });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col px-5 pt-28 pb-10 md:px-10 lg:px-16 lg:pt-32"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col">
        <div
          data-hero-fade
          className="label mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:mb-12"
        >
          <span>{profile.title}</span>
          <span>
            {profile.location} · {time} NPT
          </span>
        </div>

        <div className="grid flex-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-8">
            <h1 className="font-display text-[clamp(3.75rem,24vw,9rem)] leading-[0.88] tracking-[-0.02em] lg:text-[clamp(6rem,13.5vw,17rem)]">
              {[profile.firstName, profile.lastName].map((word, i) => (
                <span key={word} data-hero-name={i} className="block overflow-hidden pb-[0.1em]">
                  <span data-hero-line className="block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <div className="mt-10 grid gap-8 lg:mt-0 lg:grid-cols-8">
              <p
                data-hero-fade
                className="max-w-xl text-lg leading-relaxed text-muted md:text-xl lg:col-span-5"
              >
                {profile.intro}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-3 lg:justify-end">
                <div data-hero-fade>
                  <Magnetic>
                    <a
                      href="#work"
                      onClick={(e) => onAnchorClick(e, "work")}
                      className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                    >
                      View selected work
                      <ArrowDown
                        className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                </div>
                <div data-hero-fade>
                  <a
                    href="#contact"
                    onClick={(e) => onAnchorClick(e, "contact")}
                    className="link-underline inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium"
                  >
                    Get in touch
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div
              data-hero-image
              className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-fg/5 lg:mx-0 lg:ml-auto lg:aspect-auto lg:h-[calc(100svh-15rem)] lg:min-h-[26rem] lg:max-w-[28rem]"
            >
              <picture>
                <source srcSet="/me.webp" type="image/webp" />
                <img
                  data-hero-img-inner
                  src="/me.jpg"
                  alt={`Portrait of ${profile.name}`}
                  width={519}
                  height={925}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute -top-[7%] left-0 h-[114%] w-full object-cover object-top"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
