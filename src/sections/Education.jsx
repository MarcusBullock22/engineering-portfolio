import Section from "../components/Section";
import { Trophy } from "lucide-react";
import { certs } from "../data/certs";

const Education = () => (
  <Section id="certs" label="Education & Certifications">
    <div className="grid md:grid-cols-2 gap-6">
      {certs.map((credential) => (
        <div key={credential.title} className="portfolio-card">
          <div className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-amber-500" />
            <div>
              <div className="font-semibold">{credential.title}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {credential.org}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Education;
