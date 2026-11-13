
import skills from "@/data/skills.json";
import SkillIcon from "@/components/SkillIcon";
import SkillsBackground from "@/components/SkillsBackground";

export default function Skills() {
  const accents = [
    {
      border: "hover:border-[#06b6d4]/40",
      tag: "text-[#67e8f9] bg-[#06b6d4]/[0.07] border-[#06b6d4]/15 hover:bg-[#06b6d4]/[0.14]",
      title: "text-[#67e8f9]",
      glow: "from-[#06b6d4]/[0.07]",
      icon: "text-[#22d3ee]",
    },
    {
      border: "hover:border-[#3b82f6]/40",
      tag: "text-[#93c5fd] bg-[#3b82f6]/[0.07] border-[#3b82f6]/15 hover:bg-[#3b82f6]/[0.14]",
      title: "text-[#93c5fd]",
      glow: "from-[#3b82f6]/[0.07]",
      icon: "text-[#60a5fa]",
    },
    {
      border: "hover:border-[#8b5cf6]/40",
      tag: "text-[#c4b5fd] bg-[#8b5cf6]/[0.07] border-[#8b5cf6]/15 hover:bg-[#8b5cf6]/[0.14]",
      title: "text-[#c4b5fd]",
      glow: "from-[#8b5cf6]/[0.07]",
      icon: "text-[#a78bfa]",
    },
    {
      border: "hover:border-[#f59e0b]/40",
      tag: "text-[#fcd34d] bg-[#f59e0b]/[0.07] border-[#f59e0b]/15 hover:bg-[#f59e0b]/[0.14]",
      title: "text-[#fcd34d]",
      glow: "from-[#f59e0b]/[0.07]",
      icon: "text-[#fbbf24]",
    },
    {
      border: "hover:border-[#10b981]/40",
      tag: "text-[#6ee7b7] bg-[#10b981]/[0.07] border-[#10b981]/15 hover:bg-[#10b981]/[0.14]",
      title: "text-[#6ee7b7]",
      glow: "from-[#10b981]/[0.07]",
      icon: "text-[#34d399]",
    },
  ];

  return (
    <section
      id="skills"
      className="relative isolate w-full overflow-hidden py-24"
    >
      {/* Animated background */}
      <SkillsBackground />

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#fbbf24]" />

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              // 01. Capabilities &amp; Stack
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

            <div className="flex items-center gap-2 self-start rounded-full border border-white/[0.08] bg-[#0b1220]/70 px-3 py-1.5 backdrop-blur-md sm:self-auto">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#fbbf24]" />

              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                Tech Stack
              </span>
            </div>
          </div>

          <div className="mt-8 h-px w-full bg-gradient-to-r from-[#3b82f6]/50 via-[#fbbf24]/20 to-transparent" />
        </div>

        {/* Skill categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((c: any, idx: number) => {
            const accent = accents[idx % accents.length];

            return (
              <article
                key={c.id}
                className={`group relative isolate overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1220]/85 p-5 shadow-[0_8px_32px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0d1729]/95 hover:shadow-[0_12px_40px_-20px_rgba(59,130,246,0.3)] sm:p-6 ${accent.border}`}
              >
                {/* Subtle corner glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${accent.glow} via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Decorative corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-20 w-20 overflow-hidden"
                >
                  <div className="absolute right-[-21px] top-[13px] h-px w-24 rotate-45 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>

                {/* Category heading */}
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-5 w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#60a5fa] to-[#fbbf24] transition-all duration-300 group-hover:h-7" />

                    <h3
                      className={`truncate text-base font-semibold tracking-tight transition-colors duration-300 sm:text-lg ${accent.title}`}
                    >
                      {c.name}
                    </h3>
                  </div>

                  <span className="shrink-0 font-mono text-xs tabular-nums tracking-wider text-slate-600 transition-colors group-hover:text-[#fbbf24]/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {c.skills.map((s: any) => (
                    <span
                      key={s.id}
                      className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${accent.tag}`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-110 ${accent.icon}`}
                      >
                        <SkillIcon
                          name={s.icon || s.id}
                          className="text-sm"
                        />
                      </span>

                      <span>{s.name}</span>
                    </span>
                  ))}
                </div>

                {/* Bottom accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#3b82f6]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
