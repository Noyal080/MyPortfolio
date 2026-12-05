import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { useReveals } from "@/hooks/useReveals";
import SectionLabel from "@/components/SectionLabel";
import { capabilities, profile } from "@/data/profile";
import { jobs } from "@/data/experience";
import { projects } from "@/data/projects";

const facts = [
  { value: profile.years, label: "Years building production web apps" },
  { value: String(jobs.length), label: "Product teams" },
  { value: String(projects.length), label: "Projects & packages shipped" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  const statement = useRef<HTMLParagraphElement>(null);
  useReveals(root);

  // The statement lights up word by word as you scroll through it.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!statement.current) return;
        SplitText.create(statement.current, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.12,
                scrollTrigger: {
                  trigger: statement.current,
                  start: "top 82%",
                  end: "bottom 55%",
                  scrub: true,
                },
              },
            ),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      aria-labelledby="about-title"
      className="px-5 py-28 md:px-10 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="01">About</SectionLabel>
        <h2 id="about-title" className="sr-only">
          About me
        </h2>

        <p
          ref={statement}
          className="max-w-[22ch] font-display text-[clamp(2rem,5.4vw,5.5rem)] leading-[1.08] sm:max-w-[26ch] lg:max-w-[30ch]"
        >
          {profile.statement}
        </p>

        <dl className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-3 md:mt-32">
          {facts.map((f) => (
            <div key={f.label} data-reveal className="flex flex-col">
              <dt className="label order-2">{f.label}</dt>
              <dd className="order-1 mb-2 font-display text-7xl leading-none md:text-8xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-3 md:gap-8">
          {capabilities.map((c, i) => (
            <article key={c.title} data-reveal className="border-t border-line pt-6">
              <p className="label mb-4 text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 font-display text-3xl leading-tight md:text-4xl">
                {c.title}
              </h3>
              <p className="text-muted">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
