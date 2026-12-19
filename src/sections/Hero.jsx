import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Star } from "lucide-react";
import { profile } from "../data/profile";
import TechGrid from "../components/TechGrid";

const Hero = () => (
  <section
    id="hero"
    className="relative pt-24 pb-16 min-h-[92vh] flex items-center overflow-hidden"
  >
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-3xl " />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-3xl" />
    </div>

    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/60 dark:bg-white/5 backdrop-blur px-3 py-1 text-xs font-medium">
          <Star className="w-3.5 h-3.5 text-amber-500" /> Open to impactful
          problems
        </div>
        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
          {profile.title}
        </h1>
        <p className="mt-4 text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
          {profile.tagline}
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {profile.highlights.map((highlight) => (
            <li
              key={highlight.text}
              className="flex items-center gap-2 text-sm px-3 py-2 rounded-xl bg-white/60 dark:bg-white/5 border border-white/20"
            >
              <highlight.icon size={16} />
              <span>{highlight.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl transition"
          >
            <Download className="w-4 h-4" /> Download Resume
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/5 font-semibold hover:bg-white/80 dark:hover:bg-white/10"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="mt-8 flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <MapPin className="w-4 h-4" /> {profile.location}
        </div>
      </motion.div>
      <TechGrid />{" "}
    </div>
  </section>
);

export default Hero;
