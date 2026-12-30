"use client";

import { useEffect } from "react";
import { PROFILE, Project } from "../data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CloseIcon, GitHubIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisuals";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (context: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onInquire,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="modal-kicker">
              CASE STUDY {project.number} · {project.category}
            </p>
            <h3 id="case-study-title" className="modal-title">
              {project.title}
            </h3>
            <p className="modal-subtitle">{project.subtitle}</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <CloseIcon className="icon-sm" />
          </button>
        </div>

        <div className="modal-scroll">
          <div className="modal-visual">
            <ProjectVisual project={project} />
            <p className="modal-caption">
              Visual showcase preview highlighting {project.title}’s responsive interface and client deliverables.
            </p>
          </div>

          <div className="modal-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="modal-metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="modal-story">
            <div className="modal-story-block">
              <h4>The Challenge</h4>
              <p>{project.problem}</p>
            </div>
            <div className="modal-story-block">
              <h4>The Approach</h4>
              <p>{project.approach}</p>
            </div>
            <div className="modal-story-block">
              <h4>The Result</h4>
              <p>{project.outcome}</p>
            </div>
          </div>

          <div className="modal-highlights">
            {project.highlights.map((item) => (
              <div key={item.label} className="modal-highlight-item">
                <span>{item.label}</span>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="modal-section">
            <h4>Key Contributions</h4>
            <ul className="modal-check-list">
              {project.contributions.map((point) => (
                <li key={point}>
                  <CheckIcon className="icon-xs" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4>Technologies Used</h4>
            <div className="chip-row">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onInquire(project.inquiryContext);
              onClose();
            }}
          >
            Build something similar
            <ArrowUpRightIcon className="icon-xs" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Visit Live Site
              <ArrowUpRightIcon className="icon-xs" />
            </a>
          )}

          <a
            href={project.repoUrl || PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <GitHubIcon className="icon-xs" />
            {project.repoUrl ? "View Source" : "Explore GitHub"}
          </a>
        </div>
      </div>
    </div>
  );
}
