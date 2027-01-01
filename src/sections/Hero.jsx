import { ArrowDown, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/profile";
export default function Hero() {
  return (
    <section className="wrap intro" id="hero" aria-labelledby="name">
      <div className="identity">
        <p className="eyebrow">{profile.title}</p>
        <h1 id="name">{profile.name}</h1>
        <p className="mt-2 mb-4 text-sm font-semibold text-[var(--green)] sm:text-base">
          {profile.clearance}
        </p>
      </div>
      <div className="portrait">
        <img
          src="/portrait.jpg"
          width="1254"
          height="1254"
          alt="Marcus Bullock"
        />
      </div>
      <div className="bio">
        <p>{profile.tagline}</p>
        <div className="actions">
          <a className="primary" href="#projects">
            View projects <ArrowDown size={17} />
          </a>
          <a href={profile.resumeUrl} download>
            <Download size={16} />
            Download résumé
          </a>
        </div>
        <div className="meta">
          <span>
            <MapPin size={15} />
            {profile.location}
          </span>
          <a href={profile.socials.github} target="_blank" rel="noreferrer">
            <Github size={16} />
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={16} />
            LinkedIn
          </a>
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            𝕏
          </a>
        </div>
      </div>
    </section>
  );
}
