import { useEffect, useRef } from "react";

export default function NoteDialog({ post, onDismiss }) {
  const dialog = useRef(null);
  useEffect(() => {
    // Native modal behavior keeps keyboard focus inside and supports Escape.
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="note-title"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === dialog.current) onDismiss();
      }}
      className="w-11/12 max-w-2xl rounded-2xl bg-white dark:bg-slate-900 dark:text-white backdrop:bg-black/60"
    >
      <article className="p-6">
        <button className="float-right ml-4 underline" onClick={onDismiss}>
          Close
        </button>
        <h3 id="note-title" className="font-bold text-xl">
          {post.title}
        </h3>
        <time dateTime={post.date}>{post.date}</time>
        {post.content
          ?.trim()
          .split("\n")
          .map((line) => (
            <p className="mt-3" key={line}>
              {line.trim()}
            </p>
          ))}
      </article>
    </dialog>
  );
}
