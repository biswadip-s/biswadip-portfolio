"use client";

import {
  ChangeEvent,
  CSSProperties,
  useEffect,
  useState,
} from "react";

/* =========================================================
   PERSONAL LINKS
   ========================================================= */

const GITHUB_URL = "https://github.com/biswadip-s";

/* Add your real URLs when available */
const INSTAGRAM_URL = "#";
const LINKEDIN_URL = "#";

const EMAIL = "biswadipsamadder@gmail.com";

/* =========================================================
   ROTATING ROLES
   Changes every 1.5 seconds
   ========================================================= */

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Software Developer",
];

/* =========================================================
   NAVIGATION
   ========================================================= */

const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* =========================================================
   SKILLS
   ========================================================= */

const skills = [
  {
    number: "01",
    title: "Java Development",
    short: "JAVA",
    description:
      "Building structured applications with object-oriented programming and modular development principles.",
    tags: ["Java", "OOP", "DSA"],
  },
  {
    number: "02",
    title: "Frontend Development",
    short: "WEB",
    description:
      "Creating responsive, accessible and user-friendly interfaces with strong frontend fundamentals.",
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    number: "03",
    title: "UI / UX",
    short: "DESIGN",
    description:
      "Designing clear user flows, intuitive interfaces and responsive experiences with usability in mind.",
    tags: ["UI", "UX", "Responsive Design"],
  },
  {
    number: "04",
    title: "Backend & Database",
    short: "DATA",
    description:
      "Working with application logic, relational databases, CRUD workflows and REST API concepts.",
    tags: ["SQL", "DBMS", "CRUD", "REST APIs"],
  },
  {
    number: "05",
    title: "Development Tools",
    short: "TOOLS",
    description:
      "Using version control and development tools to manage, build and improve software projects.",
    tags: ["Git", "GitHub", "VS Code"],
  },
  {
    number: "06",
    title: "Shopify Development",
    short: "SHOPIFY",
    description:
      "Customizing Shopify storefronts with Liquid, responsive structures and reusable theme sections.",
    tags: ["Shopify", "Liquid", "HTML", "CSS"],
  },
];

/* =========================================================
   PROJECTS
   ========================================================= */

const projects = [
  {
    number: "01",
    category: "FULL-STACK APPLICATION",
    title: "FitGo",
    subtitle: "Fitness & Grocery Management System",
    description:
      "A practical application designed to organize fitness and grocery management through structured records, database workflows and a responsive interface.",
    stack: ["Java", "SQL", "JavaScript", "HTML5", "CSS3"],
    points: [
      "Developed application functionality using Java.",
      "Designed and worked with a normalized SQL database.",
      "Implemented Create, Read, Update and Delete workflows.",
      "Built a responsive, mobile-first interface.",
      "Applied Object-Oriented Programming principles.",
      "Followed modular design and SDLC practices.",
    ],
  },
  {
    number: "02",
    category: "ECOMMERCE / SHOPIFY",
    title: "GrahaRatna",
    subtitle: "Shopify Store Optimization",
    description:
      "A Shopify storefront optimization project focused on responsive product experiences, reusable theme sections and cleaner front-end structures.",
    stack: ["Shopify Liquid", "JavaScript", "HTML", "CSS"],
    points: [
      "Customized Shopify Liquid templates.",
      "Improved responsive behaviour across storefront experiences.",
      "Created reusable and modular theme sections.",
      "Refactored HTML and CSS structures.",
      "Focused on maintainable front-end implementation.",
      "Improved consistency across storefront components.",
    ],
  },
];

/* =========================================================
   CERTIFICATES
   ========================================================= */

const certificates = [
  {
    number: "01",
    title: "Deloitte Technology",
    subtitle: "Coding & Development",
    date: "SEP 2026",
    description:
      "Completed a practical, job-simulated Coding & Development experience through Deloitte Technology.",
    tags: [
      "Coding & Development",
      "Practical Tasks",
      "Technology Learning",
    ],
  },
];

/* =========================================================
   COURSEWORK
   ========================================================= */

const coursework = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Object-Oriented Programming",
  "Web Development",
  "Software Engineering",
  "Operating Systems",
];

/* =========================================================
   SOCIAL ICONS
   ========================================================= */

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.57.1.78-.25.78-.55v-2.16c-3.19.69-3.86-1.53-3.86-1.53-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.18a10.9 10.9 0 0 1 5.72 0c2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.82 1.18 3.08 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.07.78 2.16v3.2c0 .3.2.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="17.4"
        cy="6.6"
        r="1.15"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="7"
        y="9.5"
        width="2"
        height="7"
        fill="currentColor"
      />
      <circle
        cx="8"
        cy="7"
        r="1.1"
        fill="currentColor"
      />
      <path
        fill="currentColor"
        d="M12 9.5h1.9v1h.03c.27-.52.93-1.28 2.35-1.28 2.51 0 2.97 1.65 2.97 3.8v3.48h-2v-3.09c0-.74-.01-1.69-1.03-1.69-1.03 0-1.19.8-1.19 1.63v3.15h-2v-7Z"
      />
    </svg>
  );
}

/* =========================================================
   ARROW
   ========================================================= */

function Arrow() {
  return <span className="arrow-icon">↗</span>;
}

/* =========================================================
   HOME
   ========================================================= */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [activeSection, setActiveSection] =
    useState("home");

  const [roleIndex, setRoleIndex] =
    useState(0);

  const [skillsVisible, setSkillsVisible] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  const [showTopButton, setShowTopButton] =
    useState(false);

  const [profileImage, setProfileImage] =
    useState<string | null>("/profile.jpg");

  /* =======================================================
     ROLE ROTATION — 1.5 SECONDS
     ======================================================= */

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex(
        (current) =>
          (current + 1) % roles.length
      );
    }, 1500);

    return () =>
      window.clearInterval(interval);
  }, []);

  /* =======================================================
     SCROLL / ACTIVE SECTION
     ======================================================= */

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "skills",
      "work",
      "certificates",
      "education",
      "contact",
    ];

    const handleScroll = () => {
      const scrollTop = window.scrollY;

      setScrolled(scrollTop > 30);

      setShowTopButton(
        scrollTop > 650
      );

      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        total > 0
          ? Math.min(
              (scrollTop / total) * 100,
              100
            )
          : 0
      );

      let current = "home";

      for (const id of sections) {
        const section =
          document.getElementById(id);

        if (!section) continue;

        if (
          scrollTop >=
          section.offsetTop - 220
        ) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /* =======================================================
     SKILLS INTERSECTION OBSERVER
     ======================================================= */

  useEffect(() => {
    const section =
      document.getElementById("skills");

    if (!section) return;

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setSkillsVisible(true);
            observer.disconnect();
          }
        },
        {
          threshold: 0.16,
        }
      );

    observer.observe(section);

    return () =>
      observer.disconnect();
  }, []);

  /* =======================================================
     MOBILE MENU
     ======================================================= */

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () =>
    setMenuOpen(false);

  /* =======================================================
     PROFILE PHOTO
     ======================================================= */

  const handleProfileUpload = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    if (
      !file.type.startsWith("image/")
    ) {
      return;
    }

    const imageUrl =
      URL.createObjectURL(file);

    setProfileImage(imageUrl);
  };

  const handleImageError = () => {
    setProfileImage(null);
  };

  /* =======================================================
     COPY EMAIL
     ======================================================= */

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        EMAIL
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  /* =======================================================
     BACK TO TOP
     ======================================================= */

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ===================================================
          PROGRESS
          =================================================== */}

      <div
        className="scroll-progress"
        style={{
          width: `${progress}%`,
        }}
      />

      {/* ===================================================
          NAVBAR
          =================================================== */}

      <header
        className={`navbar ${
          scrolled
            ? "navbar-scrolled"
            : ""
        }`}
      >
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
        >
          BS<span>.</span>
        </a>

        <nav
          className={`navigation ${
            menuOpen
              ? "navigation-open"
              : ""
          }`}
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                activeSection === item.id
                  ? "nav-active"
                  : ""
              }
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="nav-button"
          onClick={closeMenu}
        >
          Hire Me
          <Arrow />
        </a>

        <button
          type="button"
          className={`mobile-menu ${
            menuOpen
              ? "mobile-menu-open"
              : ""
          }`}
          onClick={() =>
            setMenuOpen(
              (value) => !value
            )
          }
          aria-label={
            menuOpen
              ? "Close menu"
              : "Open menu"
          }
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        {/* =================================================
            HERO
            ================================================= */}

        <section
          id="home"
          className="hero"
        >
          <div
            className="hero-grid"
            aria-hidden="true"
          />

          <div
            className="hero-glow hero-glow-left"
            aria-hidden="true"
          />

          <div
            className="hero-glow hero-glow-right"
            aria-hidden="true"
          />

          <div className="hero-inner">

            {/* ===============================================
                LEFT
                =============================================== */}

            <div className="hero-copy">

              <div className="availability">
                <span className="availability-dot" />
                AVAILABLE FOR ENTRY-LEVEL
                OPPORTUNITIES
              </div>

              <p className="hero-eyebrow">
                SOFTWARE DEVELOPER
                <span>/</span>
                MCA CANDIDATE
              </p>

              <h1 className="hero-name">
                Hi, I&apos;m
                <br />
                <span>
                  Biswadip Samadder
                </span>
              </h1>

              {/* ROTATING ROLE */}

              <div className="hero-role">
                <span>I&apos;m a</span>

                <span className="typewriter">
                  <span
                    key={roles[roleIndex]}
                    className="typewriter-text"
                  >
                    {roles[roleIndex]}
                  </span>
                </span>
              </div>

              <p className="hero-description">
                I build practical,
                responsive and
                user-focused digital
                experiences using Java,
                SQL and modern web
                technologies.
              </p>

              {/* SOCIALS */}

              <div className="hero-socials">

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GitHubIcon />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <InstagramIcon />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>

              </div>

              {/* BUTTONS */}

              <div className="hero-buttons">

                <a
                  href="#work"
                  className="button button-primary"
                >
                  Explore My Work
                  <Arrow />
                </a>

                <a
                  href="#contact"
                  className="button button-secondary"
                >
                  Let&apos;s Connect
                  <Arrow />
                </a>

              </div>

              <div className="hero-meta">
                <span>
                  KOLKATA, INDIA
                </span>

                <span>/</span>

                <a
                  href={`mailto:${EMAIL}`}
                >
                  {EMAIL}
                </a>
              </div>

            </div>

            {/* ===============================================
                RIGHT PROFILE
                =============================================== */}

            <div className="profile-visual">

              <div
                className="profile-glow"
                aria-hidden="true"
              />

              <div
                className="profile-orbit profile-orbit-one"
                aria-hidden="true"
              />

              <div
                className="profile-orbit profile-orbit-two"
                aria-hidden="true"
              />

              {/* PHOTO */}

              <div className="profile-image-wrapper">

                <div className="profile-image-border">

                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Biswadip Samadder"
                      className="profile-image"
                      onError={
                        handleImageError
                      }
                    />
                  ) : (
                    <div className="profile-placeholder">
                      <strong>
                        BS
                      </strong>

                      <span>
                        Add your photo
                      </span>
                    </div>
                  )}

                </div>

              </div>

              {/* FLOATING ROLE CARD */}

              <div className="profile-role-card">
                <span>
                  CURRENT FOCUS
                </span>

                <strong>
                  Software Development
                </strong>

                <small>
                  Java · Web · Databases
                </small>
              </div>

              {/* SKILL BADGES */}

              <div className="profile-mini-card profile-mini-java">
                <span />
                Java
              </div>

              <div className="profile-mini-card profile-mini-ui">
                <span />
                UI / UX
              </div>

              <div className="profile-mini-card profile-mini-web">
                <span />
                Web
              </div>

              {/* UPLOAD */}

              <label
                htmlFor="profile-upload"
                className="profile-upload"
              >
                <span>+</span>
                Change Photo
              </label>

              <input
                id="profile-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={
                  handleProfileUpload
                }
                className="profile-upload-input"
              />

            </div>

          </div>

          <div className="hero-bottom">
            <span>
              SCROLL TO EXPLORE
            </span>

            <div className="scroll-arrow">
              <span />
            </div>
          </div>
        </section>

        {/* =================================================
            ABOUT
            ================================================= */}

        <section
          id="about"
          className="section"
        >
          <div className="section-label">
            <span>01</span>
            <p>ABOUT ME</p>
          </div>

          <div className="about-grid">

            <div>
              <h2 className="section-title">
                Building a strong
                <br />
                <em>
                  foundation for software.
                </em>
              </h2>
            </div>

            <div className="about-content">

              <p className="large-paragraph">
                I&apos;m an Entry-Level
                Software Developer and
                MCA candidate with a BCA
                background and hands-on
                experience building
                practical applications.
              </p>

              <p>
                My technical foundation
                includes Java, SQL,
                JavaScript, HTML5 and CSS3,
                along with Object-Oriented
                Programming, Data
                Structures and Algorithms,
                Database Management
                Systems, REST APIs, CRUD
                operations and SDLC.
              </p>

              <p>
                I also enjoy creating
                intuitive user interfaces
                and thinking about how
                users move through a
                digital product.
              </p>

              <a
                href="#contact"
                className="text-link"
              >
                Let&apos;s connect
                <Arrow />
              </a>

            </div>
          </div>

          <div className="about-highlights">

            <div>
              <strong>01</strong>
              <span>
                Software Development
              </span>
            </div>

            <div>
              <strong>02</strong>
              <span>
                UI / UX Thinking
              </span>
            </div>

            <div>
              <strong>03</strong>
              <span>
                Database-driven Applications
              </span>
            </div>

            <div>
              <strong>04</strong>
              <span>
                Responsive Web Experiences
              </span>
            </div>

          </div>
        </section>

        {/* =================================================
            SKILLS
            ================================================= */}

        <section
          id="skills"
          className="section dark-section"
        >
          <div className="section-label">
            <span>02</span>
            <p>TECHNICAL TOOLKIT</p>
          </div>

          <div className="heading-row">

            <h2 className="section-title">
              Skills that turn
              <br />
              <em>
                ideas into interfaces.
              </em>
            </h2>

            <p>
              A combination of programming,
              frontend, UI/UX, databases
              and development tools.
            </p>

          </div>

          <div
            className={`skills-grid ${
              skillsVisible
                ? "skills-visible"
                : ""
            }`}
          >

            {skills.map(
              (skill, index) => (
                <article
                  className="skill-card"
                  key={skill.number}
                  style={
                    {
                      "--skill-delay": `${index * 110}ms`,
                    } as CSSProperties
                  }
                >

                  <div className="skill-card-top">

                    <span>
                      {skill.number}
                    </span>

                    <span className="skill-card-arrow">
                      ↗
                    </span>

                  </div>

                  <div className="skill-icon">
                    {skill.short}
                  </div>

                  <h3>
                    {skill.title}
                  </h3>

                  <p>
                    {skill.description}
                  </p>

                  <div className="technology-list">

                    {skill.tags.map(
                      (tag) => (
                        <span
                          key={tag}
                        >
                          {tag}
                        </span>
                      )
                    )}

                  </div>

                </article>
              )
            )}

          </div>
        </section>

        {/* =================================================
            PROJECTS
            ================================================= */}

        <section
          id="work"
          className="section"
        >
          <div className="section-label">
            <span>03</span>
            <p>SELECTED WORK</p>
          </div>

          <div className="heading-row">

            <h2 className="section-title">
              Projects I&apos;ve
              <br />
              <em>
                built.
              </em>
            </h2>

            <p>
              Practical projects where
              programming, database and
              interface fundamentals come
              together.
            </p>

          </div>

          <div className="projects-list">

            {projects.map(
              (project) => (
                <article
                  className="project-card"
                  key={project.number}
                >

                  <div className="project-index">
                    {project.number}
                  </div>

                  <div className="project-content">

                    <p className="project-category">
                      {project.category}
                    </p>

                    <h3>
                      {project.title}
                    </h3>

                    <h4>
                      {project.subtitle}
                    </h4>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-technologies">

                      {project.stack.map(
                        (technology) => (
                          <span
                            key={
                              technology
                            }
                          >
                            {technology}
                          </span>
                        )
                      )}

                    </div>

                    <div className="project-divider" />

                    <p className="project-label">
                      MY CONTRIBUTION
                    </p>

                    <ul className="project-highlights">

                      {project.points.map(
                        (point) => (
                          <li
                            key={point}
                          >
                            <span>
                              +
                            </span>

                            {point}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                  <div className="project-side">
                    <span>
                      CASE
                    </span>

                    <div>
                      ↗
                    </div>
                  </div>

                </article>
              )
            )}

          </div>
        </section>

        {/* =================================================
            DESIGN APPROACH
            ================================================= */}

        <section className="design-section">

          <div className="design-inner">

            <div className="section-label">
              <span>04</span>
              <p>MY DESIGN APPROACH</p>
            </div>

            <div className="design-heading">
              <h2>
                Good software
                <br />
                should feel
                <em>
                  simple.
                </em>
              </h2>

              <p>
                I approach interfaces by
                thinking about clarity,
                hierarchy, responsiveness
                and the experience of the
                person using the product.
              </p>
            </div>

            <div className="design-process">

              <article>
                <span>01</span>
                <h3>
                  Understand
                </h3>
                <p>
                  Start with the
                  requirement and user
                  problem.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>
                  Structure
                </h3>
                <p>
                  Organize information,
                  components and flows.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>
                  Design
                </h3>
                <p>
                  Create a clear,
                  responsive interface.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>
                  Improve
                </h3>
                <p>
                  Refine the experience
                  through iteration.
                </p>
              </article>

            </div>

          </div>
        </section>

        {/* =================================================
            CERTIFICATES
            ================================================= */}

        <section
          id="certificates"
          className="section dark-section"
        >
          <div className="section-label">
            <span>05</span>
            <p>CERTIFICATES</p>
          </div>

          <div className="heading-row">

            <h2 className="section-title">
              Learning beyond
              <br />
              <em>
                the classroom.
              </em>
            </h2>

            <p>
              Practical learning
              experiences supporting my
              academic and technical
              development.
            </p>

          </div>

          <div className="certificate-list">

            {certificates.map(
              (certificate) => (
                <article
                  className="certificate-card"
                  key={
                    certificate.number
                  }
                >

                  <div className="certificate-number">
                    {
                      certificate.number
                    }
                  </div>

                  <div className="certificate-icon">
                    ✓
                  </div>

                  <div className="certificate-content">

                    <p>
                      CERTIFICATE /
                      LEARNING
                    </p>

                    <h3>
                      {
                        certificate.title
                      }
                    </h3>

                    <h4>
                      {
                        certificate.subtitle
                      }
                    </h4>

                    <span>
                      {
                        certificate.date
                      }
                    </span>

                    <p className="certificate-description">
                      {
                        certificate.description
                      }
                    </p>

                    <div className="certificate-tags">

                      {certificate.tags.map(
                        (tag) => (
                          <span
                            key={tag}
                          >
                            {tag}
                          </span>
                        )
                      )}

                    </div>

                  </div>

                </article>
              )
            )}

          </div>
        </section>

        {/* =================================================
            EDUCATION
            ================================================= */}

        <section
          id="education"
          className="section"
        >
          <div className="section-label">
            <span>06</span>
            <p>EDUCATION</p>
          </div>

          <div className="heading-row">

            <h2 className="section-title">
              Academic
              <br />
              <em>
                foundation.
              </em>
            </h2>

            <p>
              Building the
              computer-science
              fundamentals behind my
              approach to development.
            </p>

          </div>

          <div className="education-list">

            <article className="education-item">

              <div className="education-year">
                EXPECTED 2027
              </div>

              <div className="education-content">

                <h3>
                  Master of Computer
                  Applications
                </h3>

                <p>
                  RCC Institute of
                  Information Technology
                  (RCCIIT)
                </p>

                <span>
                  Kolkata
                </span>

              </div>

              <div className="education-arrow">
                ↗
              </div>

            </article>

            <article className="education-item">

              <div className="education-year">
                2025
              </div>

              <div className="education-content">

                <h3>
                  Bachelor of Computer
                  Applications
                </h3>

                <p>
                  Techno India Institute
                  of Information Technology
                </p>

                <span>
                  Kolkata
                </span>

              </div>

              <div className="education-arrow">
                ↗
              </div>

            </article>

          </div>

          <div className="coursework">

            <p>
              RELEVANT COURSEWORK
            </p>

            <div className="coursework-list">

              {coursework.map(
                (item) => (
                  <span key={item}>
                    {item}
                  </span>
                )
              )}

            </div>

          </div>
        </section>

        {/* =================================================
            GITHUB
            ================================================= */}

        <section className="github-section">

          <div className="github-glow" />

          <div className="github-inner">

            <div>

              <div className="github-mark">
                <GitHubIcon />
              </div>

              <p className="mini-label">
                OPEN SOURCE / CODE
              </p>

              <h2>
                See how
                <br />
                <em>
                  I build.
                </em>
              </h2>

            </div>

            <div className="github-content">

              <p>
                Explore my repositories,
                code and development work
                on GitHub.
              </p>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="github-button"
              >
                Visit my GitHub
                <Arrow />
              </a>

              <small>
                github.com/biswadip-s
              </small>

            </div>

          </div>
        </section>

        {/* =================================================
            CONTACT
            ================================================= */}

        <section
          id="contact"
          className="contact-section"
        >

          <div className="contact-inner">

            <div>

              <p className="contact-label">
                07 — GET IN TOUCH
              </p>

              <h2>
                Let&apos;s build
                <br />
                <em>
                  something useful.
                </em>
              </h2>

            </div>

            <div className="contact-content">

              <p>
                I&apos;m currently looking
                for entry-level
                opportunities in Software
                Development, Java
                Development and Full Stack
                Development.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="email-link"
              >
                {EMAIL}
                <Arrow />
              </a>

              <div className="contact-actions">

                <button
                  type="button"
                  onClick={copyEmail}
                  className="contact-action"
                >
                  {copied
                    ? "Email copied ✓"
                    : "Copy email"}
                </button>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action"
                >
                  GitHub
                  <Arrow />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action"
                >
                  Resume
                  <Arrow />
                </a>

              </div>

              <div className="contact-socials">

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                  GitHub
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                  Instagram
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>

              </div>

              <div className="contact-location">
                <span>
                  KOLKATA, WEST BENGAL,
                  INDIA
                </span>

                <span>
                  OPEN TO OPPORTUNITIES
                </span>
              </div>

            </div>

          </div>
        </section>
      </main>

      {/* ===================================================
          FOOTER
          =================================================== */}

      <footer className="footer">

        <span>
          © {new Date().getFullYear()}{" "}
          BISWADIP SAMMADDER
        </span>

        <span>
          SOFTWARE DEVELOPER
        </span>

        <a href="#home">
          BACK TO TOP ↑
        </a>

      </footer>

      {/* ===================================================
          TOP BUTTON
          =================================================== */}

      <button
        type="button"
        className={`top-button ${
          showTopButton
            ? "top-button-visible"
            : ""
        }`}
        onClick={goToTop}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}