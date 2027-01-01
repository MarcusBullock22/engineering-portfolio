import { ArrowUpRight } from "lucide-react";
import Section from "../components/Section";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <Section id="contact" label="Get in touch">
      <p className="max-w-prose text-lg text-[var(--muted)]">
        I’m always interested in discussing data engineering, distributed
        systems and AI research. If you have a role in mind or a question about
        one of my projects, I’d be glad to hear from you.
      </p>
      <div className="mt-5 flex flex-wrap gap-x-8 font-semibold text-[var(--green)]">
        <a className="py-3" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        {["LinkedIn", "GitHub"].map((label) => (
          <a
            key={label}
            className="inline-flex items-center gap-1 py-3"
            href={profile.socials[label.toLowerCase()]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </Section>
  );
}
