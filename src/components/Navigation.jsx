import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Sparkles } from "lucide-react";
import { profile } from "../data/profile";
import { useState } from "react";
import { useScroll, useSpring } from "framer-motion";
import useActiveSection from "../hooks/useActiveSection";

function Navigation({ items }) {
  const active = useActiveSection(items);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  });
  return (
    <div className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 border-b border-white/10 dark:border-slate-800/50">
      <motion.div
        style={{ scaleX }}
        className="h-1 origin-left bg-gradient-to-r from-blue-600 to-cyan-500"
      />
      <nav
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14"
      >
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="font-bold flex gap-1"
        >
          <Sparkles size={18} />
          Marcus
        </a>
        <button
          aria-controls="sections"
          aria-expanded={open}
          className="xl:hidden"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <ul
          id="sections"
          className={`${open ? "grid" : "hidden"} absolute top-full inset-x-0 max-h-[80vh] overflow-auto bg-white dark:bg-slate-900 xl:bg-transparent xl:dark:bg-transparent xl:static xl:flex`}
        >
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium hover:underline aria-[current=location]:text-blue-500"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>{" "}
        <div className="flex items-center gap-2">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="block p-1 sm:p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="block p-1 sm:p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={profile.socials.twitter}
            target="_blank"
            rel="noreferrer"
            className="block p-1 sm:p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="X"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-sm hover:shadow transition"
          >
            <Mail className="w-4 h-4" /> Contact
          </a>
        </div>
      </nav>
    </div>
  );
}

export default Navigation;
