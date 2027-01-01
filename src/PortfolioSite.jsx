import { Toaster } from "sonner";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import About from "./sections/About";
import Notes from "./sections/Notes";
import Contact from "./sections/Contact";

const sections = [
  { id: "hero", label: "Home", View: Hero },
  { id: "projects", label: "Projects", View: Projects },
  { id: "experience", label: "Experience", View: Experience },
  { id: "notes", label: "Research", View: Notes },
  { id: "skills", label: "Skills", View: Skills },
  { id: "certs", label: "Education", View: Education },
  { id: "about", label: "About", View: About },
  { id: "contact", label: "Contact", View: Contact },
];

export default function PortfolioSite() {
  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      <Navigation items={sections} />
      <main>
        {sections.map(({ id, View }) => (
          <View key={id} />
        ))}
      </main>
      <Footer />
    </>
  );
}
