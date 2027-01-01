import Section from "../components/Section";
import { experience } from "../data/experience";
export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      {experience.map((job, i) => (
        <details className="job" key={job.company} open={i === 0}>
          <summary>
            <span>{job.period}</span>
            <strong>{job.role}</strong>
            <span>{job.company}</span>
          </summary>
          <div>
            <p>{job.blurb}</p>
            <ul>
              {job.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="stack">{job.tags.join(" · ")}</p>
          </div>
        </details>
      ))}
    </Section>
  );
}
