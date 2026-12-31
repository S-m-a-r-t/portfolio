"use client";

import { useRef, type CSSProperties } from "react";
import { Briefcase, GraduationCap, Users, type LucideIcon } from "lucide-react";
import experience from "@/data/experience.json";
import leadership from "@/data/leadership.json";
import { useJourneyScroll } from "@/components/useJourneyScroll";

type JourneyEntry = {
  id: string;
  type: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  highlights?: string[];
  description?: string;
  tags?: string[];
};

const TYPE_META: Record<
  string,
  { label: string; icon: LucideIcon; accent: string; soft: string }
> = {
  internship: {
    label: "Internship",
    icon: Briefcase,
    accent: "#06b6d4",
    soft: "rgba(6, 182, 212, 0.12)",
  },
  mentorship: {
    label: "Mentorship",
    icon: GraduationCap,
    accent: "#f59e0b",
    soft: "rgba(245, 158, 11, 0.12)",
  },
  leadership: {
    label: "Leadership",
    icon: Users,
    accent: "#8b5cf6",
    soft: "rgba(139, 92, 246, 0.12)",
  },
};

const FALLBACK_META = {
  label: "Experience",
  icon: Briefcase,
  accent: "#38bdf8",
  soft: "rgba(56, 189, 248, 0.12)",
};

const metaFor = (type: string) => TYPE_META[type] ?? FALLBACK_META;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-09" -> "Sep 2025"; "2024" -> "2024"; missing -> "" */
const formatMonth = (value: string | null) => {
  if (!value) return "";
  const [year, month] = value.split("-");
  const index = Number(month) - 1;
  return MONTHS[index] ? `${MONTHS[index]} ${year}` : year;
};

/** Sortable score so year-only and year-month dates compare consistently. */
const toMonthIndex = (value: string | null) => {
  if (!value) return 0;
  const [year, month] = value.split("-");
  return Number(year) * 12 + (month ? Number(month) - 1 : 0);
};

function JourneyItem({
  entry,
  progress,
}: {
  entry: JourneyEntry;
  progress: number;
}) {
  const meta = metaFor(entry.type);
  const Icon = meta.icon;
  const highlights = entry.highlights ?? [];

  return (
    <li
      className="journey-item relative"
      style={{
        "--accent": meta.accent,
        "--accent-soft": meta.soft,
        "--node-progress": progress,
      } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="journey-node absolute -left-[31px] md:-left-[39px] top-5 h-4 w-4 rounded-full bg-[#090d16] border-2"
        style={{ borderColor: meta.accent }}
      >
        <span className="journey-node-glow" />
      </span>

      <span
        aria-hidden="true"
        className="journey-connector absolute top-[27px] -left-[30px] h-px w-[30px] md:-left-[38px] md:w-[38px]"
      />

      <div className="journey-card rounded-xl p-6 md:p-7">
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#94a3b8] mb-2">
            <span className="text-[#38bdf8] font-semibold tracking-tight">
              <time dateTime={entry.startDate}>
                {formatMonth(entry.startDate)}
              </time>{" "}
              — {entry.current ? "Present" : formatMonth(entry.endDate)}
            </span>

            <span className="flex items-center gap-2">
              {entry.current && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 bg-[#22c55e]/10 px-2.5 py-0.5 text-[#4ade80] shadow-[0_0_18px_-6px_rgba(74,222,128,0.6)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#4ade80]"
                  />
                  Current
                </span>
              )}
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5"
                style={{
                  color: meta.accent,
                  borderColor: `${meta.accent}4d`,
                  backgroundColor: meta.soft,
                }}
              >
                <Icon aria-hidden="true" size={12} strokeWidth={2.5} />
                {meta.label}
              </span>
            </span>
          </div>

          <h3 className="text-xl font-bold text-white">
            {entry.role}
          </h3>
          <p className="text-[#f59e0b] font-medium text-sm mt-0.5">
            {entry.organization}
          </p>

          {highlights.length > 0 ? (
            <ul className="mt-4 space-y-2">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  data-journey-detail
                  className="flex gap-2.5 text-sm text-[#cbd5e1] leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: meta.accent,
                      boxShadow: `0 0 8px -1px ${meta.accent}`,
                    }}
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          ) : (
            entry.description && (
              <p data-journey-detail className="mt-3 text-sm text-[#cbd5e1] leading-relaxed">
                {entry.description}
              </p>
            )
          )}

          {entry.tags && entry.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  data-journey-detail
                  className="rounded border border-[#1e293b] bg-[#182238]/80 px-2 py-0.5 font-mono text-xs text-[#94a3b8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Journey() {
  const section = useRef<HTMLElement>(null);
  useJourneyScroll(section);
  const journey = (
    [...experience.entries, ...leadership.entries] as JourneyEntry[]
  ).sort((a, b) => {
    const byStart = toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
    return byStart !== 0
      ? byStart
      : toMonthIndex(b.endDate) - toMonthIndex(a.endDate);
  });

  return (
    <section ref={section} id="journey" aria-labelledby="journey-title" className="journey-section relative z-10 mx-auto py-20">
      <div className="journey-stage">
        <header className="journey-heading mb-12">
          <div className="text-xs font-mono font-semibold text-[#8b5cf6] uppercase tracking-wider mb-1.5">
            {"// 03. Experience & Leadership"}
          </div>
          <h2 id="journey-title" className="text-3xl font-bold tracking-tight text-white">
            Professional Journey
          </h2>
          <p className="text-[#94a3b8] text-sm mt-1">
            Timeline of work, leadership roles, and technical impact.
          </p>
          <span
            aria-hidden="true"
            className="mt-4 block h-px w-28 bg-gradient-to-r from-[#8b5cf6] via-[#06b6d4] to-transparent"
          />
        </header>

        <div className="journey-body relative">
          <span aria-hidden="true" className="journey-rail absolute left-0 top-2 bottom-2 w-[2px] rounded-full">
            <span className="journey-rail-fill absolute inset-0 rounded-full" />
          </span>
          <ol className="journey-list relative pl-6 md:pl-8" aria-label="Experience and leadership timeline">
            {journey.map((entry, index) => (
              <JourneyItem
                key={entry.id}
                entry={entry}
                progress={index / Math.max(journey.length - 1, 1)}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
