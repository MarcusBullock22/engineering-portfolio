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
            <dl>
              <dt>Problem</dt>
              <dd>{project.study.problem}</dd>
              <dt>Design decision</dt>
              <dd>{project.study.design}</dd>
              <dt>Sample result</dt>
              <dd>{project.study.result}</dd>
              <dt>What I’d change</dt>
              <dd>{project.study.next}</dd>
            </dl>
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
