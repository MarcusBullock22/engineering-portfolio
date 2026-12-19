import Section from "../components/Section";
import { Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <Section id="contact" label="Contact">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Panel */}
        <div className="portfolio-card">
          <h3 className="text-lg font-bold">Let’s build something</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            I love hard problems, clean data models, and shipping things that
            matter. The fastest way to reach me is email.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-2 py-2 text-sm break-all rounded-xl bg-black text-white hover:opacity-90"
            >
              <Mail className="w-4 h-4" /> {profile.email}
            </a>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <MapPin className="w-4 h-4" /> {profile.location}
            </div>
          </div>
        </div>
        <ContactForm />{" "}
      </div>
    </Section>
  );
};

export default Contact;
