import { motion } from "framer-motion";
import {
  Sparkles,
  Briefcase,
  LibraryBig,
  Cpu,
  ChevronDown,
  Code2,
  Database,
  Rocket,
  Shield,
} from "lucide-react";

const TechGrid = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.6 }}
    className="relative"
  >
    <div className="relative rounded-3xl p-1 bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-white/5 backdrop-blur border border-white/20 shadow-2xl">
      <div className="rounded-3xl p-4 sm:p-8 bg-white/70 dark:bg-slate-900/60">
        <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
          <div className="w-2 h-2 rounded-full bg-emerald-400" /> On Mission
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: <Cpu className="w-5 h-5" />, label: "Python" },
            { icon: <Database className="w-5 h-5" />, label: "SQL" },
            { icon: <LibraryBig className="w-5 h-5" />, label: "Power BI" },
            { icon: <Code2 className="w-5 h-5" />, label: "APIs" },
            { icon: <Rocket className="w-5 h-5" />, label: "Azure" },
            { icon: <Briefcase className="w-5 h-5" />, label: "Databricks" },
            { icon: <Sparkles className="w-5 h-5" />, label: "LLMs" },
            { icon: <Shield className="w-5 h-5" />, label: "Governance" },
          ].map((tool) => (
            <div
              key={tool.label}
              className="rounded-2xl px-1 py-4 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-950/40 dark:to-cyan-950/40 border border-white/20 text-center"
            >
              <div className="mx-auto w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/10 mb-2">
                {tool.icon}
              </div>
              <div className="text-sm font-semibold">{tool.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="absolute -bottom-8 left-0 right-0 flex justify-center">
      <a
        href="#experience"
        className="group inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-black/80 text-white shadow-lg"
      >
        Scroll for more{" "}
        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition" />
      </a>
    </div>
  </motion.div>
);

export default TechGrid;
