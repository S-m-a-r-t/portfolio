"use client";

import type { ProjectId } from "@/data/skills";
import { FILTER_PROJECTS, PROJECTS } from "@/data/skills";

export default function ProjectFilter({
  active,
  onChange,
}: {
  active: ProjectId | null;
  onChange: (project: ProjectId | null) => void;
}) {
  const base =
    "rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]";

  return (
    <div
      role="group"
      aria-label="Highlight skills by project"
      className="flex flex-wrap items-center gap-2"
    >
      <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
        Proof
      </span>

      <button
        type="button"
        aria-pressed={active === null}
        onClick={() => onChange(null)}
        className={`${base} ${
          active === null
            ? "border-[#fbbf24]/50 bg-[#fbbf24]/10 text-[#fcd34d]"
            : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200"
        }`}
      >
        All skills
      </button>

      {FILTER_PROJECTS.map((project) => {
        const isActive = active === project;
        return (
          <button
            key={project}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(isActive ? null : project)}
            className={`${base} ${
              isActive
                ? "border-[#06b6d4]/50 bg-[#06b6d4]/10 text-[#67e8f9]"
                : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200"
            }`}
          >
            {PROJECTS[project]}
          </button>
        );
      })}
    </div>
  );
}
