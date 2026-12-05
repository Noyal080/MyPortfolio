import { useRef } from "react";
import { useReveals } from "@/hooks/useReveals";
import SectionLabel from "@/components/SectionLabel";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  useReveals(root);

  return (
    <section
      id="skills"
      ref={root}
      aria-labelledby="skills-title"
      className="px-5 py-28 md:px-10 md:py-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="02">Skills</SectionLabel>
        <h2
          id="skills-title"
          data-split
          className="mb-16 max-w-[14ch] text-balance font-display text-[clamp(2.75rem,8vw,8rem)] leading-[0.98] md:mb-28"
        >
          The tools I build with
        </h2>

        <div className="skills-list">
          {skillGroups.map((group, i) => (
            <div key={group.category} className="relative py-8 md:py-10">
              <span data-line className="absolute inset-x-0 top-0 h-px bg-line" />
              <div data-reveal className="grid gap-4 md:grid-cols-12 md:gap-8">
                <h3 className="label md:col-span-3">
                  <span className="mr-3 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-x-8 gap-y-1 font-display text-[clamp(1.6rem,3.1vw,3rem)] leading-[1.15] md:col-span-9">
                  {group.skills.map((skill) => (
                    <li key={skill} className="skill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <span data-line className="block h-px w-full bg-line" />
        </div>
      </div>
    </section>
  );
}
