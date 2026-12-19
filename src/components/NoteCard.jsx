import { ArrowRight } from "lucide-react";

function NoteCard({ post, onOpen }) {
  return (
    <article className="portfolio-card flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{post.title}</h3>
        <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-white/60 dark:bg-white/10 border border-slate-200 dark:border-slate-800">
          {post.date}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
        {post.excerpt}
      </p>
      {post.tags?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="shrink-0 text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-auto pt-4">
        {post.href ? (
          <a
            href={post.href}
            className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10"
            target="_blank"
            rel="noopener noreferrer"
          >
            {post.action ?? "Read more"} <ArrowRight className="w-4 h-4" />
          </a>
        ) : (
          <button
            onClick={() => onOpen(post)}
            className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10"
          >
            {post.action ?? "Read more"} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </article>
  );
}

export default NoteCard;
