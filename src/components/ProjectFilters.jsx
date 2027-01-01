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
            className="filter"
          >
            {group}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilters;
