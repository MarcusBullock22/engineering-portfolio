import Section from "../components/Section";
import { posts } from "../data/posts";
import NoteCard from "../components/NoteCard";
import NoteDialog from "../components/NoteDialog";
import { useState } from "react";

function Notes() {
  const [selected, setSelected] = useState(null);
  return (
    <Section id="notes" label="Research & notes">
      <div className="grid gap-6 md:grid-cols-2 ">
        {posts
          .slice()
          .reverse()
          .map((post) => (
            <NoteCard key={post.title} post={post} onOpen={setSelected} />
          ))}
      </div>
      {selected && (
        <NoteDialog post={selected} onDismiss={() => setSelected(null)} />
      )}
    </Section>
  );
}

export default Notes;
