export default function Section({ id, label, children }) {
  return (
    <section className="wrap chapter" aria-labelledby={id + "-heading"} id={id}>
      <h2 id={id + "-heading"}>{label}</h2>
      {children}
    </section>
  );
}
