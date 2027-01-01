import { useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import useActiveSection from "../hooks/useActiveSection";
import { profile } from "../data/profile";
export default function Navigation({ items }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const active = useActiveSection(items);
  return (
    <header>
      <nav
        className="wrap"
        aria-label="Main"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <a
          className="brand"
          aria-label={profile.name}
          onClick={() => setOpen(false)}
          href="#hero"
        >
          MB<span>.</span>
        </a>
        <button
          ref={toggle}
          aria-controls="sections"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        <ul id="sections" className={open ? "open" : ""}>
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
                {id === "contact" && <ArrowUpRight size={16} />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
