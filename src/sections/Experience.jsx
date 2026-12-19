import Section from "../components/Section";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/experience";

const Experience = () => (
  <Section id="experience" label="Experience">
    <div className="grid md:grid-cols-2 gap-6">
      {experience.map((job) => (
        <motion.article
          key={job.company + job.period}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="portfolio-card"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">{job.role}</h3>
              <p className="text-slate-600 dark:text-slate-400">
                {job.company} ·{" "}
                <span className="font-medium">{job.period}</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20">
              <Briefcase className="w-3.5 h-3.5" /> Role
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
            {job.blurb}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {job.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-500" />
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);

export default Experience;
