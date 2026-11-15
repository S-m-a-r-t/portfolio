export type SkillLevel = "daily" | "comfortable" | "exploring";

export type ProjectId =
  | "analystai"
  | "geosence"
  | "promcom"
  | "sign-language"
  | "diabetes"
  | "wanderlust"
  | "hungerx"
  | "kipinn"
  | "telegram"
  | "landcover"
  | "miniats";

export type Skill = {
  id: string;
  name: string;
  icon: string;
  level: SkillLevel;
  learning?: boolean;
  projects: ProjectId[];
  note: string;
};

export type SkillCategoryId = "languages" | "web" | "aiml" | "data" | "tools";

export type SkillCategory = {
  id: SkillCategoryId;
  name: string;
  skills: Skill[];
};

export const PROJECTS: Record<ProjectId, string> = {
  analystai: "AnalystAI",
  geosence: "GeoSence",
  promcom: "Promcom",
  "sign-language": "Sign Language Interpreter",
  diabetes: "Diabetes Prediction",
  wanderlust: "WanderLust",
  hungerx: "HungerX",
  kipinn: "Kipinn backend",
  telegram: "Telegram Monitoring Agent",
  landcover: "Land-Cover Pipeline",
  miniats: "Mini ATS",
};

/** Projects offered as filter pills, in display order. */
export const FILTER_PROJECTS: ProjectId[] = [
  "analystai",
  "geosence",
  "promcom",
  "kipinn",
  "telegram",
  "landcover",
  "miniats",
];

export const LEVELS: Record<
  SkillLevel,
  { label: string; segments: number; hint: string }
> = {
  daily: { label: "Daily driver", segments: 3, hint: "Shipped with it recently" },
  comfortable: { label: "Comfortable", segments: 2, hint: "Used in real projects" },
  exploring: { label: "Exploring", segments: 1, hint: "Learning / side quests" },
};

export const LEVEL_ORDER: SkillLevel[] = ["daily", "comfortable", "exploring"];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Programming Languages",
    skills: [
      {
        id: "python",
        name: "Python",
        icon: "bi-filetype-py",
        level: "daily",
        projects: ["analystai", "geosence", "landcover", "telegram", "miniats", "diabetes"],
        note: "Backend services, ETL and the ML pipelines behind GeoSence and AnalystAI.",
      },
      {
        id: "java",
        name: "Java",
        icon: "bi-filetype-java",
        level: "comfortable",
        projects: ["miniats"],
        note: "OOP fundamentals and DSA practice; used for the Mini ATS service.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: "bi-filetype-js",
        level: "daily",
        projects: ["hungerx", "wanderlust", "promcom"],
        note: "Interactive front-ends and Node scripting across the full-stack projects.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: "bi-filetype-tsx",
        level: "daily",
        projects: ["telegram", "kipinn"],
        note: "Typed Next.js and Node code; my default for anything with a UI.",
      },
      {
        id: "sql",
        name: "SQL",
        icon: "bi-database-fill",
        level: "daily",
        projects: ["analystai", "geosence", "kipinn"],
        note: "Analytical queries and schema work across DuckDB, MySQL and ClickHouse.",
      },
      {
        id: "html-css",
        name: "HTML/CSS",
        icon: "bi-filetype-html",
        level: "daily",
        projects: ["hungerx", "promcom"],
        note: "Semantic markup and layout systems, from HungerX to Tailwind-built UIs.",
      },
    ],
  },
  {
    id: "web",
    name: "Frameworks & Web Development",
    skills: [
      {
        id: "react",
        name: "React",
        icon: "react",
        level: "daily",
        projects: ["analystai", "promcom"],
        note: "Component architecture, hooks and state for the AnalystAI dashboard.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        icon: "bi-triangle-half",
        level: "daily",
        projects: ["promcom"],
        note: "App Router pages, server/client boundaries and Vercel deployments.",
      },
      {
        id: "nodejs",
        name: "Node.js",
        icon: "bi-hexagon-fill",
        level: "daily",
        projects: ["kipinn", "wanderlust", "promcom", "telegram"],
        note: "REST APIs, auth flows and background workers.",
      },
      {
        id: "express",
        name: "Express",
        icon: "bi-hdd-network",
        level: "comfortable",
        projects: ["kipinn", "wanderlust", "promcom"],
        note: "Route, controller and middleware layers for the Node APIs.",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        icon: "bi-lightning-charge-fill",
        level: "comfortable",
        projects: ["analystai", "miniats"],
        note: "Typed Python services with Pydantic models and async routes.",
      },
      {
        id: "flutter",
        name: "Flutter",
        icon: "bi-phone",
        level: "exploring",
        learning: true,
        projects: [],
        note: "Cross-platform experiments; still the shallowest skill on this list.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        icon: "bi-wind",
        level: "daily",
        projects: ["promcom"],
        note: "Token-driven UI work; this portfolio is styled with it end to end.",
      },
      {
        id: "streamlit",
        name: "Streamlit",
        icon: "bi-speedometer2",
        level: "comfortable",
        projects: ["geosence"],
        note: "Fast internal UIs for data and RAG demos.",
      },
      {
        id: "rest",
        name: "REST APIs",
        icon: "bi-arrow-left-right",
        level: "daily",
        projects: ["kipinn", "promcom", "telegram"],
        note: "Versioned, validated API contracts consumed by web and mobile clients.",
      },
    ],
  },
  {
    id: "aiml",
    name: "AI / Machine Learning",
    skills: [
      {
        id: "tensorflow",
        name: "TensorFlow",
        icon: "bi-cpu-fill",
        level: "comfortable",
        projects: ["sign-language", "diabetes"],
        note: "MobileNetV2 transfer learning for the sign-language interpreter.",
      },
      {
        id: "keras",
        name: "Keras",
        icon: "bi-grid-3x3-gap-fill",
        level: "comfortable",
        projects: ["sign-language", "diabetes"],
        note: "Model definitions, callbacks and training loops.",
      },
      {
        id: "sklearn",
        name: "Scikit-learn",
        icon: "bi-gear-wide-connected",
        level: "daily",
        projects: ["diabetes", "landcover"],
        note: "Benchmarking classifiers and building preprocessing pipelines.",
      },
      {
        id: "opencv",
        name: "OpenCV",
        icon: "bi-eye-fill",
        level: "comfortable",
        projects: ["sign-language"],
        note: "Frame capture and hand-region preprocessing in real time.",
      },
      {
        id: "mediapipe",
        name: "MediaPipe",
        icon: "bi-camera-video",
        level: "comfortable",
        projects: ["sign-language"],
        note: "Landmark extraction for gesture input.",
      },
      {
        id: "pandas",
        name: "Pandas",
        icon: "bi-table",
        level: "daily",
        projects: ["diabetes", "landcover", "analystai"],
        note: "Cleaning, joins and feature tables before anything hits a model.",
      },
      {
        id: "numpy",
        name: "NumPy",
        icon: "bi-calculator",
        level: "daily",
        projects: ["diabetes", "landcover"],
        note: "Vectorised math underneath the training pipelines.",
      },
      {
        id: "matplotlib",
        name: "Matplotlib",
        icon: "bi-graph-up",
        level: "comfortable",
        projects: ["diabetes"],
        note: "Model comparison charts and EDA plots.",
      },
      {
        id: "seaborn",
        name: "Seaborn",
        icon: "bi-bar-chart-fill",
        level: "comfortable",
        projects: ["diabetes"],
        note: "Correlation heatmaps for the diabetes risk study.",
      },
      {
        id: "rag",
        name: "RAG Systems",
        icon: "bi-search-heart",
        level: "daily",
        projects: ["analystai", "geosence"],
        note: "Retrieval pipelines with dynamic k-NN over vector stores.",
      },
      {
        id: "gemini",
        name: "Gemini API",
        icon: "bi-stars",
        level: "daily",
        projects: ["analystai", "geosence"],
        note: "Tool-calling agents and structured analysis generation.",
      },
    ],
  },
  {
    id: "data",
    name: "Databases & Data",
    skills: [
      {
        id: "neo4j",
        name: "Neo4j",
        icon: "bi-diagram-3-fill",
        level: "comfortable",
        projects: ["promcom"],
        note: "Relationship modelling and Cypher compatibility matching.",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        icon: "bi-database-fill-gear",
        level: "comfortable",
        projects: ["wanderlust"],
        note: "Document schemas for posts, reviews and listings.",
      },
      {
        id: "mysql",
        name: "MySQL",
        icon: "bi-database-check",
        level: "comfortable",
        projects: ["kipinn"],
        note: "Relational schema design and query tuning for the API.",
      },
      {
        id: "duckdb",
        name: "DuckDB",
        icon: "bi-database-down",
        level: "daily",
        projects: ["analystai", "geosence", "landcover"],
        note: "In-process analytics over Parquet; the engine behind AnalystAI.",
      },
      {
        id: "clickhouse",
        name: "ClickHouse",
        icon: "bi-bar-chart-steps",
        level: "comfortable",
        projects: ["geosence"],
        note: "Columnar storage for GDELT-scale event queries.",
      },
    ],
  },
  {
    id: "tools",
    name: "Developer Tools & Infrastructure",
    skills: [
      {
        id: "git",
        name: "Git",
        icon: "bi-git",
        level: "daily",
        projects: ["analystai", "geosence", "promcom"],
        note: "Branching, rebases and history hygiene across every repo.",
      },
      {
        id: "github",
        name: "GitHub",
        icon: "bi-github",
        level: "daily",
        projects: ["geosence", "promcom", "wanderlust"],
        note: "Pull requests, Actions and repo management.",
      },
      {
        id: "docker",
        name: "Docker",
        icon: "bi-box-seam-fill",
        level: "comfortable",
        projects: ["analystai", "geosence"],
        note: "Reproducible local stacks for the RAG and analyst services.",
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        icon: "bi-compass",
        level: "exploring",
        learning: true,
        projects: [],
        note: "Working through deployments, services and ingress; not yet in production.",
      },
      {
        id: "cicd",
        name: "CI/CD",
        icon: "bi-infinity",
        level: "comfortable",
        projects: ["analystai"],
        note: "GitHub Actions pipelines for lint, test and build gates.",
      },
      {
        id: "gcp",
        name: "GCP",
        icon: "bi-cloud-fill",
        level: "comfortable",
        projects: ["landcover"],
        note: "Storage and compute for the land-cover pipeline.",
      },
      {
        id: "vercel",
        name: "Vercel",
        icon: "bi-triangle-fill",
        level: "comfortable",
        projects: ["promcom"],
        note: "Preview deployments and edge hosting for Next.js apps.",
      },
      {
        id: "vite",
        name: "Vite",
        icon: "bi-lightning-fill",
        level: "exploring",
        projects: [],
        note: "Fast local dev server for smaller React experiments.",
      },
      {
        id: "figma",
        name: "Figma",
        icon: "bi-vector-pen",
        level: "comfortable",
        projects: [],
        note: "Wireframes and layout passes before writing components.",
      },
      {
        id: "vscode",
        name: "VS Code",
        icon: "bi-code-square",
        level: "daily",
        projects: [],
        note: "Primary editor, debugger and notebook host.",
      },
    ],
  },
];

export const ALL_SKILLS: Skill[] = skillCategories.flatMap((c) => c.skills);

export const projectLabel = (id: ProjectId) => PROJECTS[id];
