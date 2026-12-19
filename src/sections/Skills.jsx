import Section from "../components/Section";
import { skills } from "../data/skills";

const Skills = () => (
  <Section id="skills" label="Skills">
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Object.entries(skills).map(([category, items]) => (
        <div key={category} className="portfolio-card">
          <div className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {category}
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {items.map((skill) => (
              <li
                key={skill}
                className="text-xs font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
