import Image from "next/image";
import { Project } from "../data/portfolio";

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  return (
    <div className={`project-cover-frame ${compact ? "is-compact" : ""}`}>
      <div className="project-cover-media">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          sizes={
            compact
              ? "(max-width: 920px) 100vw, 560px"
              : "(max-width: 860px) 100vw, 760px"
          }
          className="project-cover-img"
        />
      </div>

      <div className="project-cover-meta">
        <span className="project-cover-label">{project.coverLabel}</span>
        <span
          className={`project-cover-badge ${
            project.id === "graharatna" ? "is-warm" : ""
          }`}
        >
          {project.coverBadge}
        </span>
      </div>
    </div>
  );
}
