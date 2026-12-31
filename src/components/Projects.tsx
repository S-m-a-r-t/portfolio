"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Database, MessageSquare, Repeat2, ShieldCheck } from "lucide-react";
import projects from "@/data/projects.json";
import ProjectTiltCard from "./ProjectTiltCard";
import styles from "./Projects.module.css";

const categories = ["All", ...new Set(projects.projects.map(({ category }) => category))];
type Project = (typeof projects.projects)[number];

const pipeline = [
  { label: "Question", Icon: MessageSquare },
  { label: "ReAct loop", Icon: Repeat2 },
  { label: "Safe SQL", Icon: ShieldCheck },
  { label: "DuckDB", Icon: Database },
];

function ProjectTags({ tags }: { tags: string[] }) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const remaining = tags.slice(5);
  const expanded = hovered || focused || pinned;

  return (
    <div className={styles.tags} onPointerLeave={() => setHovered(false)}>
      {tags.slice(0, 5).map((tag) => <span className={styles.tag} key={tag}>{tag}</span>)}
      {remaining.length > 0 && (
        <div
          className={styles.moreTags}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(true);
          }}
        >
          <button
            type="button"
            className={styles.tagToggle}
            aria-label={`Show ${remaining.length} more technologies`}
            aria-controls={id}
            aria-expanded={expanded}
            onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
            onClick={() => {
              if (pinned) {
                setHovered(false);
                setFocused(false);
              }
              setPinned(!pinned);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && expanded) {
                setFocused(false);
                setHovered(false);
                setPinned(false);
              }
            }}
          >
            +{remaining.length}
          </button>
          <div id={id} className={styles.popover} hidden={!expanded}>
            {remaining.map((tag) => <span className={styles.tag} key={tag}>{tag}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, strip }: { project: Project; strip: boolean }) {
  const analyst = project.id === "proj-1";
  const stat = project.id === "proj-2" ? "240GB GDELT"
    : project.id === "proj-4" ? "~90% accuracy"
    : null;
  const hasLinks = project.github || project.live;

  return (
    <ProjectTiltCard strip={strip} labelledBy={`project-${project.id}`}>
      <div className={styles.main}>
        <div className={styles.heading}>
          <h3 id={`project-${project.id}`}>{project.title}</h3>
          {project.featured && <span className={styles.badge}>★ featured</span>}
        </div>
        <div className={styles.body}>
          <p className={styles.summary}>{project.summary}</p>
          {project.problem && (
            <div className={styles.problem}>
              <span>Problem</span>
              <p>{project.problem}</p>
            </div>
          )}
        </div>
        {analyst && (
          <figure className={styles.pipeline} aria-label="Question to ReAct loop to safe SQL to DuckDB">
            {pipeline.map(({ label, Icon }, index) => (
              <div className={styles.step} key={label}>
                {index > 0 && <ArrowRight className={styles.stepArrow} aria-hidden="true" />}
                <Icon className={styles.stepIcon} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </figure>
        )}
        {stat && <p className={styles.stat}>{stat}</p>}
      </div>
      <div className={styles.details}>
        <ProjectTags tags={project.stack} />
        {hasLinks && (
          <div className={styles.links}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">Source Code ↗</a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
            )}
          </div>
        )}
      </div>
    </ProjectTiltCard>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const grid = useRef<HTMLDivElement>(null);
  const previousRects = useRef(new Map<string, DOMRect>());
  const visible = filter === "All" ? projects.projects
    : projects.projects.filter(({ category }) => category === filter);

  function selectFilter(category: string) {
    if (category === filter) return;
    previousRects.current = new Map(
      Array.from(grid.current?.querySelectorAll<HTMLElement>("[data-project]") ?? [], (tile) =>
        [tile.id, tile.getBoundingClientRect()],
      ),
    );
    setFilter(category);
  }

  useLayoutEffect(() => {
    const before = previousRects.current;
    if (!before.size) return;
    previousRects.current = new Map();
    const tiles = Array.from(grid.current?.querySelectorAll<HTMLElement>("[data-project]") ?? []);
    // Measure the new layout without transforms from an interrupted transition.
    tiles.forEach((tile) => tile.getAnimations().forEach((animation) => animation.cancel()));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const after = tiles.map((tile) => tile.getBoundingClientRect());

    tiles.forEach((tile, index) => {
      const old = before.get(tile.id);
      if (!old) {
        tile.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], {
          duration: 220,
          easing: "ease-out",
        });
        return;
      }
      const next = after[index];
      const x = old.left - next.left;
      const y = old.top - next.top;
      const scaleX = old.width / next.width;
      const scaleY = old.height / next.height;
      if (x === 0 && y === 0 && scaleX === 1 && scaleY === 1) return;
      tile.animate([
        { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})` },
        { transform: "none" },
      ], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }, [filter]);

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>{"// 02. Engineering Work"}</p>
          <h2 id="projects-title">Featured Projects</h2>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => selectFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div ref={grid} className={styles.grid} data-count={visible.length}>
        {visible.map((project, index) => (
          <div className={styles.tile} id={`tile-${project.id}`} key={project.id} data-project={project.id}>
            <ProjectCard project={project} strip={project.id === "proj-4" && (index === 3 || visible.length === 1)} />
          </div>
        ))}
        {visible.length === 0 && <p className={styles.empty}>No projects found in this category.</p>}
      </div>
    </section>
  );
}
