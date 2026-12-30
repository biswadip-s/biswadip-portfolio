export const PROFILE = {
  siteUrl: "https://biswadip-portfolio.vercel.app",
  name: "Biswadip Samadder",
  firstName: "Biswadip",
  monogram: "BS",
  title: "Software Developer",
  eyebrow: "Software Developer · Kolkata, India",
  location: "Kolkata, West Bengal, India",
  shortLocation: "Kolkata, India",
  availability: "Open to Freelance & Full-Time Roles",
  email: "biswadipsamadder@gmail.com",
  phone: "+91 8391004639",
  phoneHref: "tel:+918391004639",
  whatsappHref:
    "https://wa.me/918391004639?text=Hi%20Biswadip%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.",
  githubUrl: "https://github.com/biswadip-s",
  githubHandle: "github.com/biswadip-s",
  /* Paste your real LinkedIn URL below when ready; empty strings hide the icon automatically. */
  linkedinUrl: "",
  instagramUrl: "https://www.instagram.com/stayinvibe1.9/?__pwa=1",
  instagramHandle: "@stayinvibe1.9",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpg",
} as const;

export const ROTATING_ROLES = [
  "Full Stack Developer",
  "Java & SQL Developer",
  "Shopify & Web Developer",
  "Frontend Developer",
] as const;

export const NAVIGATION = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export const IMPACT_STATS = [
  {
    value: "5",
    label: "Featured client & engineering builds",
    detail: "LedgerFlow · FixNear · EVQueue · FitGo · GrahaRatna",
  },
  {
    value: "~49%",
    label: "Less manual tracking",
    detail: "FitGo SQL workflow",
  },
  {
    value: "95%",
    label: "Product pages optimized",
    detail: "GrahaRatna Shopify theme",
  },
  {
    value: "6 hrs",
    label: "Dev effort saved / week",
    detail: "Reusable Liquid sections",
  },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    number: "01",
    title: "Full-Stack Java & SQL",
    description: "Structured OOP architecture, normalized schemas, and reliable CRUD workflows.",
  },
  {
    number: "02",
    title: "Shopify & Storefronts",
    description: "Custom Liquid templates, modular theme sections, and mobile-first optimization.",
  },
  {
    number: "03",
    title: "UI / UX Craft",
    description: "Clean hierarchy, intuitive user flows, and responsive layouts across every screen.",
  },
  {
    number: "04",
    title: "Maintainable Engineering",
    description: "Readable code, Git version control, SDLC discipline, and clear handover notes.",
  },
] as const;

export const RECRUITER_SNAPSHOT = [
  { label: "Target Roles", value: "Software, Java, or Full Stack Developer" },
  { label: "Core Stack", value: "Java · Servlets/JSP · SQL · JavaScript · Liquid" },
  { label: "Education", value: "MCA (2027) · BCA (2025, CGPA 7.16/10)" },
  { label: "Work Mode", value: "On-site Kolkata · Remote across India" },
  { label: "Languages", value: "English · Hindi · Bengali (Native)" },
  { label: "Availability", value: "Immediate for freelance & entry-level roles" },
] as const;

export const CLIENT_GUARANTEES = [
  {
    title: "< 24 hr response",
    detail: "Direct communication on email or WhatsApp — no middlemen.",
  },
  {
    title: "Fixed, clear scope",
    detail: "Agreed timeline, milestones, and deliverables before coding starts.",
  },
  {
    title: "Mobile + desktop QA",
    detail: "Checked across phones, tablets, and laptops before handover.",
  },
  {
    title: "Clean code handover",
    detail: "Readable architecture, setup notes, and zero lock-in.",
  },
] as const;

export const CLIENT_FAQS = [
  {
    question: "How quickly can you start on a freelance project?",
    answer:
      "Immediately. Send a quick brief with your goal and target date — I'll reply within 24 hours with a clear plan, realistic timeline, and straightforward estimate.",
  },
  {
    question: "What types of projects do you deliver best?",
    answer:
      "Shopify Liquid theme customization and speed/mobile optimization, custom Java & MySQL web apps (booking systems, queues, dashboards, CRUD tools), and sharp responsive websites.",
  },
  {
    question: "Will my site or app look smooth on both phones and laptops?",
    answer:
      "Yes — every build is designed mobile-first with clean typography, comfortable touch targets, smooth interactions, and cross-screen layout checks before delivery.",
  },
  {
    question: "Are you open to full-time roles and internships too?",
    answer:
      "Yes. I'm available for entry-level Software Developer, Java Developer, and Full Stack roles on-site in Kolkata or remote across India.",
  },
] as const;

export interface ServiceOffering {
  id: "freelance" | "fulltime";
  kicker: string;
  number: string;
  title: string;
  description: string;
  scopes: string[];
  deliverables: string[];
  ctaLabel: string;
  ctaContext: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    id: "freelance",
    kicker: "For Businesses & Founders",
    number: "01",
    title: "Freelance Builds",
    description:
      "Focused, high-craft web work delivered cleanly — from Shopify theme customization and landing pages to database-backed internal tools.",
    scopes: ["Shopify & Liquid", "Web Apps", "Landing Pages", "UI Refactors"],
    deliverables: [
      "Clear scope, timeline, and pricing agreed before work begins.",
      "Weekly reviewable progress updates with clean source code.",
      "Mobile-first, responsive layouts tested across screen sizes.",
      "Handover notes so you can manage or extend it comfortably.",
    ],
    ctaLabel: "Start a Freelance Project",
    ctaContext: "Freelance Web / Shopify Project",
  },
  {
    id: "fulltime",
    kicker: "For Hiring Teams",
    number: "02",
    title: "Full-Time & Internships",
    description:
      "Entry-level Software Developer, Java Developer, or Full Stack roles where strong computer-science fundamentals and fast learning create real value.",
    scopes: ["Java / OOP", "SQL & DBMS", "REST APIs", "Frontend Web"],
    deliverables: [
      "Hands-on foundation in Java, SQL, JavaScript, HTML5, and CSS3.",
      "Coursework grounded in DSA, DBMS, OOP, OS, and SDLC practices.",
      "Practical coding simulation completed with Deloitte Technology.",
      "Open to on-site roles in Kolkata or remote opportunities across India.",
    ],
    ctaLabel: "Discuss a Role",
    ctaContext: "Entry-Level Software Developer Role",
  },
];

export type ProjectId = "ledgerflow" | "fixnear" | "evcharge" | "fitgo" | "graharatna";

export type ProjectFilter = "All" | "Full-Stack" | "Shopify";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: ProjectId;
  filterCategory: Exclude<ProjectFilter, "All">;
  number: string;
  category: string;
  badge?: string;
  title: string;
  subtitle: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  coverLabel: string;
  coverBadge: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  metrics: ProjectMetric[];
  contributions: string[];
  highlights: { label: string; detail: string }[];
  inquiryContext: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "ledgerflow",
    filterCategory: "Full-Stack",
    number: "01",
    category: "Full-Stack · Next.js, TypeScript & PostgreSQL",
    badge: "New",
    title: "LedgerFlow",
    subtitle: "Smart Invoice & Receipt Auto-Accountant",
    summary:
      "A full-stack financial document-to-ledger platform pairing Gemini AI extraction with deterministic decimal math verification, fuzzy duplicate checks, and immutable double-entry bookkeeping.",
    coverImage: "/projects/ledgerflow-cover.png",
    coverAlt: "LedgerFlow split-pane invoice reviewer and balanced double-entry ledger dashboard on a laptop",
    coverLabel: "ledgerflow.app / reviewer",
    coverBadge: "Next.js · PostgreSQL",
    problem:
      "Manually keying receipts into accounting ledgers is error-prone, while naive AI wrappers blindly trust hallucinated totals, mix currencies, or post duplicate bills.",
    approach:
      "Built on Next.js 16, TypeScript, Prisma 7, and PostgreSQL 16 with a pluggable DocumentExtractor (@google/genai + zero-key Mock mode), decimal.js arithmetic reconciliation (±0.02 tolerance), SHA-256 + Levenshtein dedupe, and a Split-Pane Human-in-the-Loop Reviewer.",
    outcome:
      "Delivers end-to-end automated receipt ingestion, currency-grouped Recharts dashboards, balanced Debit = Credit journal posting, formula-safe CSV/JSON exports, and 17/17 passing Vitest unit tests.",
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL 16", "Gemini API", "Vitest"],
    metrics: [
      { value: "Debit=Credit", label: "Immutable double-entry" },
      { value: "±0.02", label: "Decimal math gate" },
      { value: "17/17", label: "Vitest tests passing" },
    ],
    contributions: [
      "Designed a normalized PostgreSQL schema with NUMERIC(14,2) money columns, Chart of Accounts seeding, and immutable journal entries.",
      "Engineered a deterministic validator using decimal.js to catch subtotal/tax/tip mismatches, line-item errors, and invalid currencies before posting.",
      "Built a pluggable DocumentExtractor supporting live Gemini structured output (@google/genai) alongside a zero-API-key MockExtractor.",
      "Implemented SHA-256 exact-duplicate rejection (409), Levenshtein fuzzy matching, and vendor category memory.",
      "Crafted a mobile-friendly Split-Pane Reviewer, Recharts dashboard, and formula-injection-safe CSV/JSON ledger exports.",
    ],
    highlights: [
      { label: "Trust Layer", detail: "Deterministic decimal.js verification prevents AI math errors from hitting the ledger" },
      { label: "Bookkeeping", detail: "Transactional Debit = Credit journal posting with Chart of Accounts mapping" },
      { label: "Security", detail: "UUID safe storage, 15 MB/MIME checks, and CSV formula-injection escaping" },
    ],
    inquiryContext: "AI Document Processing & Accounting Web App (like LedgerFlow)",
    repoUrl: "https://github.com/biswadip-s/smart-auto-accountant",
  },
  {
    id: "fixnear",
    filterCategory: "Full-Stack",
    number: "02",
    category: "Full-Stack · Spring Boot & React",
    badge: "Live",
    title: "FixNear",
    subtitle: "Civic Problem Reporting & Resolution Portal",
    summary:
      "A live multi-role platform where citizens report civic issues with photo evidence, workers track assignments, and admins monitor SLA resolution — with English & বাংলা support.",
    coverImage: "/projects/fixnear-cover.png",
    coverAlt: "FixNear civic problem reporting portal with admin SLA dashboard and mobile citizen report view",
    coverLabel: "fixnear-mu.vercel.app",
    coverBadge: "Spring Boot · React",
    problem:
      "Civic complaints reported through disconnected calls or messages often get lost with no tracking ID, no photo verification, and zero accountability on response times.",
    approach:
      "Built a Spring Boot 3.4 REST API (Java 21) with JWT authentication, role-based dashboards (Citizen, Worker, Admin), MongoDB Atlas + GridFS media storage, and an automated SLA scheduler, paired with a responsive React 18 frontend.",
    outcome:
      "Shipped live across Vercel and Render with real-time complaint tracking IDs, proof-of-work photo uploads, bilingual UI (English / বাংলা), and transparent resolution status from submission to close.",
    stack: ["Java 21", "Spring Boot", "React", "MongoDB", "JWT", "GridFS"],
    metrics: [
      { value: "3 roles", label: "Citizen · Worker · Admin" },
      { value: "EN / বাংলা", label: "Bilingual interface" },
      { value: "Live", label: "Vercel + Render cloud" },
    ],
    contributions: [
      "Architected Spring Boot REST APIs with stateless JWT authentication and role-based access control.",
      "Implemented MongoDB GridFS storage for uploading and streaming photo proof directly inside complaints.",
      "Built a scheduled SLA monitor to flag overdue civic tickets and keep department response times visible.",
      "Designed three responsive React dashboards with tracking IDs, status filters, and English / বাংলা switching.",
      "Containerized the backend with Docker and deployed live on Render and Vercel.",
    ],
    highlights: [
      { label: "Security", detail: "JWT auth filter with role-scoped endpoints for citizens, workers, and admins" },
      { label: "Media", detail: "GridFS proof-photo upload and retrieval without external storage bloat" },
      { label: "Accessibility", detail: "Clean bilingual UX designed for fast reporting on mobile phones" },
    ],
    inquiryContext: "Full-Stack SaaS / Portal App (like FixNear)",
    liveUrl: "https://fixnear-mu.vercel.app",
    repoUrl: "https://github.com/biswadip-s/fixnear",
  },
  {
    id: "evcharge",
    filterCategory: "Full-Stack",
    number: "03",
    category: "Full-Stack Java · MySQL",
    title: "EVCharge Operations",
    subtitle: "EV Charging Station Queue & Billing System",
    summary:
      "A transactional Java MVC web app that reserves charging ports, manages station waiting queues in strict FIFO order, tracks kWh consumption, and calculates bills with printable receipts.",
    coverImage: "/projects/evcharge-cover.png",
    coverAlt: "EVCharge Operations charging bay dashboard, FIFO queue, and mobile receipt preview",
    coverLabel: "evcharge.app / operations",
    coverBadge: "Java · MySQL 8.0",
    problem:
      "When charging ports fill up, manual bookings lead to double-assigned bays, unfair wait ordering, lost kWh readings, and billing errors whenever tariff rates change.",
    approach:
      "Built on Jakarta Servlet 6.0, JSP, JDBC, and MySQL 8.0 (Apache Tomcat 10.1) using row-level locking (`SELECT ... FOR UPDATE`) inside transactions. Added an operator dashboard, port maintenance locks, tariff snapshots per session, live fee preview, printable receipts, and CSV export.",
    outcome:
      "Eliminated double bookings with atomic reservation transactions, automatically promoted queued vehicles the moment a port frees up, and delivered clean server-side BigDecimal billing across desktop and mobile screens.",
    stack: ["Java", "Servlets / JSP", "JDBC", "MySQL 8.0", "Tomcat 10.1", "MVC"],
    metrics: [
      { value: "FIFO", label: "Auto-assigned waiting queue" },
      { value: "ACID", label: "Row-locked transactions" },
      { value: "6 routes", label: "Dashboard, billing & CSV" },
    ],
    contributions: [
      "Engineered atomic port reservation and FIFO queue fallback using MySQL transactions and SELECT ... FOR UPDATE row locking.",
      "Automated queue promotion whenever a session completes, a reservation is cancelled, a port leaves maintenance, or a new port is added.",
      "Implemented server-side BigDecimal fee billing (kWh × rate) with tariff snapshots so future rate updates never alter past invoices.",
      "Built an XSS-escaped JSP operator UI with live fee preview modal, elapsed-time kWh estimator, printable receipts, and CSV export.",
      "Structured clean MVC layers (Models, DAOs, Servlets, DBConnection via external db.properties) with PreparedStatements throughout.",
    ],
    highlights: [
      { label: "Concurrency", detail: "Transaction locking prevents two vehicles from reserving the same bay" },
      { label: "Billing", detail: "Authoritative BigDecimal kWh math with printable invoice view" },
      { label: "Security", detail: "Parameterized SQL, HTML escaping, and Post-Redirect-Get flows" },
    ],
    inquiryContext: "Java / SQL Booking, Queue, or Billing System (like EVCharge Operations)",
    repoUrl: "https://github.com/biswadip-s/EVChargingQueue",
  },
  {
    id: "fitgo",
    filterCategory: "Full-Stack",
    number: "04",
    category: "Full-Stack Application",
    title: "FitGo",
    subtitle: "Fitness & Grocery Management System",
    summary:
      "A full-stack management platform uniting fitness routines and grocery tracking inside a normalized SQL database with fast, mobile-first CRUD workflows.",
    coverImage: "/projects/fitgo-cover.png",
    coverAlt: "FitGo fitness and grocery management dashboard shown on desktop laptop and mobile phone",
    coverLabel: "fitgo.app / dashboard",
    coverBadge: "Java · SQL · CRUD",
    problem:
      "Tracking fitness plans and grocery lists separately across notes and spreadsheets leads to duplicate entries, inconsistent records, and tedious manual updates.",
    approach:
      "Engineered a Java backend paired with a normalized relational SQL schema and structured data-access logic. Designed a clean, mobile-first HTML5/CSS3/JavaScript interface following OOP modularity and SDLC practices.",
    outcome:
      "Delivered a cohesive single-system workflow that reduced estimated manual record-keeping effort by 49% while keeping records reliable, structured, and easy to update from desktop or mobile.",
    stack: ["Java", "SQL", "JavaScript", "HTML5", "CSS3", "OOP", "CRUD"],
    metrics: [
      { value: "~49%", label: "Less manual record-keeping" },
      { value: "CRUD", label: "Normalized SQL workflows" },
      { value: "Mobile-first", label: "Responsive UI across devices" },
    ],
    contributions: [
      "Developed core application logic and backend workflows using Java and OOP principles.",
      "Designed a normalized relational SQL database for reliable record storage and querying.",
      "Implemented complete Create, Read, Update, and Delete (CRUD) operations with clean data-access logic.",
      "Built a responsive, mobile-first interface using HTML5, CSS3, and JavaScript.",
      "Applied modular architecture and SDLC practices to keep code readable and maintainable.",
    ],
    highlights: [
      { label: "Backend", detail: "Modular Java application layer with clear separation of concerns" },
      { label: "Database", detail: "Normalized SQL schema minimizing redundancy and update errors" },
      { label: "Experience", detail: "Fast, uncluttered responsive views built for everyday tracking" },
    ],
    inquiryContext: "Full-Stack / Database-Backed Web Application (like FitGo)",
    repoUrl: "https://github.com/biswadip-s/FitGo",
  },
  {
    id: "graharatna",
    filterCategory: "Shopify",
    number: "05",
    category: "Ecommerce · Shopify",
    badge: "Live",
    title: "GrahaRatna",
    subtitle: "Shopify Store Optimization",
    summary:
      "A storefront optimization project focused on reusable Shopify Liquid theme architecture, sharper mobile product experiences, and cleaner front-end maintainability.",
    coverImage: "/projects/graharatna-cover.jpg",
    coverAlt: "GrahaRatna Shopify gemstone storefront featuring natural amethyst product page on laptop and smartphone",
    coverLabel: "graharatna.store / product.liquid",
    coverBadge: "Shopify · Liquid",
    problem:
      "Inconsistent product page layouts, repetitive hard-coded sections, and cramped mobile behavior slowed down store updates and weakened the browsing experience.",
    approach:
      "Customized Shopify Liquid templates with semantic HTML, modular CSS, and targeted JavaScript. Converted repetitive UI blocks into reusable theme sections and refactored storefront assets for consistency.",
    outcome:
      "Improved the storefront experience across 95% of product pages and reduced repetitive theme-development effort by an estimated 6 hours per week.",
    stack: ["Shopify Liquid", "JavaScript", "HTML5", "CSS3", "Responsive Design"],
    metrics: [
      { value: "95%", label: "Product pages optimized" },
      { value: "~6 hrs/wk", label: "Repeat dev effort saved" },
      { value: "Modular", label: "Reusable Liquid sections" },
    ],
    contributions: [
      "Customized Shopify Liquid templates with HTML, CSS, and JavaScript for sharper product pages.",
      "Engineered reusable, modular theme sections that cut repeat theme-development time.",
      "Refactored front-end HTML and CSS structures for consistent, maintainable page layouts.",
      "Improved mobile usability and responsive behavior across key customer journeys.",
      "Optimized front-end assets and layout structures across 95% of product pages.",
    ],
    highlights: [
      { label: "Architecture", detail: "Reusable Shopify Liquid theme blocks for faster store updates" },
      { label: "Responsiveness", detail: "Consistent product layouts tuned for mobile shoppers" },
      { label: "Maintainability", detail: "Refactored front-end styling that scales cleanly with new pages" },
    ],
    inquiryContext: "Shopify Store Customization & Optimization (like GrahaRatna)",
    liveUrl: "https://www.graharatna.store/",
  },
];

export type SkillIconKey = "code" | "layout" | "spark" | "database" | "terminal" | "bag";

export interface SkillGroup {
  number: string;
  icon: SkillIconKey;
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    number: "01",
    icon: "code",
    title: "Java Development",
    category: "Core Language",
    description:
      "Writing clean, modular applications grounded in object-oriented design and problem solving.",
    tags: ["Java", "OOP", "DSA", "SDLC"],
  },
  {
    number: "02",
    icon: "layout",
    title: "Frontend Engineering",
    category: "Web UI",
    description:
      "Building fast, responsive, and accessible web interfaces that feel natural on every screen size.",
    tags: ["TypeScript", "Next.js", "React", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "03",
    icon: "database",
    title: "Backend & Databases",
    category: "Data Layer",
    description:
      "Designing normalized relational schemas, transactional JDBC workflows, Prisma ORM, and REST APIs.",
    tags: ["PostgreSQL", "MySQL", "Prisma", "Servlets / JSP", "REST APIs"],
  },
  {
    number: "04",
    icon: "bag",
    title: "Shopify Development",
    category: "Ecommerce",
    description:
      "Customizing Liquid storefronts with reusable sections, cleaner markup, and smoother mobile UX.",
    tags: ["Shopify", "Liquid", "Theme Sections", "Optimization"],
  },
  {
    number: "05",
    icon: "spark",
    title: "UI / UX Thinking",
    category: "Product Design",
    description:
      "Structuring clear information hierarchy, user journeys, and frictionless interaction patterns.",
    tags: ["User Flows", "Visual Hierarchy", "Mobile-First"],
  },
  {
    number: "06",
    icon: "terminal",
    title: "Tools & Workflow",
    category: "Delivery",
    description:
      "Managing codebases cleanly with version control, Tomcat deployment, structured iterations, and modern tooling.",
    tags: ["Git", "GitHub", "Tomcat", "VS Code"],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Clarify goals, user needs, scope, and constraints before writing a single line of code.",
  },
  {
    number: "02",
    title: "Structure",
    description: "Plan data models, reusable components, and clear user flows so everything fits together cleanly.",
  },
  {
    number: "03",
    title: "Build & Review",
    description: "Ship modular, responsive code in reviewable increments with transparent weekly check-ins.",
  },
  {
    number: "04",
    title: "Launch & Handover",
    description: "Refine edge cases, verify responsiveness, and deliver clean code with clear documentation.",
  },
] as const;

export const CERTIFICATES = [
  {
    number: "01",
    issuer: "Deloitte Technology",
    title: "Coding & Development Job Simulation",
    date: "SEP 2026",
    description:
      "Completed practical, job-simulated tasks focused on real-world coding and software development workflows as part of Deloitte’s program.",
    tags: ["Coding & Development", "Practical Simulation", "Software Engineering"],
  },
] as const;

export const EDUCATION = [
  {
    year: "Expected 2027",
    degree: "Master of Computer Applications (MCA)",
    institution: "RCC Institute of Information Technology (RCCIIT)",
    location: "Kolkata, India",
    badge: "Current",
  },
  {
    year: "2025",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Techno India Institute of Information Technology",
    location: "Kolkata, India",
    badge: "CGPA 7.16 / 10",
  },
] as const;

export const COURSEWORK = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Object-Oriented Programming",
  "Web Development",
  "Software Engineering",
  "Operating Systems",
] as const;

export const LANGUAGES = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
] as const;

export const SOFT_SKILLS = [
  "Problem Solving",
  "Teamwork",
  "Clear Communication",
  "Continuous Learning",
] as const;
