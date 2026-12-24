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
    value: "~49%",
    label: "Less manual tracking",
    detail: "FitGo full-stack app",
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
  {
    value: "7.16",
    label: "BCA CGPA · MCA ’27",
    detail: "RCCIIT, Kolkata",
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
  { label: "Core Stack", value: "Java · SQL · JavaScript · HTML5 · CSS3 · Liquid" },
  { label: "Education", value: "MCA (2027) · BCA (2025, CGPA 7.16/10)" },
  { label: "Work Mode", value: "On-site Kolkata · Remote across India" },
  { label: "Languages", value: "English · Hindi · Bengali (Native)" },
  { label: "Availability", value: "Immediate for freelance & entry-level roles" },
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

export type ProjectId = "fitgo" | "graharatna";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: ProjectId;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  metrics: ProjectMetric[];
  contributions: string[];
  highlights: { label: string; detail: string }[];
  inquiryContext: string;
}

export const PROJECTS: Project[] = [
  {
    id: "fitgo",
    number: "01",
    category: "Full-Stack Application",
    title: "FitGo",
    subtitle: "Fitness & Grocery Management System",
    summary:
      "A full-stack management platform uniting fitness routines and grocery tracking inside a normalized SQL database with fast, mobile-first CRUD workflows.",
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
  },
  {
    id: "graharatna",
    number: "02",
    category: "Ecommerce · Shopify",
    title: "GrahaRatna",
    subtitle: "Shopify Store Optimization",
    summary:
      "A storefront optimization project focused on reusable Shopify Liquid theme architecture, sharper mobile product experiences, and cleaner front-end maintainability.",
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
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    number: "03",
    icon: "database",
    title: "Backend & Databases",
    category: "Data Layer",
    description:
      "Designing normalized relational schemas, dependable CRUD workflows, and REST API foundations.",
    tags: ["SQL", "DBMS", "CRUD", "REST APIs"],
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
      "Managing codebases cleanly with version control, structured iterations, and modern dev tooling.",
    tags: ["Git", "GitHub", "VS Code"],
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
