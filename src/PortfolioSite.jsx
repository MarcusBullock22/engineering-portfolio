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
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certs", label: "Education & Certifications" },
  { id: "about", label: "About" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];

export default function PortfolioSite() {
  return (
    <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Toaster position="top-right" richColors closeButton />
      <Navigation items={sections} />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <About />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
