import Section from "../components/Section";
import { skills } from "../data/skills";
const labels = {
  core: "Core tools",
  ai: "AI",
  de: "Data engineering",
  soft: "Collaboration",
};
export default function Skills() {
  return (
    <Section id="skills" label="Skills">
      {Object.entries(skills).map(([key, items]) => (
        <div className="row" key={key}>
          <h3>{labels[key]}</h3>
          <p>{items.join(" · ")}</p>
        </div>
      ))}
    </Section>
  );
}
