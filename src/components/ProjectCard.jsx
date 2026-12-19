function ProjectCard({ project }) {
  return (
    <div className="portfolio-card flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <span className="text-xs px-2 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/5">
          {project.group || "Other"}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
        {project.desc}
      </p>

      {project.stack?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <span
              key={technology}
              className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
            >
              {technology}
            </span>
          ))}
        </div>
      ) : null}

      {project.links?.length ? (
        <div className="mt-auto pt-4 flex flex-wrap gap-2">
          {project.links
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10"
              >
                <link.icon size={16} /> {link.label}
              </a>
            ))}
        </div>
      ) : null}
    </div>
  );
}
export default ProjectCard;
