import Section from "../components/Section";
import { projects } from "../data/projects";
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectFilters from "../components/ProjectFilters";

const groupOf = (project) => project.group || "Other";

const groups = ["All", ...new Set(projects.map(groupOf))];

function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = projects.filter(
    (project) => filter === "All" || groupOf(project) === filter,
  );
  return (
    <Section id="projects" label="Projects">
      <div className="flex items-center justify-between gap-3 mb-6">
        <ProjectFilters value={filter} onChange={setFilter} groups={groups} />
        <span
          role="status"
          className="shrink-0 text-sm text-slate-600 dark:text-slate-400"
        >
          {filtered.length} / {projects.length}
        </span>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}{" "}
      </div>
    </Section>
  );
}

export default Projects;
