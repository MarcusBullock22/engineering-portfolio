const Section = ({ id, label, children }) => (
  <section
    aria-labelledby={id + "-heading"}
    id={id}
    className="scroll-mt-24 py-20"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2
        id={id + "-heading"}
        className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2"
      >
        <span className="inline-flex w-1.5 h-6 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
        {label}
      </h2>
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

export default Section;
