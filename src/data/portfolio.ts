import type {
  EducationItem,
  ExperienceItem,
  FeaturedProject,
  Links,
  Practice,
  OtherProject,
  Profile,
  Site,
  SkillGroup,
} from "./types";

/*
 * Everything personal on the site lives in this file; components only render it.
 *
 * - A value that is empty or starts with "YOUR_" is treated as not configured
 *   and hidden, so placeholders never show up as broken links.
 * - Files referenced from /public (resume, avatar, cover) are linked only once
 *   the file actually exists there. Drop the file in and rebuild.
 */

export const site: Site = {
  // TODO: set the real domain once deployed (e.g. "https://himanshur4.vercel.app").
  // It turns on the canonical URL, sitemap entry and absolute social-preview URLs.
  // NEXT_PUBLIC_SITE_URL overrides it; on Vercel the production URL is used as a fallback.
  url: "YOUR_SITE_URL",
  description:
    "Software Engineer (IIIT Ranchi) building distributed backends, real-time services, and web apps. Open to SDE / SWE roles.",
};

export const profile: Profile = {
  name: "Himanshu Raj",
  firstName: "Himanshu",
  lastName: "Raj",
  role: "Software Engineer",
  location: "Ranchi, India",
  headline: "Distributed backends, real-time services, and end-to-end web apps.",
  intro:
    "Final-year CSE at IIIT Ranchi · Ex-Full Stack Intern at CreditSea.",
  availability: "Open to SDE / SWE roles",
  // Add a square-ish photo at public/avatar.jpg (or change the path). Initials show until then.
  avatar: { src: "/avatar2.png", alt: "Portrait of Himanshu Raj" },
  // Your cover photo: save it as public/cover.jpg (for a .png or .webp, change the path here).
  // Until that file exists, the generated contour drawing is shown instead.
  cover: { src: "/cover48.png", alt: "cover" },
  coverCaption: "himanshu.tech37@gmail.com",
};

export const links: Links = {
  email: "himanshu.tech37@gmail.com",
  github: "https://github.com/himanshur4",
  linkedin: "https://linkedin.com/in/himanshur4",
  // Put the PDF at public/Himanshu_Raj_Resume.pdf and every Resume link turns on.
  resume: "/Himanshu_Raj_Resume.pdf",
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "eventrail",
    name: "EventRail",
    period: "2026",
    kind: "Event streaming broker",
    description:
      "Zero-dependency TypeScript event broker over TCP with CRC32 crash-safe logs, heartbeat partition rebalancing, and 250+ crash-simulation tests.",
    stack: ["TypeScript", "Node.js", "TCP", "Binary protocol", "Storage engine"],
    source: "https://github.com/himanshur4/event-rail",
  },
  {
    slug: "chatter",
    name: "Chatter",
    period: "2026",
    kind: "Real-time chat",
    description:
      "Three-microservice chat app (REST + RabbitMQ) with Socket.IO presence/receipts, Redis OTP rate-limiting, and automated AWS EC2 deploys with rollback.",
    stack: ["TypeScript", "Next.js", "RabbitMQ", "Redis", "Socket.IO", "Docker", "AWS EC2"],
    source: "https://github.com/himanshur4/chatter",
    demo: "https://chatter-t.me",
  },
  {
    slug: "lernix",
    name: "Lernix",
    period: "2025–26",
    kind: "Course platform",
    description:
      "Course marketplace with Clerk RBAC, Redis-cached catalogs, and signed Stripe webhooks for server-verified enrollment.",
    stack: ["React", "Express", "MongoDB", "Redis", "Stripe", "Clerk"],
    source: "https://github.com/himanshur4/lernix-learning-platform",
    demo: "https://lernix-psi-two.vercel.app",
  },
  {
    slug: "vibecall",
    name: "VibeCall",
    period: "2025",
    kind: "Video & chat",
    description:
      "1:1 video calling and messaging app backed by an Express API issuing Stream tokens and httpOnly JWT auth.",
    stack: ["React", "Express", "MongoDB", "TanStack Query", "Stream SDK"],
    source: "https://github.com/himanshur4/VibeCall",
    demo: "https://vibe-call.vercel.app",
  },
  {
    slug: "khetmitra",
    name: "KhetMitra",
    period: "2026",
    kind: "AI farm advisor",
    description:
      "Voice-first Hindi/English farm advisor pulling live weather, mandi prices, and soil data with source-grounded guardrails and crop alerts.",
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Gemini", "PostgreSQL", "pgvector"],
    source: "https://github.com/himanshur4/khet-mittar",
    demo: "https://khet-mittar.vercel.app",
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "ExpenseWise",
    period: "2025",
    description:
      "GraphQL expense tracker with MongoDB-backed Passport sessions and category charts.",
    stack: ["React", "GraphQL", "Apollo", "MongoDB", "Passport"],
    source: "https://github.com/himanshur4/Expense-wise",
    // The Render demo (https://expense-wise-o97x.onrender.com) didn't respond on
    // 2026-10-24. Add it back as `demo` once it loads again.
  },
  {
    name: "TripNest",
    period: "2025",
    description:
      "Firebase trip planner with day-by-day itineraries and Gemini-assisted discovery.",
    stack: ["React", "Firebase", "Firestore", "TanStack Query", "Gemini API"],
    source: "https://github.com/himanshur4/trip-nest",
    demo: "https://trip-nest-1.web.app",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer Intern",
    org: "CreditSea",
    location: "Remote",
    period: "Sep – Oct 2025",
    points: [
      "Built 10+ dynamic push-notification REST APIs, enabling no-code admin broadcasts.",
      "Automated cron reminders for 50,000+ DAU to improve flow completion.",
      "Cut API latency by 60% using MongoDB aggregation pipelines.",
      "Shipped monthly loan-report APIs and admin dashboard modules for installment tracking.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "IIIT Ranchi",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2023 – 2027",
    detail: "CGPA 8.02 / 10",
  },
];

// Only max ratings are shown, and they rise on their own (src/lib/cp-ratings.ts). These values
// are the floor and the fallback for when a platform can't be reached. Last checked 2026-11-04.
export const practice: Practice = {
  summary: "1,500+ DSA problems · 100+ contests.",
  profiles: [
    {
      platform: "LeetCode",
      handle: "rajhimanshu403",
      href: "https://leetcode.com/u/rajhimanshu403",
      maxRating: 1841,
    },
    {
      platform: "Codeforces",
      handle: "himanshur4",
      href: "https://codeforces.com/profile/himanshur4",
      maxRating: 1280,
    },
    {
      platform: "AtCoder",
      handle: "himanshur4",
      href: "https://atcoder.jp/users/himanshur4",
      maxRating: 509,
    },
    {
      platform: "CodeChef",
      handle: "himanshur4",
      href: "https://www.codechef.com/users/himanshur4",
      maxRating: 1673,
    },
  ],
};

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "C++", "Java", "Python", "SQL", "JavaScript"] },
  {
    label: "Backend",
    items: ["Node.js", "Express", "GraphQL", "Socket.IO", "Prisma", "REST APIs"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Zustand", "Redux"],
  },
  {
    label: "Data & Messaging",
    items: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "RabbitMQ"],
  },
  {
    label: "Infra & Core",
    items: ["AWS EC2", "Docker", "GitHub Actions", "Nginx", "Linux", "DSA", "OS", "DBMS", "Networks"],
  },
];

/** In-page sections, in order. Used by the navigation. */
export const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "problem-solving", label: "Problem solving" },
  { id: "contact", label: "Contact" },
] as const;
