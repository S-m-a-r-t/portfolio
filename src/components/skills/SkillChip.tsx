"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import SkillIcon from "@/components/SkillIcon";
import { LEVELS, PROJECTS, type Skill } from "@/data/skills";
import type { Accent } from "@/components/skills/types";

type Props = {
  skill: Skill;
  accent: Accent;
  dimmed: boolean;
  index: number;
  revealed: boolean;
};

export default function SkillChip({ skill, accent, dimmed, index, revealed }: Props) {
  const [open, setOpen] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const tooltipId = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const pointerKind = useRef<"mouse" | "touch">("mouse");
  const level = LEVELS[skill.level];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    setOffset({ x: Math.max(-6, Math.min(6, dx * 8)), y: Math.max(-6, Math.min(6, dy * 8)) });
  };

  return (
    <span ref={rootRef} className="relative inline-flex">
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onPointerDown={(event) => {
          pointerKind.current = event.pointerType === "mouse" ? "mouse" : "touch";
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          setOpen(false);
          setOffset({ x: 0, y: 0 });
        }}
        onMouseMove={handleMove}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => {
          if (pointerKind.current === "mouse") setOpen(true);
          else setOpen((value) => !value);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className={`group/chip inline-flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium tracking-wide transition-[transform,opacity,box-shadow,background-color,border-color] duration-200 will-change-transform hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1220] ${accent.tag} ${
          dimmed ? "saturate-0" : ""
        } ${revealed ? "skill-chip-in" : ""}`}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          opacity: dimmed ? 0.25 : 1,
          animationDelay: revealed ? `${index * 30}ms` : undefined,
        }}
      >
        <span
          className={`flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-200 group-hover/chip:scale-110 ${accent.icon}`}
        >
          <SkillIcon name={skill.icon || skill.id} className="text-sm" />
        </span>

        <span>{skill.name}</span>

        {skill.learning && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-current"
          />
        )}

        <span
          aria-hidden="true"
          className="ml-0.5 inline-flex items-center gap-[3px]"
          title={level.label}
        >
          {[0, 1, 2].map((segment) => (
            <span
              key={segment}
              className={`h-1 w-1 rounded-full transition-colors duration-200 ${
                segment < level.segments ? "bg-current opacity-90" : "bg-white/15"
              }`}
            />
          ))}
        </span>
      </button>

      {open && (
        <span
          role="tooltip"
          id={tooltipId}
          className="pointer-events-none absolute left-0 top-full z-40 mt-2 w-60 rounded-xl border border-white/10 bg-[#0b1220]/95 p-3 text-left shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          <span className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            {level.label}
            {skill.learning && <span className="text-[#fbbf24]">learning</span>}
          </span>

          <span className="mt-1.5 block text-xs leading-5 text-slate-300">
            {skill.note}
          </span>

          {skill.projects.length > 0 && (
            <span className="mt-2 flex flex-wrap gap-1">
              {skill.projects.map((project) => (
                <span
                  key={project}
                  className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                >
                  {PROJECTS[project]}
                </span>
              ))}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
