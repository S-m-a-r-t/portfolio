"use client";

import { useMemo, useState } from "react";
import {
  ALL_SKILLS,
  LEVELS,
  PROJECTS,
  skillCategories,
  type ProjectId,
  type Skill,
} from "@/data/skills";

const ACCENT_BY_CATEGORY: Record<string, string> = {
  languages: "#22d3ee",
  web: "#60a5fa",
  aiml: "#a78bfa",
  data: "#fbbf24",
  tools: "#34d399",
};

const WIDTH = 900;
const HEIGHT = 520;

const categoryOf = (id: string) =>
  skillCategories.find((category) => category.skills.some((s) => s.id === id))
    ?.id ?? "tools";

const accentOf = (skill: Skill) => ACCENT_BY_CATEGORY[categoryOf(skill.id)];

/** Deterministic golden-angle spiral so the map is stable between renders. */
function layout() {
  const total = ALL_SKILLS.length;
  const golden = Math.PI * (3 - Math.sqrt(5));

  return ALL_SKILLS.map((skill, index) => {
    const t = (index + 0.5) / total;
    const radius = 40 + Math.sqrt(t) * 215;
    const angle = index * golden;
    return {
      skill,
      x: WIDTH / 2 + Math.cos(angle) * radius * 1.35,
      y: HEIGHT / 2 + Math.sin(angle) * radius * 0.82,
    };
  });
}

export default function ConstellationView({
  activeProject,
}: {
  activeProject: ProjectId | null;
}) {
  const [active, setActive] = useState<string | null>(null);
  const nodes = useMemo(() => layout(), []);

  const edges = useMemo(() => {
    const pairs: { a: string; b: string }[] = [];
    const seen = new Set<string>();

    for (let i = 0; i < ALL_SKILLS.length; i += 1) {
      for (let j = i + 1; j < ALL_SKILLS.length; j += 1) {
        const shared = ALL_SKILLS[i].projects.some((project) =>
          ALL_SKILLS[j].projects.includes(project)
        );
        if (!shared) continue;
        const key = [ALL_SKILLS[i].id, ALL_SKILLS[j].id].sort().join("|");
        if (seen.has(key)) continue;
        seen.add(key);
        pairs.push({ a: ALL_SKILLS[i].id, b: ALL_SKILLS[j].id });
      }
    }

    return pairs;
  }, []);

  const position = new Map(nodes.map((node) => [node.skill.id, node]));
  const activeSkill = active
    ? ALL_SKILLS.find((skill) => skill.id === active) ?? null
    : null;
  const neighbours = new Set<string>();

  if (activeSkill) {
    edges.forEach((edge) => {
      if (edge.a === activeSkill.id) neighbours.add(edge.b);
      if (edge.b === activeSkill.id) neighbours.add(edge.a);
    });
  }

  const isDimmed = (skill: Skill) => {
    if (activeSkill) {
      return skill.id !== activeSkill.id && !neighbours.has(skill.id);
    }
    if (activeProject) {
      return !skill.projects.includes(activeProject);
    }
    return false;
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0b1220]/80 p-4 backdrop-blur-md sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
        <span>Skill constellation · edges = shared project</span>
        <span className="hidden sm:inline">hover / focus a node</span>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Skill constellation. Skills connected when used in the same project."
        className="w-full"
      >
        <g>
          {edges.map((edge) => {
            const from = position.get(edge.a);
            const to = position.get(edge.b);
            if (!from || !to) return null;

            const highlighted =
              activeSkill !== null &&
              (edge.a === activeSkill.id || edge.b === activeSkill.id);
            const faded =
              activeProject !== null &&
              !(
                from.skill.projects.includes(activeProject) &&
                to.skill.projects.includes(activeProject)
              );

            return (
              <line
                key={`${edge.a}-${edge.b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={highlighted ? accentOf(activeSkill) : "#334155"}
                strokeWidth={highlighted ? 1.2 : 0.6}
                opacity={highlighted ? 0.9 : faded ? 0.04 : 0.16}
              />
            );
          })}
        </g>

        <g>
          {nodes.map(({ skill, x, y }) => {
            const dim = isDimmed(skill);
            const radius = LEVELS[skill.level].segments + 1.5;
            const isActive = active === skill.id;

            return (
              <g
                key={skill.id}
                tabIndex={0}
                role="button"
                aria-label={`${skill.name}, ${LEVELS[skill.level].label}, ${skill.projects
                  .map((project) => PROJECTS[project])
                  .join(", ") || "no linked project"}`}
                onMouseEnter={() => setActive(skill.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(skill.id)}
                onBlur={() => setActive(null)}
                className="cursor-pointer outline-none"
                opacity={dim ? 0.18 : 1}
              >
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r={radius + 6}
                    fill={accentOf(skill)}
                    opacity={0.16}
                  />
                )}

                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? radius + 1.5 : radius}
                  fill={accentOf(skill)}
                  stroke={isActive ? "#e2e8f0" : "transparent"}
                  strokeWidth={0.8}
                  className="transition-all duration-200"
                />

                {(skill.level === "daily" || isActive || neighbours.has(skill.id)) && (
                  <text
                    x={x + radius + 5}
                    y={y + 3}
                    fontSize={8}
                    fill={isActive ? "#e2e8f0" : "#94a3b8"}
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {skill.name}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      <div
        aria-live="polite"
        className="mt-3 min-h-[38px] rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2 font-mono text-[11px] text-slate-400"
      >
        {activeSkill ? (
          <span>
            <span className="text-slate-200">{activeSkill.name}</span>
            <span className="text-slate-600"> · </span>
            {LEVELS[activeSkill.level].label}
            <span className="text-slate-600"> · </span>
            {activeSkill.note}
          </span>
        ) : (
          <span className="text-slate-600">
            Hook up a project above to dim unrelated stars.
          </span>
        )}
      </div>
    </div>
  );
}
