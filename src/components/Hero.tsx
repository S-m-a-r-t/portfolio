"use client";

import { useEffect, useState } from "react";
import site from "@/data/site.json";
import hero from "@/data/hero.json";
import HeroSkillsMarquee from "./HeroSkillsMarquee";

export default function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const lines = hero.terminal.lines.map((l: any) =>
      l.type === "command" ? `${hero.terminal.prompt} ${l.text}` : l.text
    );
    const full = lines.join("\n");
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative z-10 flex flex-col gap-12 pt-16 pb-24">
      <div className="mx-auto grid w-[80%] grid-cols-1 items-center gap-12 px-4 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-3.5 py-1 text-xs font-mono text-[#fbbf24] mb-4">
            <span className="h-2 w-2 rounded-full bg-[#f59e0b] animate-pulse" />
            {hero.intro}
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.15]">
            Architecting <span className="text-gradient-cyan">Scalable Systems</span> &amp; Modern Experiences.
          </h1>

          <p className="mt-5 text-[#94a3b8] text-base md:text-lg leading-relaxed max-w-xl">
            {hero.subheadline}
          </p>

          <div className="mt-4 flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10b981]"></span>
            </span>
            <span className="font-mono text-xs font-medium text-[#34d399] tracking-wide bg-[#10b981]/10 px-2.5 py-0.5 rounded border border-[#10b981]/30">
              {hero.availability}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={hero.primaryCta.href}
              className="rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {hero.primaryCta.label} →
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-lg border border-[#334155] bg-[#101726]/80 backdrop-blur px-6 py-2.5 text-sm font-medium text-[#e2e8f0] hover:border-[#f59e0b] hover:text-[#fbbf24] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#94a3b8]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#64748b]">Find me on:</span>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#38bdf8] transition-colors"
            >
              <span className="font-mono font-semibold">GitHub</span> ↗
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#60a5fa] transition-colors"
            >
              <span className="font-mono font-semibold">LinkedIn</span> ↗
            </a>
            <a
              href={site.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#fbbf24] transition-colors"
            >
              <span className="font-mono font-semibold">LeetCode</span> ↗
            </a>
          </div>
        </div>

        {/* Interactive Terminal */}
        <div className="relative min-w-0">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-purple-600/30 blur-xl opacity-75" />
          <div className="relative rounded-xl border border-[#3b82f6]/30 bg-[#0c1220]/95 backdrop-blur-xl p-5 font-mono text-sm shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1e293b]">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ef4444] shadow-sm shadow-red-500/50" />
                <span className="h-3 w-3 rounded-full bg-[#f59e0b] shadow-sm shadow-amber-500/50" />
                <span className="h-3 w-3 rounded-full bg-[#10b981] shadow-sm shadow-emerald-500/50" />
              </div>
              <span className="text-xs text-[#64748b] tracking-wider font-mono">bash — akshat@dev:~</span>
              <span className="text-xs text-[#06b6d4] font-semibold">● live</span>
            </div>
            <pre className="whitespace-pre-wrap text-[#cbd5e1] leading-relaxed overflow-x-auto min-h-[160px]">
              {typed}
              <span className="inline-block w-2 h-4 bg-[#38bdf8] ml-0.5 animate-pulse" />
            </pre>
          </div>
        </div>
      </div>
      <HeroSkillsMarquee />
    </section>
  );
}
