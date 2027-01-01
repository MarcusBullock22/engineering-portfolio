import { ArrowUpRight } from "lucide-react";
export default function ProjectCard({ project }) {
  return (
    <article className={project.preview ? "feature" : "entry"}>
      {project.preview && (
        <img
          width="480"
          height="300"
          src={project.preview}
          alt={project.name + " preview"}
        />
      )}
      <h3>{project.name}</h3>
      <div>
        <p>{project.desc}</p>
        <p className="stack">{project.stack.join(" · ")}</p>
        {project.study && (
          <details>
            <summary>Case study</summary>
            <p>{project.study}</p>
            {project.review && (
              <a
                href={project.review}
                target="_blank"
                rel="noopener noreferrer"
              >
                Try the cutoff <ArrowUpRight size={14} />
              </a>
            )}
          </details>
        )}
      </div>
      <div className="destinations">
        {project.links.map(({ href, label }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer">
            {label}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </article>
  );
}
