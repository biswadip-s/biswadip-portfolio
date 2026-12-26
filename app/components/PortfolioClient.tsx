"use client";

import Image from "next/image";
import {
  CSSProperties,
  FormEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import {
  ABOUT_HIGHLIGHTS,
  CERTIFICATES,
  CLIENT_FAQS,
  CLIENT_GUARANTEES,
  COURSEWORK,
  EDUCATION,
  IMPACT_STATS,
  LANGUAGES,
  NAVIGATION,
  PROCESS_STEPS,
  PROFILE,
  Project,
  ProjectFilter,
  PROJECTS,
  RECRUITER_SNAPSHOT,
  ROTATING_ROLES,
  SERVICES,
  SkillIconKey,
  SKILLS,
  SOFT_SKILLS,
} from "../data/portfolio";
import { BiswaChat } from "./BiswaChat";
import { CaseStudyModal } from "./CaseStudyModal";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  DatabaseIcon,
  DownloadIcon,
  GitHubIcon,
  GraduationCapIcon,
  InstagramIcon,
  LayoutIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingBagIcon,
  SparkIcon,
  TerminalIcon,
} from "./Icons";
import { ProjectVisual } from "./ProjectVisuals";

type InquiryMode = "freelance" | "fulltime";

function renderSkillIcon(key: SkillIconKey) {
  switch (key) {
    case "code":
      return <CodeIcon className="icon-md" />;
    case "layout":
      return <LayoutIcon className="icon-md" />;
    case "database":
      return <DatabaseIcon className="icon-md" />;
    case "bag":
      return <ShoppingBagIcon className="icon-md" />;
    case "spark":
      return <SparkIcon className="icon-md" />;
    case "terminal":
      return <TerminalIcon className="icon-md" />;
  }
}

export function PortfolioClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [roleIndex, setRoleIndex] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategory === projectFilter);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [inquiryMode, setInquiryMode] = useState<InquiryMode>("freelance");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [contextField, setContextField] = useState("Shopify Store / Web App");
  const [timelineOrCompany, setTimelineOrCompany] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);

  /* Rotate hero role smoothly every 2.8s */
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % ROTATING_ROLES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  /* Scroll progress + active section spy */
  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "services",
      "work",
      "skills",
      "education",
      "contact",
    ];

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setShowTopButton(y > 680 && maxScroll - y > 140);
      setProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (y >= el.offsetTop - 220) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-reveal observer for crisp staggered entrances */
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Mobile menu body lock + Escape key */
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const jumpToContact = (mode: InquiryMode, context?: string) => {
    setInquiryMode(mode);
    if (context) {
      setContextField(context);
    } else if (mode === "freelance") {
      setContextField("Shopify Store / Web App");
    } else {
      setContextField("Entry-Level Software Developer");
    }
    setSubmittedBrief(null);
    setFormError("");
    setMenuOpen(false);

    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyText = useCallback(async (text: string, type: "email" | "brief") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "email") {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedBrief(true);
        window.setTimeout(() => setCopiedBrief(false), 2200);
      }
    } catch {
      /* Clipboard unavailable — silently ignore */
    }
  }, []);

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError("Please enter your name, email address, and a short message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError("");

    const subject =
      inquiryMode === "freelance"
        ? `Freelance Inquiry: ${contextField || "New Project"} — ${trimmedName}`
        : `Job Opportunity: ${contextField || "Software Developer"} — ${timelineOrCompany || trimmedName}`;

    const briefLines = [
      `Hi Biswadip,`,
      ``,
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      inquiryMode === "freelance"
        ? `Project Type: ${contextField || "Custom build"}`
        : `Role Title: ${contextField || "Software Developer"}`,
      inquiryMode === "freelance"
        ? `Timeline / Budget: ${timelineOrCompany.trim() || "Flexible / to discuss"}`
        : `Company / Team: ${timelineOrCompany.trim() || "Not specified"}`,
      ``,
      `Details:`,
      trimmedMessage,
    ];

    const bodyText = briefLines.join("\n");
    setSubmittedBrief(`Subject: ${subject}\n\n${bodyText}`);

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  };

  const resetForm = () => {
    setSubmittedBrief(null);
    setFormError("");
    setSenderName("");
    setSenderEmail("");
    setTimelineOrCompany("");
    setMessage("");
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Scroll progress indicator */}
      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      {/* =================================================
          NAVBAR
          ================================================= */}
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-inner">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">{PROFILE.monogram}</span>
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <nav
            className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
            aria-label="Primary navigation"
          >
            {NAVIGATION.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : ""}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}

            <div className="nav-mobile-actions">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-block"
                onClick={closeMenu}
              >
                <DownloadIcon className="icon-xs" />
                Download Resume
              </a>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => jumpToContact("freelance")}
              >
                Hire Me
                <ArrowUpRightIcon className="icon-xs" />
              </button>
            </div>
          </nav>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume"
            >
              <DownloadIcon className="icon-xs" />
              Resume
            </a>

            <button
              type="button"
              className="nav-cta"
              onClick={() => jumpToContact("freelance")}
            >
              Hire Me
              <ArrowUpRightIcon className="icon-xs" />
            </button>
          </div>

          <button
            type="button"
            className={`mobile-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main-content">
        {/* =================================================
            HERO
            ================================================= */}
        <section id="home" className="hero">
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="status-row">
                <div className="status-pill">
                  <span className="status-dot" />
                  <span>{PROFILE.availability}</span>
                </div>
                <span className="hero-location">
                  <MapPinIcon className="icon-xs" />
                  {PROFILE.shortLocation}
                </span>
              </div>

              <h1 className="hero-title">
                Building software
                <br />
                that is{" "}
                <span className="accent-text">clear, fast, and dependable.</span>
              </h1>

              <div className="hero-role-line">
                <span>I&apos;m</span>
                <strong>{PROFILE.name}</strong>
                <span className="role-divider">—</span>
                <span className="role-rotator">
                  <span key={ROTATING_ROLES[roleIndex]} className="role-text">
                    {ROTATING_ROLES[roleIndex]}
                  </span>
                </span>
              </div>

              <p className="hero-description">
                I build clean Shopify storefronts and responsive web
                applications for businesses — and bring strong Java, SQL, and UI
                fundamentals to entry-level engineering teams.
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => jumpToContact("freelance")}
                >
                  Start a Project
                  <ArrowUpRightIcon className="icon-xs" />
                </button>

                <a href="#work" className="btn btn-secondary">
                  View Case Studies
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link"
                >
                  <DownloadIcon className="icon-xs" />
                  Resume PDF
                </a>
              </div>

              <div className="hero-social-bar">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon className="icon-xs" />
                  <span>GitHub</span>
                </a>

                {PROFILE.instagramUrl && (
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="Instagram profile"
                  >
                    <InstagramIcon className="icon-xs" />
                    <span>{PROFILE.instagramHandle}</span>
                  </a>
                )}

                {PROFILE.linkedinUrl && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="LinkedIn profile"
                  >
                    <LinkedInIcon className="icon-xs" />
                    <span>LinkedIn</span>
                  </a>
                )}

                <a href={`mailto:${PROFILE.email}`} className="hero-email-inline">
                  {PROFILE.email}
                </a>
              </div>
            </div>

            {/* Editorial Portrait Plate */}
            <div className="hero-portrait-col">
              <div className="portrait-card">
                <div className="portrait-frame">
                  <Image
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name}, Software Developer`}
                    fill
                    sizes="(max-width: 920px) 360px, 390px"
                    priority
                    className="portrait-img"
                  />
                </div>

                <div className="portrait-footer">
                  <div>
                    <span className="portrait-label">Currently</span>
                    <strong>MCA Candidate · RCCIIT</strong>
                  </div>
                  <span className="portrait-badge">Open Now</span>
                </div>
              </div>
            </div>
          </div>

          {/* Impact proof bar */}
          <div className="container impact-strip" data-reveal>
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="impact-item">
                <strong>{stat.value}</strong>
                <div>
                  <span className="impact-label">{stat.label}</span>
                  <span className="impact-detail">{stat.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================
            ABOUT + RECRUITER QUICK SCAN
            ================================================= */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">01</span>
              <span>About Me</span>
            </div>

            <div className="about-layout" data-reveal>
              <div className="about-main">
                <h2 className="section-heading">
                  Engineering clarity from{" "}
                  <span className="accent-text">database to interface.</span>
                </h2>

                <p className="lead-text">
                  I&apos;m an entry-level Software Developer and MCA candidate at
                  RCCIIT, Kolkata, with a BCA (CGPA 7.16/10) and hands-on
                  experience shipping practical web and Shopify projects.
                </p>

                <p className="body-text">
                  Whether I&apos;m designing a normalized SQL backend in Java or
                  refactoring Shopify Liquid sections for mobile shoppers, I
                  prioritize readable architecture, predictable behavior, and
                  clean interfaces people trust immediately.
                </p>

                <div className="about-highlights-grid">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <div key={item.number} className="highlight-tile">
                      <span className="highlight-num">{item.number}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="snapshot-card" aria-label="Recruiter quick summary">
                <div className="snapshot-header">
                  <div className="snapshot-icon">
                    <BriefcaseIcon className="icon-sm" />
                  </div>
                  <div>
                    <p>QUICK SCAN</p>
                    <h3>Candidate Snapshot</h3>
                  </div>
                </div>

                <dl className="snapshot-list">
                  {RECRUITER_SNAPSHOT.map((row) => (
                    <div key={row.label} className="snapshot-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="snapshot-actions">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-block"
                  >
                    <DownloadIcon className="icon-xs" />
                    Download Resume (PDF)
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-block"
                    onClick={() => copyText(PROFILE.email, "email")}
                  >
                    {copiedEmail ? (
                      <>
                        <CheckIcon className="icon-xs" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="icon-xs" />
                        Copy Email Address
                      </>
                    )}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* =================================================
            SERVICES (DUAL PATH: FREELANCE + FULL-TIME)
            ================================================= */}
        <section id="services" className="section section-elevated">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">02</span>
              <span>Work With Me</span>
            </div>

            <div className="heading-split" data-reveal>
              <h2 className="section-heading">
                Two clear ways to{" "}
                <span className="accent-text">work together.</span>
              </h2>
              <p className="heading-copy">
                Need a dependable developer for a focused freelance build, or a
                sharp engineer to join your team? Both begin with a direct,
                honest conversation.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service, index) => (
                <article
                  key={service.id}
                  className={`service-card ${
                    index === 0 ? "service-card-featured" : ""
                  }`}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                >
                  <div className="service-head">
                    <span className="service-kicker">{service.kicker}</span>
                    <span className="service-num">{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p className="service-desc">{service.description}</p>

                  <div className="chip-row">
                    {service.scopes.map((scope) => (
                      <span key={scope} className="chip chip-soft">
                        {scope}
                      </span>
                    ))}
                  </div>

                  <div className="card-divider" />

                  <ul className="check-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <CheckIcon className="icon-xs" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`btn ${
                      index === 0 ? "btn-primary" : "btn-secondary"
                    } service-btn`}
                    onClick={() =>
                      jumpToContact(service.id, service.ctaContext)
                    }
                  >
                    {service.ctaLabel}
                    <ArrowUpRightIcon className="icon-xs" />
                  </button>
                </article>
              ))}
            </div>

            <p className="services-promise" data-reveal>
              Transparent scoping, steady progress updates, and zero fluff — I
              never take on work I cannot deliver well.
            </p>
          </div>
        </section>

        {/* =================================================
            SELECTED WORK / CASE STUDIES
            ================================================= */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">03</span>
              <span>Selected Work</span>
            </div>

            <div className="heading-split" data-reveal>
              <h2 className="section-heading">
                Projects built for{" "}
                <span className="accent-text">measurable impact.</span>
              </h2>
              <p className="heading-copy">
                See how I structure databases, write maintainable application
                logic, and refine responsive storefronts. Open any project for
                the complete breakdown.
              </p>
            </div>

            <div className="project-filter-bar" role="tablist" aria-label="Filter projects" data-reveal>
              {(["All", "Full-Stack", "Shopify"] as ProjectFilter[]).map((tab) => {
                const count =
                  tab === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.filterCategory === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab}
                    className={`filter-pill ${projectFilter === tab ? "is-active" : ""}`}
                    onClick={() => setProjectFilter(tab)}
                  >
                    <span>{tab}</span>
                    <span className="filter-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="projects-stack">
              {visibleProjects.map((project, index) => (
                <article
                  key={`${projectFilter}-${project.id}`}
                  className={`project-showcase project-enter ${
                    index % 2 === 1 ? "is-reversed" : ""
                  }`}
                >
                  <div className="project-info">
                    <div className="project-meta-row">
                      <span className="project-num">{project.number}</span>
                      <span className="project-cat">{project.category}</span>
                      {project.badge && (
                        <span
                          className={`project-status-badge ${
                            project.badge === "Live" ? "is-live" : ""
                          }`}
                        >
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3>{project.title}</h3>
                    <p className="project-sub">{project.subtitle}</p>
                    <p className="project-desc">{project.summary}</p>

                    <div className="project-kpis">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="project-kpi">
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="chip-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setSelectedProject(project)}
                      >
                        Read Case Study
                        <ArrowUpRightIcon className="icon-xs" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary"
                        >
                          {project.filterCategory === "Shopify" ? "Live Store" : "Live Demo"}
                          <ArrowUpRightIcon className="icon-xs" />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost"
                        >
                          <GitHubIcon className="icon-xs" />
                          Source Code
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn-link"
                        onClick={() =>
                          jumpToContact("freelance", project.inquiryContext)
                        }
                      >
                        Request similar build
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="project-visual-btn"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} case study`}
                  >
                    <ProjectVisual projectId={project.id} compact />
                    <span className="visual-hint">
                      Open Case Study
                      <ArrowUpRightIcon className="icon-xs" />
                    </span>
                  </button>
                </article>
              ))}
            </div>

            {/* Lead-capture CTA banner */}
            <div className="work-cta-banner" data-reveal>
              <div>
                <p className="mini-eyebrow">Next Build</p>
                <h3>Have a store upgrade, web app, or UI task in mind?</h3>
                <p>
                  Share what you&apos;re building and I&apos;ll reply with a clear
                  plan, realistic timeline, and straightforward quote.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => jumpToContact("freelance", "Custom Web / Shopify Build")}
              >
                Get a Free Estimate
                <ArrowUpRightIcon className="icon-xs" />
              </button>
            </div>
          </div>
        </section>

        {/* =================================================
            SKILLS TOOLKIT
            ================================================= */}
        <section id="skills" className="section section-elevated">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">04</span>
              <span>Technical Toolkit</span>
            </div>

            <div className="heading-split" data-reveal>
              <h2 className="section-heading">
                Skills engineered to{" "}
                <span className="accent-text">ship reliably.</span>
              </h2>
              <p className="heading-copy">
                A balanced foundation across backend programming, relational
                databases, Shopify storefronts, and responsive UI engineering.
              </p>
            </div>

            <div className="skills-grid">
              {SKILLS.map((skill, index) => (
                <article
                  key={skill.number}
                  className="skill-card"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
                >
                  <div className="skill-top">
                    <div className="skill-icon-box">
                      {renderSkillIcon(skill.icon)}
                    </div>
                    <span className="skill-num">{skill.number}</span>
                  </div>

                  <p className="skill-cat">{skill.category}</p>
                  <h3>{skill.title}</h3>
                  <p className="skill-desc">{skill.description}</p>

                  <div className="chip-row">
                    {skill.tags.map((tag) => (
                      <span key={tag} className="chip chip-soft">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            PROCESS
            ================================================= */}
        <section className="section">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">05</span>
              <span>How I Work</span>
            </div>

            <div className="heading-split" data-reveal>
              <h2 className="section-heading">
                Clear process,{" "}
                <span className="accent-text">predictable delivery.</span>
              </h2>
              <p className="heading-copy">
                Structured so clients always know where their project stands and
                teams see disciplined SDLC execution from day one.
              </p>
            </div>

            <div className="process-grid" data-reveal>
              {PROCESS_STEPS.map((step) => (
                <article key={step.number} className="process-card">
                  <span className="process-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>

            <div className="guarantees-grid" data-reveal>
              {CLIENT_GUARANTEES.map((item) => (
                <div key={item.title} className="guarantee-item">
                  <span className="guarantee-icon">
                    <CheckIcon className="icon-xs" />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            CREDENTIALS & EDUCATION
            ================================================= */}
        <section id="education" className="section section-elevated">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">06</span>
              <span>Credentials &amp; Education</span>
            </div>

            <div className="heading-split" data-reveal>
              <h2 className="section-heading">
                Academic depth,{" "}
                <span className="accent-text">practical focus.</span>
              </h2>
              <p className="heading-copy">
                Pairing computer-science degree rigor with hands-on industry
                simulation and self-directed product builds.
              </p>
            </div>

            <div className="credentials-layout" data-reveal>
              <div className="credentials-col">
                <div className="col-label">
                  <GraduationCapIcon className="icon-xs" />
                  <span>Education</span>
                </div>

                <div className="timeline">
                  {EDUCATION.map((item) => (
                    <article key={item.degree} className="timeline-card">
                      <div className="timeline-top">
                        <span className="timeline-year">{item.year}</span>
                        <span className="timeline-badge">{item.badge}</span>
                      </div>
                      <h3>{item.degree}</h3>
                      <p className="timeline-inst">{item.institution}</p>
                      <span className="timeline-loc">
                        <MapPinIcon className="icon-xs" />
                        {item.location}
                      </span>
                    </article>
                  ))}
                </div>
              </div>

              <div className="credentials-col">
                <div className="col-label">
                  <AwardIcon className="icon-xs" />
                  <span>Professional Development</span>
                </div>

                {CERTIFICATES.map((cert) => (
                  <article key={cert.title} className="cert-card">
                    <div className="cert-top">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="timeline-badge">{cert.date}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p>{cert.description}</p>
                    <div className="chip-row">
                      {cert.tags.map((tag) => (
                        <span key={tag} className="chip chip-soft">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}

                <div className="meta-block">
                  <h4>Relevant Coursework</h4>
                  <div className="chip-row">
                    {COURSEWORK.map((course) => (
                      <span key={course} className="chip">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="meta-pair">
                  <div>
                    <h4>Languages</h4>
                    <div className="lang-list">
                      {LANGUAGES.map((lang) => (
                        <span key={lang.name}>
                          <strong>{lang.name}</strong> ({lang.level})
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4>Strengths</h4>
                    <div className="chip-row">
                      {SOFT_SKILLS.map((skill) => (
                        <span key={skill} className="chip chip-soft">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            GITHUB / CODE CTA
            ================================================= */}
        <section className="section github-band">
          <div className="container">
            <div className="github-card" data-reveal>
              <div className="github-copy">
                <div className="github-badge">
                  <GitHubIcon className="icon-sm" />
                  <span>{PROFILE.githubHandle}</span>
                </div>
                <h2>
                  Inspect how I write{" "}
                  <span className="accent-text">real code.</span>
                </h2>
                <p>
                  Browse repositories, project structures, and ongoing builds on
                  GitHub — no filler, just clean commits and practical work.
                </p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Visit GitHub Profile
                  <ArrowUpRightIcon className="icon-xs" />
                </a>
              </div>

              <div className="github-code-card" aria-hidden="true">
                <div className="pv-chrome">
                  <div className="pv-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="pv-url">developer.profile.ts</span>
                </div>
                <pre className="code-snippet">
                  <code>
                    <span className="tok-key">const</span>{" "}
                    <span className="tok-var">biswadip</span> = {"{"}
                    {"\n"}  role:{" "}
                    <span className="tok-str">&quot;Software Developer&quot;</span>,
                    {"\n"}  stack: [
                    <span className="tok-str">&quot;Java&quot;</span>,{" "}
                    <span className="tok-str">&quot;MySQL&quot;</span>,{" "}
                    <span className="tok-str">&quot;Servlets&quot;</span>,{" "}
                    <span className="tok-str">&quot;Liquid&quot;</span>],
                    {"\n"}  focus:{" "}
                    <span className="tok-str">&quot;Clean UX &amp; solid logic&quot;</span>,
                    {"\n"}  openTo: [
                    <span className="tok-str">&quot;Freelance&quot;</span>,{" "}
                    <span className="tok-str">&quot;Full-Time&quot;</span>],
                    {"\n"}  replyTime:{" "}
                    <span className="tok-str">&quot;&lt; 24 hours&quot;</span>,
                    {"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            FAQ ACCORDION
            ================================================= */}
        <section className="section faq-section">
          <div className="container">
            <div className="faq-layout" data-reveal>
              <div className="faq-heading">
                <div className="section-eyebrow">
                  <span className="eyebrow-num">07</span>
                  <span>Quick Answers</span>
                </div>
                <h2 className="section-heading">
                  Common questions{" "}
                  <span className="accent-text">before we start.</span>
                </h2>
                <p className="body-text">
                  Straightforward answers on turnaround, project scope, and how
                  we work together.
                </p>
              </div>

              <div className="faq-list">
                {CLIENT_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className={`faq-item ${isOpen ? "is-open" : ""}`}
                    >
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <span>{item.question}</span>
                        <span className="faq-plus" aria-hidden="true">
                          +
                        </span>
                      </button>
                      <div className="faq-panel">
                        <div className="faq-panel-inner">
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            CONTACT + INTERACTIVE BRIEF BUILDER
            ================================================= */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="section-eyebrow" data-reveal>
              <span className="eyebrow-num">08</span>
              <span>Get In Touch</span>
            </div>

            <div className="contact-layout" data-reveal>
              <div className="contact-left">
                <h2 className="section-heading">
                  Let&apos;s build something{" "}
                  <span className="accent-text">worth hiring for.</span>
                </h2>

                <p className="lead-text">
                  Have a freelance project, a Shopify store to improve, or an
                  open developer role? Send a quick note — I reply to every
                  message, usually within one working day.
                </p>

                <div className="contact-methods">
                  <div className="contact-tile">
                    <div className="contact-tile-icon">
                      <MailIcon className="icon-sm" />
                    </div>
                    <div className="contact-tile-body">
                      <span>EMAIL</span>
                      <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                    </div>
                    <button
                      type="button"
                      className="copy-pill"
                      onClick={() => copyText(PROFILE.email, "email")}
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? (
                        <>
                          <CheckIcon className="icon-xs" /> Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className="icon-xs" /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-tile">
                    <div className="contact-tile-icon">
                      <PhoneIcon className="icon-sm" />
                    </div>
                    <div className="contact-tile-body">
                      <span>PHONE / WHATSAPP</span>
                      <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                    </div>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="copy-pill"
                    >
                      WhatsApp
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                  </div>

                  {PROFILE.instagramUrl && (
                    <div className="contact-tile">
                      <div className="contact-tile-icon">
                        <InstagramIcon className="icon-sm" />
                      </div>
                      <div className="contact-tile-body">
                        <span>INSTAGRAM</span>
                        <a
                          href={PROFILE.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {PROFILE.instagramHandle}
                        </a>
                      </div>
                      <a
                        href={PROFILE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="copy-pill"
                      >
                        Follow
                        <ArrowUpRightIcon className="icon-xs" />
                      </a>
                    </div>
                  )}

                  <div className="contact-tile">
                    <div className="contact-tile-icon">
                      <MapPinIcon className="icon-sm" />
                    </div>
                    <div className="contact-tile-body">
                      <span>LOCATION</span>
                      <strong>{PROFILE.location}</strong>
                    </div>
                  </div>
                </div>

                <div className="contact-quick-links">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <DownloadIcon className="icon-xs" />
                    Resume PDF
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <GitHubIcon className="icon-xs" />
                    GitHub
                  </a>

                  {PROFILE.instagramUrl && (
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <InstagramIcon className="icon-xs" />
                      Instagram
                    </a>
                  )}

                  {PROFILE.linkedinUrl && (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <LinkedInIcon className="icon-xs" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              {/* Interactive Inquiry Form */}
              <div className="inquiry-card">
                <div className="inquiry-tabs" role="tablist" aria-label="Inquiry type">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inquiryMode === "freelance"}
                    className={`inquiry-tab ${
                      inquiryMode === "freelance" ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setInquiryMode("freelance");
                      setContextField("Shopify Store / Web App");
                      setSubmittedBrief(null);
                      setFormError("");
                    }}
                  >
                    Freelance Project
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inquiryMode === "fulltime"}
                    className={`inquiry-tab ${
                      inquiryMode === "fulltime" ? "is-active" : ""
                    }`}
                    onClick={() => {
                      setInquiryMode("fulltime");
                      setContextField("Entry-Level Software Developer");
                      setSubmittedBrief(null);
                      setFormError("");
                    }}
                  >
                    Job Opportunity
                  </button>
                </div>

                {submittedBrief ? (
                  <div className="inquiry-success">
                    <div className="success-icon">
                      <CheckIcon className="icon-md" />
                    </div>
                    <h3>Your brief is ready to send!</h3>
                    <p>
                      Your email app should open automatically with your message
                      pre-filled. If it didn&apos;t, copy the brief below and
                      send it to <strong>{PROFILE.email}</strong>.
                    </p>
                    <pre className="brief-preview">{submittedBrief}</pre>
                    <div className="success-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => copyText(submittedBrief, "brief")}
                      >
                        {copiedBrief ? (
                          <>
                            <CheckIcon className="icon-xs" /> Brief Copied
                          </>
                        ) : (
                          <>
                            <CopyIcon className="icon-xs" /> Copy Brief
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={resetForm}
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="inquiry-form" onSubmit={handleInquirySubmit} noValidate>
                    <div className="form-row">
                      <label className="form-field">
                        <span>Your Name *</span>
                        <input
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g. Rohan Mehta"
                          required
                        />
                      </label>
                      <label className="form-field">
                        <span>Email Address *</span>
                        <input
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@company.com"
                          required
                        />
                      </label>
                    </div>

                    <div className="form-row">
                      <label className="form-field">
                        <span>
                          {inquiryMode === "freelance" ? "Project Type" : "Role Title"}
                        </span>
                        <input
                          type="text"
                          value={contextField}
                          onChange={(e) => setContextField(e.target.value)}
                          placeholder={
                            inquiryMode === "freelance"
                              ? "Shopify theme, web app, landing page..."
                              : "Software Developer, Java Developer..."
                          }
                        />
                      </label>

                      <label className="form-field">
                        <span>
                          {inquiryMode === "freelance"
                            ? "Timeline / Budget (optional)"
                            : "Company / Team (optional)"}
                        </span>
                        <input
                          type="text"
                          value={timelineOrCompany}
                          onChange={(e) => setTimelineOrCompany(e.target.value)}
                          placeholder={
                            inquiryMode === "freelance"
                              ? "e.g. 2–3 weeks"
                              : "e.g. Acme Tech"
                          }
                        />
                      </label>
                    </div>

                    <label className="form-field">
                      <span>
                        {inquiryMode === "freelance"
                          ? "Tell me about your project *"
                          : "About the role & next steps *"}
                      </span>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          inquiryMode === "freelance"
                            ? "What are you looking to build, improve, or fix?"
                            : "Share the tech stack, work mode, or interview timeline..."
                        }
                        required
                      />
                    </label>

                    {formError && (
                      <p className="form-error" role="alert">
                        {formError}
                      </p>
                    )}

                    <button type="submit" className="btn btn-primary btn-block">
                      {inquiryMode === "freelance"
                        ? "Send Project Inquiry"
                        : "Send Role Inquiry"}
                      <ArrowUpRightIcon className="icon-xs" />
                    </button>

                    <p className="form-note">
                      Opens your email client with everything formatted — plus a
                      one-click copy option. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================
          FOOTER
          ================================================= */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand">
              <span className="brand-mark">{PROFILE.monogram}</span>
            </span>
            <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          </div>

          <div className="footer-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {PROFILE.instagramUrl && (
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
            <a href="#contact">Contact</a>
          </div>

          <a href="#home" className="footer-top">
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* Floating back-to-top button */}
      <button
        type="button"
        className={`top-fab ${showTopButton ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
      >
        ↑
      </button>

      {/* Animated AI Biswa Chatbot */}
      <BiswaChat
        showTopButton={showTopButton}
        hasOpenModal={Boolean(selectedProject)}
        onOpenProject={(projectId) => {
          const match = PROJECTS.find((p) => p.id === projectId);
          if (match) setSelectedProject(match);
        }}
        onJumpToContact={(mode, context) => jumpToContact(mode, context)}
      />

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(context) => jumpToContact("freelance", context)}
      />
    </>
  );
}
