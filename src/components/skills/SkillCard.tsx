"use client";

import { useState } from "react";
import CardSignature from "@/components/skills/CardSignature";
import SkillChip from "@/components/skills/SkillChip";
import type { Accent } from "@/components/skills/types";
import type { ProjectId, SkillCategory } from "@/data/skills";

type Props = {
  category: SkillCategory;
  accent: Accent;
  index: number;
  revealed: boolean;
  activeProject: ProjectId | null;
  className?: string;
  featured?: boolean;
};

export default function SkillCard({
  category,
  accent,
  index,
  revealed,
  activeProject,
  className = "",
  featured = false,
}: Props) {
  const [spot, setSpot] = useState({ x: 0, y: 0, visible: false });
  const hasMatch = activeProject
    ? category.skills.some((skill) => skill.projects.includes(activeProject))
    : false;

  return (
    <article
      onMouseMove={(event) => {
        if (!window.matchMedia("(hover: hover)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setSpot({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          visible: true,
        });
      }}
      onMouseLeave={() => setSpot((value) => ({ ...value, visible: false }))}
      className={`skill-card group relative flex h-full flex-col rounded-2xl border bg-[#0b1220]/85 shadow-[0_8px_32px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0d1729]/95 hover:shadow-[0_12px_40px_-20px_rgba(59,130,246,0.3)] ${
        hasMatch ? "border-white/20" : "border-white/[0.08]"
      } ${accent.border} ${className}`}
      style={{ ["--accent" as string]: accent.hex }}
    >
      {/* Clipped decoration layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${accent.glow} via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.visible ? 1 : 0,
            background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, ${accent.hex}24, transparent 70%)`,
          }}
        />

        <div className="skill-sweep" />

        <div className="absolute right-0 top-0 h-20 w-20 overflow-hidden">
          <div className="absolute right-[-21px] top-[13px] h-px w-24 rotate-45 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>

      <div
        className={`relative z-10 flex h-full flex-col ${
          featured ? "p-5 sm:p-7" : "p-5 sm:p-6"
        }`}
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="h-5 w-[3px] shrink-0 rounded-full transition-all duration-300 group-hover:h-7"
              style={{
                backgroundImage: `linear-gradient(to bottom, #60a5fa, #fbbf24)`,
              }}
            />

            <h3
              className={`truncate font-semibold tracking-tight transition-colors duration-300 ${
                featured ? "text-lg sm:text-xl" : "text-base sm:text-lg"
              } ${accent.title}`}
            >
              {category.name}
            </h3>
          </div>

          <span className="shrink-0 font-mono text-xs tabular-nums tracking-wider text-slate-600 transition-colors group-hover:text-[#fbbf24]/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className={`flex flex-wrap gap-2 ${featured ? "sm:gap-2.5" : ""}`}>
          {category.skills.map((skill, chipIndex) => (
            <SkillChip
              key={skill.id}
              skill={skill}
              accent={accent}
              index={chipIndex}
              revealed={revealed}
              dimmed={
                activeProject !== null && !skill.projects.includes(activeProject)
              }
            />
          ))}
        </div>

        <div className="mt-auto pt-6">
          <CardSignature variant={category.id} hex={accent.hex} />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#3b82f6]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </article>
  );
}
