import { useEffect, useRef, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, prefersReducedMotion } from "@/lib/gsap";
import { onAnchorClick } from "@/lib/scroll";
import { useTheme } from "@/hooks/useTheme";
import { NNLogo } from "@/components/Logo";
import { profile } from "@/data/profile";

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export default function Navbar({ ready }: { ready: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const header = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  openRef.current = open;

  /* ---- Entrance + scroll-aware behaviour (active section, hide on scroll down) ---- */
  useGSAP(
    () => {
      const el = header.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      // Hidden until the intro hands over (only when motion is allowed).
      mm.add(MOTION_OK, () => {
        gsap.set(el, { yPercent: -100 });
      });

      // Active section tracking works regardless of motion preference.
      // Elements are passed directly: string selectors are scoped to the header here.
      const triggers = NAV.flatMap(({ id }) => {
        const section = document.getElementById(id);
        return section ? [{ id, section }] : [];
      }).map(({ id, section }) =>
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive) setActive(id);
            else setActive((cur) => (cur === id ? "" : cur));
          },
        }),
      );

      let hidden = false;
      const setHidden = (value: boolean) => {
        if (hidden === value) return;
        hidden = value;
        gsap.to(el, {
          yPercent: value ? -110 : 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
        });
      };
      const bar = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setScrolled(y > 24);
          if (openRef.current || prefersReducedMotion()) return;
          setHidden(self.direction === 1 && y > 500);
        },
      });
      // Never leave keyboard focus inside a hidden header.
      const onFocusIn = () => setHidden(false);
      el.addEventListener("focusin", onFocusIn);

      return () => {
        mm.revert();
        triggers.forEach((t) => t.kill());
        bar.kill();
        el.removeEventListener("focusin", onFocusIn);
      };
    },
    { scope: header },
  );

  useEffect(() => {
    if (!ready) return;
    gsap.to(header.current, {
      yPercent: 0,
      duration: prefersReducedMotion() ? 0 : 0.9,
      ease: "power3.out",
      delay: 0.2,
    });
  }, [ready]);

  /* ---- Sliding underline under the active desktop link ---- */
  useGSAP(
    () => {
      const move = (instant = false) => {
        const link = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
        if (!link || !indicator.current) {
          gsap.to(indicator.current, { opacity: 0, duration: 0.25 });
          return;
        }
        gsap.to(indicator.current, {
          x: link.offsetLeft,
          width: link.offsetWidth,
          opacity: 1,
          duration: instant || prefersReducedMotion() ? 0 : 0.5,
          ease: "power3.out",
          overwrite: true,
        });
      };
      move();
      const onResize = () => move(true);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    },
    { dependencies: [active], scope: list },
  );

  /* ---- Mobile menu ---- */
  useGSAP(
    () => {
      const panel = menu.current;
      if (!panel) return;
      const dur = prefersReducedMotion() ? 0 : 1;
      const items = panel.querySelectorAll("[data-menu-item]");

      if (open) {
        gsap.to(panel, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.7 * dur,
          ease: "power4.inOut",
          overwrite: true,
        });
        gsap.fromTo(
          items,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8 * dur, ease: "power4.out", stagger: 0.07, delay: 0.25 * dur },
        );
      } else {
        gsap.to(panel, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.5 * dur,
          ease: "power3.inOut",
          overwrite: true,
        });
      }
    },
    { dependencies: [open], scope: menu },
  );

  // Lock page scroll and allow Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Leave the mobile layout → close the menu.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "border-b border-line bg-bg/90 backdrop-blur-sm"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-16"
        >
          <a
            href="#top"
            onClick={(e) => onAnchorClick(e, "top", () => setOpen(false))}
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — back to top`}
          >
            <NNLogo className="transition-transform duration-500 group-hover:rotate-[360deg]" />
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              {profile.name}
            </span>
          </a>

          <div className="flex items-center gap-1 md:gap-8">
            <ul ref={list} className="relative hidden items-center gap-8 md:flex">
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    data-id={id}
                    aria-current={active === id ? "true" : undefined}
                    onClick={(e) => onAnchorClick(e, id)}
                    className={`link-underline py-2 text-sm transition-colors ${
                      active === id ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <span
                ref={indicator}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-0 h-[2px] w-0 bg-accent opacity-0"
              />
            </ul>

            <a
              href={profile.cv}
              download="Noyal_Nakarmi_CV.pdf"
              className="hidden items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-fg md:flex"
            >
              <Download className="size-3.5" aria-hidden="true" />
              CV
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-fg/10"
            >
              {theme === "dark" ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-fg/10 md:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menu}
        inert={!open}
        aria-hidden={!open}
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-5 pt-24 pb-8 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {NAV.map(({ id, label }, i) => (
            <li key={id} className="overflow-hidden">
              <a
                href={`#${id}`}
                data-menu-item
                onClick={(e) => onAnchorClick(e, id, () => setOpen(false))}
                className="flex items-baseline gap-4 py-2 font-display text-[clamp(2.75rem,13vw,4.5rem)] leading-[1.05]"
              >
                <span className="label w-6">{String(i + 1).padStart(2, "0")}</span>
                <span className={active === id ? "text-accent" : ""}>{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-line pt-6">
          <a href={`mailto:${profile.email}`} className="text-sm">
            {profile.email}
          </a>
          <a
            href={profile.cv}
            download="Noyal_Nakarmi_CV.pdf"
            className="flex items-center gap-2 text-sm"
          >
            <Download className="size-4" aria-hidden="true" />
            CV
          </a>
        </div>
      </div>
    </>
  );
}
