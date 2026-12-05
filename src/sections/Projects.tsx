import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReveals } from "@/hooks/useReveals";
import SectionLabel from "@/components/SectionLabel";
import { linkLabel, projects } from "@/data/projects";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState("All");

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  // Re-run the reveals whenever the visible set changes, then re-measure the page.
  useReveals(root, [active]);
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [active]);

  return (
    <section
      id="work"
      ref={root}
      aria-labelledby="work-title"
      className="px-5 py-28 md:px-10 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="04">Selected work</SectionLabel>
        <h2
          id="work-title"
          data-split
          className="mb-10 max-w-[12ch] font-display text-[clamp(2.75rem,8vw,8rem)] leading-[0.98] md:mb-16"
        >
          Things I've built
        </h2>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-12 flex flex-wrap gap-2 md:mb-20"
          data-reveal
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active === c
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-fg hover:text-fg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ol aria-live="polite" className="border-b border-line">
          {visible.map((project, i) => (
            <li
              key={project.title}
              data-reveal
              className="project-row relative border-t border-line"
            >
              <div className="grid items-start gap-5 py-8 md:py-12 lg:grid-cols-12 lg:gap-8 lg:px-4">
                <span className="label lg:col-span-1 lg:pt-3">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="lg:col-span-5">
                  <p className="label mb-3 text-accent">{project.category}</p>
                  <h3 className="font-display text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[1.02]">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Visit"
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {/* The transform lives on this inner span so the stretched link's
                            containing block (the row) isn't shifted on hover. */}
                        <span className="project-title inline-block">{project.title}</span>
                        <span className="sr-only">
                          {" "}
                          — opens {linkLabel(project.link)} in a new tab
                        </span>
                      </a>
                    ) : (
                      <span className="project-title inline-block">{project.title}</span>
                    )}
                  </h3>
                  <p className="label mt-3">{project.role}</p>
                </div>

                <div className="lg:col-span-4">
                  <p className="max-w-xl text-muted">{project.description}</p>
                  {project.contribution && (
                    <p className="mt-3 max-w-xl text-[0.95rem]">{project.contribution}</p>
                  )}
                  <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                    {project.techStack.map((t, idx) => (
                      <span key={t}>
                        {t}
                        {idx < project.techStack.length - 1 && (
                          <span aria-hidden="true" className="ml-3 text-muted/40">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="flex items-center gap-2 lg:col-span-2 lg:justify-end lg:pt-3">
                  {project.link ? (
                    <span className="label flex items-center gap-1 whitespace-nowrap" aria-hidden="true">
                      {linkLabel(project.link)}
                      <ArrowUpRight className="size-4" />
                    </span>
                  ) : (
                    <span className="label">Private</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
