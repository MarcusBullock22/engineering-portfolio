import Section from "../components/Section";
import { about } from "../data/about";
import { gameUrl } from "../data/projects";

const About = () => (
  <Section id="about" label="About Me">
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h3 className="text-lg font-bold">Hi, I’m Marcus</h3>
        <p className="mt-2 text-slate-700 dark:text-slate-300">{about.intro}</p>

        <div className="mt-4">
          <h4 className="text-sm font-semibold uppercase text-slate-600 dark:text-slate-400">
            What I’m good at
          </h4>
          <ul className="mt-2 grid sm:grid-cols-2 gap-2 text-sm">
            {about.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-bold">Outside of work</h3>
        <p>{about.downtime}</p>
        <p>
          I also like building things just for fun. One of my favorite projects
          was bringing{" "}
          <a
            className="italic text-[var(--green)] underline underline-offset-4"
            href={gameUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            All Along the Jordans
          </a>{" "}
          back to life in the browser. My team and I originally made it in Flash
          in 2013.
        </p>
      </div>
    </div>
  </Section>
);

export default About;
