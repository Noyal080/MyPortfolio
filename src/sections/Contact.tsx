import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { useReveals } from "@/hooks/useReveals";
import Magnetic from "@/components/Magnetic";
import SectionLabel from "@/components/SectionLabel";
import { profile } from "@/data/profile";
import {
  isContactBackendConfigured,
  mailtoHref,
  sendMessage,
  type ContactPayload,
} from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full border-b border-line bg-transparent py-3 text-base text-fg placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

const socials = [
  { label: "GitHub", href: profile.github, note: profile.githubHandle },
  { label: "LinkedIn", href: profile.linkedin, note: "Noyal Nakarmi" },
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  useReveals(root);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this in.
    if (data.get("website")) return;

    const payload: ContactPayload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!isContactBackendConfigured) {
      // No backend yet: hand the message to the visitor's mail app instead.
      window.location.href = mailtoHref(payload);
      return;
    }

    setStatus("sending");
    try {
      await sendMessage(payload);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      ref={root}
      aria-labelledby="contact-title"
      className="px-5 pt-28 pb-24 md:px-10 md:pt-44 lg:px-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="05">Contact</SectionLabel>
        <h2
          id="contact-title"
          data-split
          className="text-balance font-display text-[clamp(3rem,10.5vw,11rem)] leading-[0.95] tracking-[-0.02em]"
        >
          Have something to build? Let's talk.
        </h2>

        <div className="mt-16 grid gap-16 md:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div data-reveal>
              <p className="label mb-4">Email</p>
              <Magnetic strength={0.15}>
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="Write"
                  className="link-underline break-all font-sans text-[clamp(1.35rem,3.2vw,3.1rem)] font-light leading-tight tracking-tight"
                >
                  {profile.email}
                </a>
              </Magnetic>
            </div>

            <ul data-reveal className="mt-14 divide-y divide-line border-y border-line">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="font-display text-3xl">{s.label}</span>
                    <span className="label flex items-center gap-2 transition-colors group-hover:text-fg">
                      {s.note}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.cv}
                  download="Noyal_Nakarmi_CV.pdf"
                  className="group flex items-center justify-between py-5"
                >
                  <span className="font-display text-3xl">Curriculum vitae</span>
                  <span className="label flex items-center gap-2 transition-colors group-hover:text-fg">
                    PDF
                    <Download className="size-4" aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>

            <p data-reveal className="label mt-8">
              Based in {profile.location}
            </p>
          </div>

          <form
            data-reveal
            onSubmit={onSubmit}
            className="space-y-8 lg:col-span-5 lg:col-start-8"
            aria-describedby="form-status"
          >
            <h3 className="font-display text-3xl">Send a message</h3>

            <div>
              <label htmlFor="name" className="label mb-1 block">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="label mb-1 block">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={160}
                autoComplete="email"
                placeholder="you@company.com"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="label mb-1 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={2000}
                placeholder="Tell me about your project…"
                className={`${fieldClass} resize-none`}
              />
            </div>

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Leave this field empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </Magnetic>
              <p id="form-status" role="status" aria-live="polite" className="text-sm">
                {status === "sent" && "Thank you — your message has arrived. I'll reply by email."}
                {status === "error" && (
                  <>
                    Something went wrong. Please email{" "}
                    <a href={`mailto:${profile.email}`} className="underline">
                      {profile.email}
                    </a>{" "}
                    instead.
                  </>
                )}
                {status === "idle" &&
                  !isContactBackendConfigured &&
                  "This opens your email app with the message filled in."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
