import React from "react";

interface SkillIconProps {
  name: string;
  className?: string;
  fallbackText?: string;
}

// Map skill IDs and technology names to corresponding Bootstrap Icons
const BOOTSTRAP_ICON_MAP: Record<string, string> = {
  // Programming Languages
  python: "bi-filetype-py",
  py: "bi-filetype-py",
  java: "bi-filetype-java",
  jv: "bi-filetype-java",
  javascript: "bi-filetype-js",
  js: "bi-filetype-js",
  typescript: "bi-filetype-tsx",
  ts: "bi-filetype-tsx",
  sql: "bi-database-fill",
  sq: "bi-database-fill",
  "html-css": "bi-filetype-html",
  html: "bi-filetype-html",
  css: "bi-filetype-css",
  hc: "bi-filetype-html",

  // Frameworks & Web Development
  nextjs: "bi-triangle-half",
  next: "bi-triangle-half",
  nx: "bi-triangle-half",
  nodejs: "bi-hexagon-fill",
  node: "bi-hexagon-fill",
  nd: "bi-hexagon-fill",
  express: "bi-hdd-network",
  ex: "bi-hdd-network",
  fastapi: "bi-lightning-charge-fill",
  fa: "bi-lightning-charge-fill",
  flutter: "bi-phone",
  fl: "bi-phone",
  tailwind: "bi-wind",
  tailwindcss: "bi-wind",
  tw: "bi-wind",
  streamlit: "bi-speedometer2",
  st: "bi-speedometer2",
  rest: "bi-arrow-left-right",
  "rest apis": "bi-arrow-left-right",
  ra: "bi-arrow-left-right",

  // AI / Machine Learning
  tensorflow: "bi-cpu-fill",
  tf: "bi-cpu-fill",
  keras: "bi-grid-3x3-gap-fill",
  kr: "bi-grid-3x3-gap-fill",
  sklearn: "bi-gear-wide-connected",
  scikitlearn: "bi-gear-wide-connected",
  "scikit-learn": "bi-gear-wide-connected",
  sk: "bi-gear-wide-connected",
  opencv: "bi-eye-fill",
  oc: "bi-eye-fill",
  mediapipe: "bi-camera-video",
  mp: "bi-camera-video",
  pandas: "bi-table",
  pd: "bi-table",
  numpy: "bi-calculator",
  np: "bi-calculator",
  matplotlib: "bi-graph-up",
  mt: "bi-graph-up",
  seaborn: "bi-bar-chart-fill",
  sb: "bi-bar-chart-fill",
  rag: "bi-search-heart",
  rg: "bi-search-heart",
  gemini: "bi-stars",
  gm: "bi-stars",

  // Databases & Data
  neo4j: "bi-diagram-3-fill",
  n4: "bi-diagram-3-fill",
  mongodb: "bi-database-fill-gear",
  mg: "bi-database-fill-gear",
  mysql: "bi-database-check",
  my: "bi-database-check",
  duckdb: "bi-database-down",
  dk: "bi-database-down",
  clickhouse: "bi-bar-chart-steps",
  ch: "bi-bar-chart-steps",

  // Developer Tools & Infrastructure
  git: "bi-git",
  gt: "bi-git",
  github: "bi-github",
  gh: "bi-github",
  docker: "bi-box-seam-fill",
  kubernetes: "bi-compass",
  k8: "bi-compass",
  k8s: "bi-compass",
  cicd: "bi-infinity",
  ci: "bi-infinity",
  gcp: "bi-cloud-fill",
  gc: "bi-cloud-fill",
  googlecloud: "bi-cloud-fill",
  vercel: "bi-triangle-fill",
  vc: "bi-triangle-fill",
  vite: "bi-lightning-fill",
  vi: "bi-lightning-fill",
  figma: "bi-vector-pen",
  fg: "bi-vector-pen",
  vscode: "bi-code-square",
  vs: "bi-code-square",
};

export default function SkillIcon({ name, className = "", fallbackText }: SkillIconProps) {
  const normalized = (name || "").toLowerCase().trim();

  // React has no Bootstrap Icons glyph, so draw it inline.
  if (normalized === "react" || normalized === "re") {
    return (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        aria-hidden="true"
        className={`${className} h-[1em] w-[1em]`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle r="2.05" fill="currentColor" stroke="none" />
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </svg>
    );
  }

  // If icon is an image URL
  if (normalized.startsWith("http://") || normalized.startsWith("https://") || normalized.startsWith("/")) {
    return (
      <img
        src={name}
        alt={fallbackText || name}
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // If already a bootstrap icon class (e.g. "bi-filetype-py" or "bi bi-filetype-py")
  let biClass = "";
  if (normalized.startsWith("bi bi-")) {
    biClass = normalized.replace("bi ", "");
  } else if (normalized.startsWith("bi-")) {
    biClass = normalized;
  } else if (BOOTSTRAP_ICON_MAP[normalized]) {
    biClass = BOOTSTRAP_ICON_MAP[normalized];
  }

  if (biClass) {
    return <i className={`bi ${biClass} ${className} inline-flex items-center justify-center leading-none`} aria-hidden="true" />;
  }

  // Fallback for custom abbreviations or unknown icons
  if (fallbackText) {
    return <span className="font-mono text-[10px] font-bold">{fallbackText}</span>;
  }

  return <i className={`bi bi-code-slash ${className} inline-flex items-center justify-center leading-none`} aria-hidden="true" />;
}
