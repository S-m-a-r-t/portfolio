import education from "@/data/education.json";
import achievements from "@/data/achievements.json";

export default function Education() {
  return (
      <section id="education" className="relative z-10 mx-auto w-[80%] px-4 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <div className="mb-6">
            <div className="text-xs font-mono font-semibold text-[#06b6d4] uppercase tracking-wider mb-1.5">
              // 04. Academics
            </div>
            <h2 className="text-2xl font-bold text-white">Education</h2>
          </div>

          <div className="space-y-4">
            {education.entries.map((e: any) => (
              <div key={e.id} className="card-glow rounded-xl p-5 hover:border-[#06b6d4]/40 transition-all">
                <h3 className="text-lg font-bold text-white">{e.institution}</h3>
                <p className="text-[#fbbf24] text-sm font-medium mt-0.5">
                  {e.degree} · {e.field}
                </p>
                <p className="text-xs font-mono text-[#64748b] mt-1">
                  {e.startDate} — {e.current ? "Present" : e.endDate}
                </p>
                {e.cgpa && <p className="text-xs font-mono text-[#64748b] mt-1">CGPA: {e.cgpa}</p>}
                {e.coursework?.length > 0 && (
                  <p className="mt-3 text-xs text-[#94a3b8] leading-relaxed">
                    <span className="font-semibold text-[#cbd5e1]">Key Coursework:</span>{" "}
                    {e.coursework.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div id="achievements">
          <div className="mb-6">
            <div className="text-xs font-mono font-semibold text-[#f59e0b] uppercase tracking-wider mb-1.5">
              // 05. Recognition
            </div>
            <h2 className="text-2xl font-bold text-white">Achievements</h2>
          </div>

          <div className="space-y-4">
            {achievements.entries.map((a: any) => (
              <div key={a.id} className="card-glow rounded-xl p-5 hover:border-[#f59e0b]/40 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{a.title}</h3>
                  <span className="text-xs font-mono text-[#f59e0b] bg-[#f59e0b]/10 border border-[#f59e0b]/20 px-2 py-0.5 rounded">
                    {a.date}
                  </span>
                </div>
                <p className="text-[#38bdf8] text-sm mt-0.5">{a.issuer}</p>
                <p className="mt-2 text-sm text-[#cbd5e1] leading-relaxed">{a.description}</p>
                {a.url && (
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-mono text-[#60a5fa] hover:text-[#38bdf8] transition-colors"
                  >
                    <span>View Credential</span> ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
