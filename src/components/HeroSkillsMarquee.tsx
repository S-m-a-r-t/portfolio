import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import { LuArrowLeftRight, LuDatabase, LuInfinity } from "react-icons/lu";
import {
  SiClickhouse,
  SiDocker,
  SiDuckdb,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiKeras,
  SiKubernetes,
  SiMediapipe,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { ALL_SKILLS, type Skill } from "@/data/skills";
import styles from "./HeroSkillsMarquee.module.css";

const icons: Partial<Record<string, IconType>> = {
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: LuDatabase,
  "html-css": SiHtml5,
  react: SiReact,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  fastapi: SiFastapi,
  flutter: SiFlutter,
  tailwind: SiTailwindcss,
  streamlit: SiStreamlit,
  rest: LuArrowLeftRight,
  tensorflow: SiTensorflow,
  keras: SiKeras,
  sklearn: SiScikitlearn,
  opencv: SiOpencv,
  mediapipe: SiMediapipe,
  pandas: SiPandas,
  numpy: SiNumpy,
  gemini: SiGooglegemini,
  neo4j: SiNeo4J,
  mongodb: SiMongodb,
  mysql: SiMysql,
  duckdb: SiDuckdb,
  clickhouse: SiClickhouse,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  cicd: LuInfinity,
  gcp: SiGooglecloud,
  vercel: SiVercel,
  vite: SiVite,
  figma: SiFigma,
  vscode: VscVscode,
};

const strips = [0, 1].map((parity) => ALL_SKILLS.filter((_, index) => index % 2 === parity));

function SkillStrip({ skills }: { skills: Skill[] }) {
  return (
    <div className={styles.strip}>
      <div className={styles.track}>
        {[false, true].map((duplicate) => (
          <ul
            key={duplicate ? "loop-copy" : "skills"}
            className={styles.group}
            role="list"
            aria-hidden={duplicate || undefined}
          >
            {skills.map(({ id, name }) => {
              const Icon = icons[id];
              return (
                <li className={styles.pill} key={id}>
                  {Icon && <Icon size={13} aria-hidden="true" focusable="false" />}
                  {name}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function HeroSkillsMarquee() {
  return (
    <div
      className={styles.marquee}
      role="group"
      aria-label="Technical skills"
      tabIndex={0}
    >
      {strips.map((skills, index) => (
        <SkillStrip key={index} skills={skills} />
      ))}
    </div>
  );
}
