"use client";

import { useState } from "react";
import projects from "@/data/projects.json";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(projects.projects.map((p: any) => p.category)))];
  const filteredProjects =
    filter === "All" ? projects.projects : projects.projects.filter((p: any) => p.category === filter);

  return (
      <section id="projects" className="relative z-10 mx-auto w-[80%] px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-mono font-semibold text-[#f59e0b] uppercase tracking-wider mb-1.5">
              // 02. Engineering Work
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Featured Projects</h2>
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-mono font-medium transition-all ${
                  filter === c
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/30 scale-105"
                    : "border border-[#1e293b] bg-[#101726]/60 text-[#94a3b8] hover:border-[#3b82f6]/40 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((p: any) => (
            <div
              key={p.id}
              className="card-glow rounded-xl p-6 flex flex-col justify-between group hover:border-[#3b82f6]/60 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#60a5fa] transition-colors">
                    {p.title}
                  </h3>
                  {p.featured && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#fbbf24]">
                      ★ featured
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-[#cbd5e1] text-sm leading-relaxed">{p.summary}</p>
                {p.problem && (
                  <p className="mt-2 text-xs text-[#94a3b8] italic bg-[#0c1220] p-2.5 rounded-lg border border-[#1e293b]/60">
                    💡 {p.problem}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t: string) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-0.5 rounded-md border border-[#3b82f6]/25 bg-[#3b82f6]/10 text-[#38bdf8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1e293b] flex gap-4 text-xs font-mono font-semibold">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#94a3b8] hover:text-[#38bdf8] transition-colors"
                  >
                    <span>Source Code</span> ↗
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#34d399] hover:text-[#10b981] transition-colors"
                  >
                    <span>Live Demo</span> ↗
                  </a>
                )}
              </div>
            </div>
          ))}
          {filteredProjects.length === 0 && (
            <p className="text-[#94a3b8] py-8 text-center col-span-2 font-mono">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>
  );
}
