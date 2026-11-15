"use client";

import { useEffect, useState } from "react";
import type { SkillCategoryId } from "@/data/skills";

const LANG_SNIPPETS = [
  'df.groupby("region").size()',
  "const n: number = events.length",
  "SELECT count(*) FROM gdelt_events",
];

const RAG_STAGES = ["ingest", "embed", "retrieve", "generate"];
const FLOW_STEPS = ["Client", "Next.js", "FastAPI", "DB"];
const PIPE_STEPS = ["build", "test", "deploy"];

export default function CardSignature({
  variant,
  hex,
}: {
  variant: SkillCategoryId;
  hex: string;
}) {
  if (variant === "languages") {
    return (
      <div className="font-mono text-[10px]">
        <div className="mb-1.5 flex items-center gap-1.5 text-slate-600">
          <span className="h-1 w-1 rounded-full bg-emerald-400/70" />
          <span className="h-1 w-1 rounded-full bg-amber-400/70" />
          <span className="h-1 w-1 rounded-full bg-rose-400/70" />
          <span className="ml-1 tracking-wider">~/stack</span>
        </div>

        <div className="relative h-4 overflow-hidden">
          {LANG_SNIPPETS.map((snippet, index) => (
            <span
              key={snippet}
              className="sig-cycle absolute inset-0 truncate"
              style={{ animationDelay: `${index * 2.6}s` }}
            >
              <span className="text-slate-600">$ </span>
              <span style={{ color: hex }}>{snippet}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "web") {
    return (
      <div className="font-mono text-[9px] uppercase tracking-[0.12em]">
        <div className="flex items-center justify-between text-slate-500">
          {FLOW_STEPS.map((step) => (
            <span key={step} className="truncate">
              {step}
            </span>
          ))}
        </div>

        <div className="relative mt-2 h-px bg-white/10">
          <span
            aria-hidden="true"
            className="sig-packet absolute -top-[3px] h-[7px] w-[7px] rounded-full"
            style={{ backgroundColor: hex, boxShadow: `0 0 10px ${hex}` }}
          />
        </div>
      </div>
    );
  }

  if (variant === "aiml") {
    return (
      <div className="font-mono text-[9px] uppercase tracking-[0.12em]">
        <div className="flex items-center justify-between text-slate-500">
          {RAG_STAGES.map((stage, index) => (
            <span
              key={stage}
              className="sig-stage truncate"
              style={{
                animationDelay: `${index * 0.95}s`,
                ["--stage-color" as string]: hex,
              }}
            >
              {stage}
            </span>
          ))}
        </div>

        <div className="relative mt-2 h-px overflow-hidden bg-white/10">
          <span
            aria-hidden="true"
            className="sig-rag-fill absolute inset-y-0 left-0"
            style={{ background: `linear-gradient(to right, transparent, ${hex})` }}
          />
        </div>
      </div>
    );
  }

  if (variant === "data") {
    return <DataSignature hex={hex} />;
  }

  return (
    <div className="font-mono text-[9px] uppercase tracking-[0.12em]">
      <div className="flex items-center gap-2 text-slate-500">
        {PIPE_STEPS.map((step, index) => (
          <span key={step} className="flex items-center gap-1.5">
            <span
              className="sig-check inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border text-[8px]"
              style={{
                animationDelay: `${index * 0.85}s`,
                borderColor: `${hex}66`,
                color: hex,
              }}
            >
              ✓
            </span>
            <span className="truncate">{step}</span>
            {index < PIPE_STEPS.length - 1 && (
              <span className="h-px w-3 bg-white/15" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

function DataSignature({ hex }: { hex: string }) {
  const [rows, setRows] = useState(1240);
  const [latency, setLatency] = useState(8.4);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setRows((value) => value + 40 + Math.floor(Math.random() * 90));
      setLatency((value) => {
        const next = value + (Math.random() - 0.45) * 1.6;
        return Math.max(4.2, Math.min(14.8, Number(next.toFixed(1))));
      });
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="font-mono text-[10px]">
      <div className="truncate text-slate-600">
        <span style={{ color: hex }}>SELECT</span> count(*) <span style={{ color: hex }}>FROM</span>{" "}
        events
      </div>

      <div className="mt-1.5 flex items-center gap-3 text-slate-500">
        <span className="tabular-nums">
          rows <span className="text-slate-300">{rows.toLocaleString("en-US")}</span>
        </span>
        <span className="h-2.5 w-px bg-white/10" />
        <span className="tabular-nums">
          p95 <span className="text-slate-300">{latency.toFixed(1)}ms</span>
        </span>
      </div>
    </div>
  );
}
