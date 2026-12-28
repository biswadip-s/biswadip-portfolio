import {
  CERTIFICATES,
  CLIENT_FAQS,
  EDUCATION,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  RECRUITER_SNAPSHOT,
  SERVICES,
  SKILLS,
} from "../data/portfolio.ts";
import { deriveActions } from "./biswa-knowledge.ts";
import type { ChatAction, ChatSource } from "./biswa-types.ts";

export interface FallbackReply {
  text: string;
  actions: ChatAction[];
  source: ChatSource;
}

function formatProjectReply(id: "ledgerflow" | "fixnear" | "evcharge" | "fitgo" | "graharatna"): string {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return `Check out the Work section to explore ${PROFILE.firstName}'s featured builds.`;
  const links = [
    project.liveUrl ? `Live: ${project.liveUrl}` : null,
    project.repoUrl ? `GitHub: ${project.repoUrl}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return `${project.title} — ${project.subtitle}\n${project.summary}\nStack: ${project.stack.join(", ")}.${links ? `\n${links}` : ""}`;
}

export function getFallbackReply(
  userMessage: string,
  options?: { reason?: "fallback" | "rate_limit" },
): FallbackReply {
  if (options?.reason === "rate_limit") {
    return {
      source: "rate_limit",
      text: `Biswa's live AI is taking a brief breather right now — please try again in a moment. Meanwhile, you can reach ${PROFILE.firstName} directly at ${PROFILE.email} or on WhatsApp (${PROFILE.phone}).`,
      actions: [
        { type: "external", href: `mailto:${PROFILE.email}`, label: "Email Biswadip" },
        { type: "external", href: PROFILE.whatsappHref, label: "WhatsApp" },
        { type: "contact", mode: "freelance", context: "Direct Inquiry", label: "Contact form" },
      ],
    };
  }

  const q = userMessage.trim().toLowerCase();

  // Greetings (English + core Hindi/Bengali; Unicode-safe end boundary)
  if (/^(?:hi+|hello+|hey+|yo+|good\s*(?:morning|afternoon|evening)|namaste|হ্যালো|নমস্কার|नमस्ते|हाय|हेलो)(?=$|[\s!.,?।])[!.,?।\s]*$/i.test(q)) {
    return {
      source: "fallback",
      text: `Hey! I'm Biswa, the AI version of ${PROFILE.firstName}. Ask me about his projects (LedgerFlow, FixNear, EVCharge Operations, FitGo, GrahaRatna), skills, freelance services, full-time availability, or how to get in touch.`,
      actions: [
        { type: "section", sectionId: "work", label: "See Work" },
        { type: "section", sectionId: "skills", label: "View Skills" },
        { type: "contact", mode: "freelance", context: "Freelance Web / Shopify Project", label: "Start a project" },
        { type: "external", href: PROFILE.resumeUrl, label: "View Resume" },
      ],
    };
  }

  // Individual projects
  if (/\bledgerflow\b|auto-?accountant|invoice|receipt|double-?entry/.test(q)) {
    return {
      source: "fallback",
      text: formatProjectReply("ledgerflow"),
      actions: deriveActions(q, "ledgerflow"),
    };
  }
  if (/\bfixnear\b|civic|complaint|spring boot|gridfs/.test(q)) {
    return {
      source: "fallback",
      text: formatProjectReply("fixnear"),
      actions: deriveActions(q, "fixnear"),
    };
  }
  if (/\bev\s*charge|\bev\s*queue|\bevchargingqueue\b|charging|fifo|servlet|jsp|jdbc/.test(q)) {
    return {
      source: "fallback",
      text: formatProjectReply("evcharge"),
      actions: deriveActions(q, "evcharge"),
    };
  }
  if (/\bfitgo\b|fitness|grocery/.test(q)) {
    return {
      source: "fallback",
      text: formatProjectReply("fitgo"),
      actions: deriveActions(q, "fitgo"),
    };
  }
  if (/\bgraharatna\b|shopify|liquid|storefront|ecommerce|e-commerce/.test(q)) {
    return {
      source: "fallback",
      text: formatProjectReply("graharatna"),
      actions: deriveActions(q, "graharatna"),
    };
  }

  // Pricing / cost / quotes (never invent prices)
  if (/\bprices?\b|\bpricing\b|\bcosts?\b|\bcharges?\b|\brates?\b|\bbudget\b|\bquotes?\b|\bfees?\b/.test(q)) {
    return {
      source: "fallback",
      text: `I don't quote fixed prices here since scope varies per project. ${PROFILE.firstName} agrees on a clear scope, timeline, and estimate before coding starts — usually replying within 24 hours. Share your goal via email (${PROFILE.email}), WhatsApp (${PROFILE.phone}), or the contact form.`,
      actions: [
        { type: "contact", mode: "freelance", context: "Project Scope & Estimate", label: "Request estimate" },
        { type: "external", href: `mailto:${PROFILE.email}`, label: "Email Biswadip" },
        { type: "external", href: PROFILE.whatsappHref, label: "WhatsApp" },
      ],
    };
  }

  // Resume
  if (/\bresume\b|\bcv\b|bio\s*data|बायोडाटा|রিজিউম/.test(q)) {
    return {
      source: "fallback",
      text: `You can view or download ${PROFILE.firstName}'s latest resume right below. He's currently pursuing an MCA (2027) after completing his BCA (2025, CGPA 7.16/10) and is open to freelance and entry-level software roles.`,
      actions: [
        { type: "external", href: PROFILE.resumeUrl, label: "View Resume" },
        { type: "section", sectionId: "education", label: "Credentials" },
        { type: "contact", mode: "fulltime", context: "Entry-Level Software Developer Role", label: "Discuss a role" },
      ],
    };
  }

  // Contact info
  if (/\bcontact\b|\bemail\b|\bmail\b|\bphone\b|\bwhatsapp\b|\bcall\b|\breach\b|संपर्क|যোগাযোগ|ফোন|হোয়াটসঅ্যাপ|ईमेल|ইমেইল/.test(q)) {
    return {
      source: "fallback",
      text: `You can reach ${PROFILE.firstName} directly:\n• Email: ${PROFILE.email}\n• Phone / WhatsApp: ${PROFILE.phone}\n• GitHub: ${PROFILE.githubUrl}\n• Location: ${PROFILE.location}`,
      actions: [
        { type: "external", href: `mailto:${PROFILE.email}`, label: "Email Biswadip" },
        { type: "external", href: PROFILE.whatsappHref, label: "WhatsApp" },
        { type: "contact", mode: "freelance", context: "Direct Portfolio Inquiry", label: "Open contact form" },
      ],
    };
  }

  // Full-time / recruiter snapshot
  if (/\bjobs?\b|\broles?\b|\bintern(?:ship)?s?\b|\bfull[\s-]?time\b|\brecruit|\bhiring team\b|\bavailable\b|\bavailability\b|\bwork mode\b|\bremote\b/.test(q)) {
    const mode = RECRUITER_SNAPSHOT.find((r) => r.label === "Work Mode")?.value ?? "Kolkata / Remote";
    return {
      source: "fallback",
      text: `Yes — ${PROFILE.availability}. ${PROFILE.firstName} targets entry-level Software, Java, or Full Stack roles (${mode}). Languages: ${LANGUAGES.map((l) => `${l.name} (${l.level})`).join(", ")}.`,
      actions: [
        { type: "contact", mode: "fulltime", context: "Entry-Level Software Developer Role", label: "Discuss a role" },
        { type: "external", href: PROFILE.resumeUrl, label: "View Resume" },
        { type: "section", sectionId: "education", label: "Credentials" },
      ],
    };
  }

  // Freelance / services / start a project
  if (/\bhire\b|\bfreelance\b|\bservices?\b|\bbuild\b|\bwebsites?\b|\blanding pages?\b/.test(q)) {
    const freelance = SERVICES.find((s) => s.id === "freelance");
    const faq = CLIENT_FAQS[1];
    return {
      source: "fallback",
      text: `${freelance?.description ?? ""} ${faq.answer} ${PROFILE.firstName} responds within 24 hours with a clear scope and timeline.`,
      actions: [
        { type: "contact", mode: "freelance", context: "Freelance Web / Shopify Project", label: "Start a project" },
        { type: "section", sectionId: "services", label: "View Services" },
        { type: "section", sectionId: "work", label: "See Work" },
      ],
    };
  }

  // Education & certifications
  if (/\beducation\b|\bdegree\b|\bmca\b|\bbca\b|\bcollege\b|\brcciit\b|\btechno\b|\bdeloitte\b|\bcert/.test(q)) {
    const eduLines = EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.year}, ${e.badge})`).join("\n");
    const cert = CERTIFICATES[0];
    return {
      source: "fallback",
      text: `${PROFILE.firstName}'s credentials:\n${eduLines}\n• ${cert.title} — ${cert.issuer} (${cert.date})`,
      actions: deriveActions(q, "education deloitte resume"),
    };
  }

  // Skills / stack
  if (/\bskills?\b|\bstacks?\b|\btech\b|\bjava\b|\bsql\b|\bmysql\b|\bjavascript\b|\breact\b|\bcss\b|\bhtml\b/.test(q)) {
    const list = SKILLS.map((s) => `• ${s.title}: ${s.tags.join(", ")}`).join("\n");
    return {
      source: "fallback",
      text: `Here is ${PROFILE.firstName}'s core stack:\n${list}`,
      actions: [
        { type: "section", sectionId: "skills", label: "View Skills" },
        { type: "section", sectionId: "work", label: "See Work" },
      ],
    };
  }

  // Projects overview
  if (/\bprojects?\b|\bwork\b|\bportfolio\b|\bbuilds?\b|\bcase stud(?:y|ies)\b/.test(q)) {
    const summary = PROJECTS.map((p) => `• ${p.title} (${p.filterCategory}): ${p.subtitle}`).join("\n");
    return {
      source: "fallback",
      text: `Here are ${PROFILE.firstName}'s ${PROJECTS.length} featured builds:\n${summary}`,
      actions: PROJECTS.slice(0, 4).map((p) => ({
        type: "project",
        projectId: p.id,
        label: p.title,
      })),
    };
  }

  // About / who are you
  if (/\bwho are you\b|\babout\b|\bhuman\b|\bbot\b|\breal\b|\bintroduce\b/.test(q)) {
    return {
      source: "fallback",
      text: `I'm Biswa, the AI version of ${PROFILE.name} — a ${PROFILE.title} based in ${PROFILE.shortLocation}. I can walk you through his projects, Java/SQL/Shopify skills, credentials, or connect you directly with him.`,
      actions: [
        { type: "section", sectionId: "about", label: "About Biswadip" },
        { type: "section", sectionId: "work", label: "See Work" },
        { type: "external", href: PROFILE.resumeUrl, label: "View Resume" },
      ],
    };
  }

  // Off-topic or unrecognized (including non-English queries in fallback mode)
  return {
    source: "fallback",
    text: `I'm focused on ${PROFILE.firstName}'s portfolio — his projects, skills, credentials, freelance work, and full-time availability. Try one of the quick buttons below, or reach out to ${PROFILE.firstName} directly at ${PROFILE.email}.`,
    actions: [
      { type: "section", sectionId: "work", label: "See Work" },
      { type: "section", sectionId: "skills", label: "View Skills" },
      { type: "external", href: `mailto:${PROFILE.email}`, label: "Email Biswadip" },
      { type: "external", href: PROFILE.whatsappHref, label: "WhatsApp" },
    ],
  };
}
