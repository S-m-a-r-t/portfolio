"use client";

import { useState } from "react";
import SkillsBackground from "@/components/SkillsBackground";
import ConstellationView from "@/components/skills/ConstellationView";
import ProjectFilter from "@/components/skills/ProjectFilter";
import SkillCard from "@/components/skills/SkillCard";
import type { Accent } from "@/components/skills/types";
import { useInView } from "@/components/useInView";
import {
  LEVELS,
  LEVEL_ORDER,
  skillCategories,
  type ProjectId,
  type SkillCategoryId,
} from "@/data/skills";

const ACCENTS: Record<SkillCategoryId, Accent> = {
  languages: {
    hex: "#06b6d4",
    border: "hover:border-[#06b6d4]/40",
    tag: "text-[#67e8f9] bg-[#06b6d4]/[0.07] border-[#06b6d4]/15 hover:bg-[#06b6d4]/[0.14]",
    title: "text-[#67e8f9]",
    glow: "from-[#06b6d4]/[0.07]",
    icon: "text-[#22d3ee]",
  },
  web: {
    hex: "#3b82f6",
    border: "hover:border-[#3b82f6]/40",
    tag: "text-[#93c5fd] bg-[#3b82f6]/[0.07] border-[#3b82f6]/15 hover:bg-[#3b82f6]/[0.14]",
    title: "text-[#93c5fd]",
    glow: "from-[#3b82f6]/[0.07]",
    icon: "text-[#60a5fa]",
  },
  aiml: {
    hex: "#8b5cf6",
    border: "hover:border-[#8b5cf6]/40",
    tag: "text-[#c4b5fd] bg-[#8b5cf6]/[0.07] border-[#8b5cf6]/15 hover:bg-[#8b5cf6]/[0.14]",
    title: "text-[#c4b5fd]",
    glow: "from-[#8b5cf6]/[0.07]",
    icon: "text-[#a78bfa]",
  },
  data: {
    hex: "#f59e0b",
    border: "hover:border-[#f59e0b]/40",
    tag: "text-[#fcd34d] bg-[#f59e0b]/[0.07] border-[#f59e0b]/15 hover:bg-[#f59e0b]/[0.14]",
    title: "text-[#fcd34d]",
    glow: "from-[#f59e0b]/[0.07]",
    icon: "text-[#fbbf24]",
  },
  tools: {
    hex: "#10b981",
    border: "hover:border-[#10b981]/40",
    tag: "text-[#6ee7b7] bg-[#10b981]/[0.07] border-[#10b981]/15 hover:bg-[#10b981]/[0.14]",
    title: "text-[#6ee7b7]",
    glow: "from-[#10b981]/[0.07]",
    icon: "text-[#34d399]",
  },
};

const BENTO: Record<SkillCategoryId, string> = {
  languages: "sm:col-span-1 lg:col-span-2",
  web: "sm:col-span-1 lg:col-span-2",
  aiml: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  data: "sm:col-span-1 lg:col-span-2",
  tools: "sm:col-span-1 lg:col-span-2",
};

export default function Skills() {
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);
  const [view, setView] = useState<"grid" | "constellation">("grid");
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="skills" className="relative isolate w-full overflow-hidden py-24">
      {/* Interactive cursor background — untouched */}
      <SkillsBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#fbbf24]" />

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              {"// 01. Capabilities & Stack"}
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Technical{" "}
                <span className="bg-gradient-to-r from-[#60a5fa] via-[#93c5fd] to-[#fbbf24] bg-clip-text text-transparent">
                  Arsenal
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                Technologies, tools, and frameworks I use to build and ship
                software.
              </p>
            </div>

            <div
              role="group"
              aria-label="Skills view"
              className="flex items-center gap-1 self-start rounded-full border border-white/[0.08] bg-[#0b1220]/70 p-1 backdrop-blur-md sm:self-auto"
            >
              {(
                [
                  { id: "grid", label: "Grid" },
                  { id: "constellation", label: "Constellation" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={view === option.id}
                  onClick={() => setView(option.id)}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    view === option.id
                      ? "bg-white/[0.09] text-[#fcd34d]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            {LEVEL_ORDER.map((level) => (
              <span key={level} className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-[3px]">
                  {[0, 1, 2].map((segment) => (
                    <span
                      key={segment}
                      className={`h-1 w-1 rounded-full ${
                        segment < LEVELS[level].segments
                          ? "bg-[#7dd3fc]"
                          : "bg-white/15"
                      }`}
                    />
                  ))}
                </span>
                {LEVELS[level].label}
              </span>
            ))}

            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-[#fbbf24]" />
              learning now
            </span>
          </div>

          <div className="mt-6">
            <ProjectFilter active={activeProject} onChange={setActiveProject} />
          </div>

          <div className="mt-8 h-px w-full bg-gradient-to-r from-[#3b82f6]/50 via-[#fbbf24]/20 to-transparent" />
        </div>

        {view === "grid" ? (
          <div
            ref={ref}
            className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6"
          >
            {skillCategories.map((category, index) => (
              <SkillCard
                key={category.id}
                category={category}
                accent={ACCENTS[category.id]}
                index={index}
                revealed={inView}
                activeProject={activeProject}
                className={BENTO[category.id]}
                featured={category.id === "aiml"}
              />
            ))}
          </div>
        ) : (
          <ConstellationView activeProject={activeProject} />
        )}
      </div>
    </section>
  );
}
