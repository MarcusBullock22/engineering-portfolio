import { Database, Rocket, Shield } from "lucide-react";

export const profile = {
  name: "Marcus Bullock",
  title: "Principal Data Engineer",
  tagline:
    "I build data platforms and APIs that help defense teams bring information from different systems into one place.",
  location: "Fayetteville, NC · USA",
  email: "marcbullock22@gmail.com",
  resumeUrl: "/documents/Marcus_Bullocks_Data_Engineer_Resume.docx",
  socials: {
    github: "https://github.com/MarcusBullock22",
    linkedin: "https://www.linkedin.com/in/marcusbullock12/",
    twitter: "https://x.com/MarcBullock2022",
  },
  highlights: [
    { icon: Shield, text: "Current employer · Maximus" },
    {
      icon: Rocket,
      text: "Data architecture · ETL · APIs",
    },
    {
      icon: Database,
      text: "Go · Python · SQL · Azure",
    },
  ],
};
