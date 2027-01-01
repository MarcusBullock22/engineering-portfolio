import { ArrowUpRight } from "lucide-react";
export default function NoteCard({ post, onOpen }) {
  return (
    <article className="note">
      <time>{post.date}</time>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <p className="stack">{post.tags.join(" · ")}</p>
      {post.href ? (
        <a target="_blank" rel="noopener noreferrer" href={post.href}>
          {post.action}
          <ArrowUpRight size={16} />
        </a>
      ) : (
        <button onClick={() => onOpen(post)}>
          {post.action}
          <ArrowUpRight size={16} />
        </button>
      )}
    </article>
  );
}
