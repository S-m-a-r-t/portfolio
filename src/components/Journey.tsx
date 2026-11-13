import experience from "@/data/experience.json";
import leadership from "@/data/leadership.json";

export default function Journey() {
  const journey = [...experience.entries, ...leadership.entries].sort((a: any, b: any) =>
    (b.startDate || "").localeCompare(a.startDate || "")
  );

  return (
      <section id="journey" className="relative z-10 mx-auto w-[80%] px-4 py-20">
        <div className="mb-10">
          <div className="text-xs font-mono font-semibold text-[#8b5cf6] uppercase tracking-wider mb-1.5">
            // 03. Experience &amp; Leadership
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Professional Journey</h2>
          <p className="text-[#94a3b8] text-sm mt-1">Timeline of work, leadership roles, and technical impact.</p>
        </div>

        <div className="relative border-l-2 border-gradient pl-6 md:pl-8 space-y-8 before:absolute before:left-[-2px] before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-[#3b82f6] before:via-[#06b6d4] before:to-[#8b5cf6]">
          {journey.map((e: any) => (
            <div key={e.id} className="relative group">
              <span className="absolute -left-[31px] md:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-[#090d16] border-2 border-[#06b6d4] group-hover:bg-[#06b6d4] group-hover:scale-125 transition-all" />

              <div className="card-glow rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#94a3b8] mb-2">
                  <span className="text-[#38bdf8] font-semibold">
                    {e.startDate} — {e.current ? "Present" : e.endDate}
                  </span>
                  <span className="rounded-full border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-2.5 py-0.5 text-[#fbbf24]">
                    {e.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#60a5fa] transition-colors">
                  {e.role}
                </h3>
                <p className="text-[#f59e0b] font-medium text-sm mt-0.5">{e.organization}</p>
                <p className="mt-3 text-sm text-[#cbd5e1] leading-relaxed">{e.description}</p>

                {e.tags && e.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.tags.map((t: string) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2 py-0.5 rounded bg-[#182238] border border-[#1e293b] text-[#94a3b8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
  );
}
