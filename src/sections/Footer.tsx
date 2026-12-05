import { ArrowUp } from "lucide-react";
import { onAnchorClick } from "@/lib/scroll";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-6 text-sm">
        <p className="text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>

        <ul className="flex items-center gap-6">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="link-underline">
              Email
            </a>
          </li>
        </ul>

        <a
          href="#top"
          onClick={(e) => onAnchorClick(e, "top")}
          className="group flex items-center gap-2 transition-colors hover:text-accent"
        >
          Back to top
          <ArrowUp
            className="size-4 transition-transform duration-300 group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
