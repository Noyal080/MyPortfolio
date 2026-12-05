import { useRef } from "react";
import { Download } from "lucide-react";
import { useReveals } from "@/hooks/useReveals";
import SectionLabel from "@/components/SectionLabel";
import { education, jobs } from "@/data/experience";
import { profile } from "@/data/profile";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);

  return (
    <section
      id="experience"
      ref={root}
      aria-labelledby="experience-title"
      className="px-5 py-28 md:px-10 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="03">Experience</SectionLabel>
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-28">
          <h2
            id="experience-title"
            data-split
            className="max-w-[16ch] text-balance font-display text-[clamp(2.75rem,8vw,8rem)] leading-[0.98]"
          >
            Where I've worked
          </h2>
          <a
            data-reveal
            href={profile.cv}
            download="Noyal_Nakarmi_CV.pdf"
            className="link-underline inline-flex items-center gap-2 text-sm font-medium"
          >
            <Download className="size-4" aria-hidden="true" />
            Download full CV
          </a>
        </div>

        <ol>
          {jobs.map((job) => (
            <li key={job.company} className="relative py-12 md:py-16">
              <span data-line className="absolute inset-x-0 top-0 h-px bg-line" />
              <article data-reveal className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <header className="lg:col-span-3">
                  <p className="label mb-2 text-accent">{job.period}</p>
                  <p className="label">{job.location}</p>
                </header>

                <div className="lg:col-span-9">
                  <h3 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1]">
                    {job.role}
                  </h3>
                  <p className="mt-2 text-lg text-accent">{job.company}</p>
                  <p className="mt-6 max-w-2xl text-lg text-muted">{job.summary}</p>

                  <ul className="mt-8 max-w-3xl space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-4 text-[0.95rem] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-px w-4 shrink-0 bg-accent"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-8 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                    {job.tech.map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < job.tech.length - 1 && (
                          <span aria-hidden="true" className="ml-3 text-muted/40">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="relative mt-8 pt-12">
          <span data-line className="absolute inset-x-0 top-0 h-px bg-line" />
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h3 data-reveal className="label lg:col-span-3">
              Education
            </h3>
            <ul className="space-y-8 lg:col-span-9">
              {education.map((e) => (
                <li key={e.title} data-reveal className="grid gap-1 md:grid-cols-[10rem_1fr]">
                  <p className="label pt-1 text-accent">{e.period}</p>
                  <div>
                    <p className="font-display text-3xl leading-tight">{e.title}</p>
                    <p className="text-muted">
                      {e.institution} · {e.location}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
