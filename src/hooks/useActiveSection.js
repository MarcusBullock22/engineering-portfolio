import { useEffect, useState } from "react";
export default function useActiveSection(items) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    function update() {
      // Short final sections may never reach the header before scrolling stops.
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(
            (section) => section.getBoundingClientRect().top <= 110,
          );
      setActive(current?.id ?? items[0].id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);
  return active;
}
