function ProjectFilters({ value, onChange, groups }) {
  return (
    <div className="flex flex-wrap gap-2">
      {groups.map((group) => {
        const active = group === value;
        return (
          <button
            key={group}
            aria-pressed={active}
            type="button"
            onClick={() => onChange(group)}
            className={`px-3 py-1.5 rounded-full text-sm border transition
              ${
                active
                  ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                  : "bg-white/60 dark:bg-white/5 border-slate-200 dark:border-slate-800 hover:bg-white/80 dark:hover:bg-white/10"
              }`}
          >
            {group}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilters;
