import Section from "../components/Section";
import { certs } from "../data/certs";
export default function Education() {
  return (
    <Section id="certs" label="Education & certifications">
      {certs.map((c) => (
        <div className="row credential" key={c.title}>
          <h3>{c.title}</h3>
          <p>{c.org}</p>
        </div>
      ))}
    </Section>
  );
}
