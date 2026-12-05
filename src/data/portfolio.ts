export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  accent: "terracotta" | "forest";
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const PROFILE = {
  name: "Prasanth Kathi",
  handle: "prasanthkathi",
  title: "Software & AI Engineer",
  tagline:
    "I engineer production web, mobile, and AI-powered systems — turning complex APIs and LLM workflows into reliable software.",
  subBio:
    "Production experience shipping full-stack platforms, webhook-driven WhatsApp Cloud API automation, and Dockerized deployments with TypeScript, Python, React, and FastAPI.",
  email: "prasanthkathi05@gmail.com",
  phone: "+91 9652824932",
  location: "Kakinada, Andhra Pradesh, India",
  availability: "Open to AI / Full-Stack Roles & Select Freelance",
  resumePath: "/Prasanth_Kathi_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/prasanth-kathi",
  github: "https://github.com/prasanth-2812",
};

export const PROJECTS: Project[] = [
  {
    id: "2io-platform",
    index: "01",
    title: "2io — Intelligent Operations Platform",
    subtitle: "Business Messaging, Automation & Analytics",
    category: "Production SaaS / Full-Stack",
    year: "2026",
    liveUrl: "https://2io.live",
    summary:
      "Production business operations and customer communication platform powering automated WhatsApp campaigns, template workflows, real-time webhooks, and analytics dashboards.",
    problem:
      "Businesses needed a unified operations hub to orchestrate high-volume customer messaging, track delivery/engagement events in real time, and automate multi-step communication workflows without manual intervention.",
    architecture:
      "Built modular React + TypeScript frontend views backed by Node.js and FastAPI services. Integrated WhatsApp Cloud API webhooks for asynchronous message state tracking, template management, and campaign analytics, deployed via Docker and Nginx on Ubuntu.",
    highlights: [
      "Engineered end-to-end WhatsApp Cloud API integrations including campaigns, approved message templates, and webhook event pipelines.",
      "Designed and consumed internal & third-party REST APIs connecting operations workflows with external services.",
      "Built interactive analytics dashboards for campaign performance and delivery telemetry.",
      "Maintained production web & mobile features with Dockerized deployments and SQL databases.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "WhatsApp Cloud API", "Docker", "Nginx"],
    accent: "terracotta",
  },
  {
    id: "best-technologies",
    index: "02",
    title: "Best Technologies — Computer Service Center",
    subtitle: "Freelance Business Website, Local SEO & Lead Capture",
    category: "Freelance / Web & SEO",
    year: "2026",
    liveUrl: "https://besttechnologies.besttechbazar.com/",
    summary:
      "Designed, developed, and deployed a complete responsive website for a computer service center with full on-page and technical SEO for local customer search visibility.",
    problem:
      "A local computer service center needed a trustworthy, mobile-first web presence to rank for local customer searches and convert service inquiries online.",
    architecture:
      "Owned end-to-end delivery from requirements to live deployment — built responsive UI views alongside full technical SEO (meta tags, structured data, sitemap, and page speed optimization).",
    highlights: [
      "Owned complete freelance delivery from requirements gathering to live deployment and client handover.",
      "Implemented full on-page & technical SEO (meta tags, JSON-LD structured data, XML sitemap, and page speed optimization).",
      "Engineered responsive layouts tailored for mobile, tablet, and desktop visitors.",
      "Improved local search visibility for customers looking for computer repair and IT services.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Technical SEO", "Structured Data"],
    accent: "forest",
  },
  {
    id: "phishing-detector",
    index: "03",
    title: "Phishing Website Detector",
    subtitle: "ML Classification & Real-Time URL Analysis",
    category: "Machine Learning / Security",
    year: "2025",
    summary:
      "A machine learning classification system designed to detect malicious and phishing URLs by extracting structural, lexical, and domain features in real time.",
    problem:
      "End users frequently fall prey to lookalike phishing domains that bypass static blocklists. A lightweight, feature-driven ML classifier was needed to evaluate suspicious URLs immediately.",
    architecture:
      "Led the final-year engineering team to build a Python ML classification pipeline paired with a clean web interface (HTML, CSS, JavaScript) for instant URL inspection and risk scoring.",
    highlights: [
      "Led team architecture, model training, and feature extraction workflow in Python.",
      "Evaluated classification models to minimize false positives on legitimate domains.",
      "Built an intuitive web frontend for real-time URL submission and clear risk feedback.",
    ],
    stack: ["Python", "Machine Learning", "Scikit-Learn", "HTML", "CSS", "JavaScript"],
    accent: "forest",
  },
  {
    id: "bronotes",
    index: "04",
    title: "BroNotes — Expense & Shared Notes",
    subtitle: "Mobile-First Personal Finance & Collaboration",
    category: "Mobile App / Flutter",
    year: "2025",
    summary:
      "A clean, mobile-first Flutter application combining daily expense tracking with shared collaborative notes in one distraction-free interface.",
    problem:
      "Switching between separate finance trackers and note apps creates friction for students and small groups managing shared expenses and daily tasks.",
    architecture:
      "Crafted a responsive cross-platform Flutter app with structured local/cloud state management, fast entry flows, and a tactile mobile-first UI.",
    highlights: [
      "Designed a unified workflow for logging expenses alongside contextual shared notes.",
      "Prioritized thumb-friendly navigation and snappy transitions for daily mobile usage.",
      "Built reusable Flutter widget components for consistent cross-device rendering.",
    ],
    stack: ["Flutter", "Dart", "Mobile UI/UX", "State Management"],
    accent: "terracotta",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "AI & LLM Workflow Automation",
    description:
      "Turn LLM capabilities into dependable internal tools, prompt pipelines, and automated business workflows — built with strict validation and production observability.",
    deliverables: [
      "LLM API & Agentic Integrations",
      "Automated Messaging & Webhook Pipelines",
      "Internal AI Productivity Dashboards",
    ],
  },
  {
    index: "02",
    title: "Full-Stack Web & Mobile Products",
    description:
      "End-to-end product engineering from crisp, human-crafted interfaces to resilient backend APIs and mobile apps ready for real users.",
    deliverables: [
      "React / Next.js & TypeScript Web Apps",
      "React Native & Flutter Mobile Apps",
      "FastAPI, Node.js & Django REST Backends",
    ],
  },
  {
    index: "03",
    title: "API Integrations & Cloud Deployments",
    description:
      "Connect your product with WhatsApp Cloud API, payment gateways, or third-party services — containerized and deployed cleanly on Linux & AWS.",
    deliverables: [
      "WhatsApp Cloud API & Webhook Systems",
      "Docker, Nginx & CI/CD Pipelines",
      "PostgreSQL, MongoDB & Redis Architecture",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Junior Software Engineer",
    company: "Tanasvi Technologies Pvt Ltd",
    period: "Jan 2026 — Present",
    type: "Full-Time",
    highlights: [
      "Build and maintain production web & mobile features for the 2io operations platform using React, TypeScript, Node.js, Python, and FastAPI.",
      "Developed WhatsApp Cloud API integrations including campaigns, message templates, webhooks, and analytics.",
      "Design and consume REST APIs and third-party integrations connecting internal systems with external services.",
      "Deploy and debug applications using Docker, Nginx, Linux, Git, and SQL databases.",
      "Translate product requirements and bug reports into shipped features, collaborating on UI/UX improvements.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Tanasvi Technologies Pvt Ltd",
    period: "Jul 2025 — Dec 2025",
    type: "Internship",
    highlights: [
      "Developed web application features using Java and modern web technologies in a team-based delivery environment.",
      "Gained hands-on experience in debugging, application development, and structured code collaboration.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Information Technology",
  institution: "Kakinada Institute of Technological Sciences Engineering College (JNTUK)",
  year: "2025",
  leadership:
    "Team Lead, Community Service Project on Smartphone Awareness — organized workshops and seminars on responsible smartphone use, privacy, and cyberbullying.",
  certifications: [
    "HTML Certification — Infosys Springboard",
    "CSS Certification — Infosys Springboard",
  ],
};

export const SKILL_GROUPS = [
  {
    category: "AI & LLM Engineering",
    items: [
      "Google Antigravity",
      "Claude / Cursor / Cline",
      "LLM API Integrations",
      "Prompt Engineering",
      "Workflow Automation",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "FastAPI",
      "Node.js & Express",
      "Django / DRF",
      "WhatsApp Cloud API",
      "Webhooks & Socket.io",
      "JWT & Microservices",
    ],
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Flutter", "SEO"],
  },
  {
    category: "Cloud, DevOps & Data",
    items: [
      "Docker & Compose",
      "AWS (S3)",
      "Linux & Nginx",
      "CI/CD & Jenkins",
      "Terraform & K8s (familiar)",
      "PostgreSQL, MySQL, MongoDB, Redis",
    ],
  },
];
