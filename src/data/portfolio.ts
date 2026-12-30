export interface ExternalLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
  phone: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period?: string;
  category: string;
  badgeNote?: string;
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  engineeringDecisions: string[];
  architectureSummary: string;
  architectureStages: ProjectArchitectureStage[];
  stack: string[];
  outcomes: ProjectMetric[];
  highlights: string[];
  links: {
    github: string;
    liveDemo?: string;
    ci?: string;
  };
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: "Internship" | "Leadership";
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  certificateUrl?: string;
}

export type SkillCategory =
  | "All"
  | "AI & Search"
  | "Full-Stack"
  | "Data & Storage"
  | "Tooling & DevOps"
  | "Core CS";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  context: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  metric?: string;
  featured?: boolean;
  certificateUrl?: string;
  certificateLabel?: string;
}

export const portfolioData = {
  profile: {
    name: "Rahul Saini",
    monogram: "RS",
    headline: "Rahul Saini",
    heroTagline: "Building intelligent software for the real world.",
    heroRoleLine: "Full-Stack Developer · AI Engineer · Computer Engineering, TIET",
    location: "Patiala, Punjab",
    coordinates: "30.3398° N, 76.3869° E",
    university: "Thapar Institute of Engineering & Technology",
    universityShort: "TIET, Patiala",
    degree: "Bachelor of Technology in Computer Engineering",
    period: "2023 – 2027",
    cgpa: "7.5 / 10.0",
    bioLead:
      "I am a Computer Engineering undergraduate at Thapar Institute of Engineering & Technology (2023–2027), focused on shipping full-stack products, retrieval-augmented AI systems, and dependable backend APIs.",
    bioBody:
      "Across internships at Bluestock Fintech and Bold Analytics, I have worked on both production API performance—reducing REST latency by approximately 25% through SQL optimization and Redis caching—and Python/SQL data pipelines built for clear stakeholder reporting. My engineering projects pair typed React interfaces with FastAPI, Flask, PostgreSQL, Redis, and Qdrant so outputs remain fast, auditable, and thoroughly tested.",
    coursework: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
    spokenLanguages: ["English (Professional)", "Hindi (Native)"],
    availability: "B.Tech Computer Engineering · Class of 2027",
  },

  links: {
    github: "https://github.com/RahullSainii",
    linkedin: "https://www.linkedin.com/in/rahul-saini-039852301",
    leetcode: "https://leetcode.com/u/Rahullsainii/",
    email: "rsaini1_be23@thapar.edu",
    phone: "+91 8872144340",
  } satisfies ExternalLinks,

  marqueeRows: [
    [
      {
        src: "/images/nyaya-ai.svg",
        alt: "Minimalist studio view of the NyayaAI legal research interface",
      },
      {
        src: "/images/arch-hybrid-rag.svg",
        alt: "Editorial architectural diagram of a hybrid retrieval pipeline",
      },
      {
        src: "/images/code-workspace.svg",
        alt: "Bluestock Fintech latency reduction benchmark visualization",
      },
      {
        src: "/images/data-topography.svg",
        alt: "Contour relief diagram inspired by 95% bootstrap confidence intervals",
      },
    ],
    [
      {
        src: "/images/amazon-recsys.svg",
        alt: "Editorial ranking interface visual representing the Amazon Recommendation System",
      },
      {
        src: "/images/arch-distributed.svg",
        alt: "Layered architectural plate representing database and caching topology",
      },
      {
        src: "/images/brutalist-campus.svg",
        alt: "Modernist sunlit concrete colonnades inspired by TIET Patiala",
      },
      {
        src: "/images/optical-prism.jpg",
        alt: "Optical glass prism resting on warm off-white stone plaster",
      },
    ],
    [
      {
        src: "/images/eventra-ui.svg",
        alt: "Minimalist interface plate representing the Eventra event ticketing system",
      },
      {
        src: "/images/privacy-ops.svg",
        alt: "Monochrome geometry interface plate representing Privacy-Ops-OpenEnv",
      },
      {
        src: "/images/server-monolith.jpg",
        alt: "Rhythmic brushed aluminum cooling fins in monochrome chiaroscuro",
      },
      {
        src: "/images/chess-strategy.svg",
        alt: "Minimalist Bauhaus chess board honoring the District Chess Gold Medal",
      },
    ],
  ],

  projects: [
    {
      id: "nyaya-ai",
      index: "01",
      title: "NyayaAI",
      subtitle: "Hybrid RAG-Based Indian Legal Research Assistant",
      period: "Mar 2026 – Jun 2026",
      category: "Generative AI · Full-Stack",
      image: "/images/nyaya-ai.svg",
      imageAlt: "NyayaAI editorial interface preview showing hybrid retrieval pipeline",
      summary:
        "An end-to-end AI legal assistant answering Indian law queries in plain language with auditable, citation-backed responses over 35+ ingested statute PDFs and a 70+ section IPC-to-BNS mapping engine.",
      problem:
        "Navigating Indian statutory texts—especially during the 2023 criminal law transition from the Indian Penal Code (IPC) to the Bharatiya Nyaya Sanhita (BNS)—requires cross-referencing dense PDFs and exact section citations without risking hallucinated legal answers.",
      engineeringDecisions: [
        "Combined BM25 lexical matching with Qdrant dense vector similarity and cross-encoder reranking so both exact section references and semantic plain-language queries surface accurate passages.",
        "Built an automated document ingestion and ETL pipeline indexing 35+ Indian statute PDFs into PostgreSQL and Qdrant, preserving source context for inline citations.",
        "Separated IPC-to-BNS mapping into a modular engine covering 70+ sections behind structured FastAPI endpoints and pytest validation.",
        "Implemented a streaming FastAPI backend paired with a type-safe React, TypeScript, and Tailwind CSS frontend using Hooks, Context API for multi-turn state, and JWT-authenticated sessions.",
        "Containerized frontend, backend, and vector store with Docker Compose for reproducible deployment across Render, Neon Postgres, and Qdrant Cloud.",
      ],
      architectureSummary:
        "React/TypeScript client with JWT sessions communicates with streaming FastAPI endpoints backed by PostgreSQL, a hybrid retrieval layer (BM25 + Qdrant + cross-encoder reranker), Groq LLM generation, and the IPC-to-BNS mapping module.",
      architectureStages: [
        {
          step: "01",
          title: "React + TS Client",
          detail: "Multi-turn state, citation views, JWT auth",
        },
        {
          step: "02",
          title: "FastAPI Layer",
          detail: "Streaming REST APIs & IPC-to-BNS endpoints",
        },
        {
          step: "03",
          title: "Hybrid Retrieval",
          detail: "BM25 + Qdrant vector search + reranker",
        },
        {
          step: "04",
          title: "Groq LLM & Data",
          detail: "Cited answers · Neon Postgres · Qdrant Cloud",
        },
      ],
      stack: [
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "FastAPI",
        "Qdrant",
        "PostgreSQL",
        "Groq LLM",
        "BM25",
        "Docker Compose",
        "JWT Auth",
        "pytest",
        "Render",
        "Neon Postgres",
      ],
      outcomes: [
        { value: "35+", label: "Ingested statute PDFs" },
        { value: "70+", label: "IPC-to-BNS sections mapped" },
        { value: "3-Stage", label: "BM25 · Vector · Rerank" },
      ],
      highlights: [
        "Plain-language, auditable, citation-backed responses via streaming hybrid RAG pipeline.",
        "Modular 70+ section IPC-to-BNS mapping module backed by pytest unit tests.",
        "Full-stack Docker Compose containerization deployed on Render, Neon Postgres, and Qdrant Cloud.",
      ],
      links: {
        github: "https://github.com/RahullSainii/NyayaAI",
        liveDemo: "https://nyayaai-1-5x4g.onrender.com/",
      },
    },
    {
      id: "eventra",
      index: "02",
      title: "Eventra",
      subtitle: "Concurrency-Safe Event Ticket Booking Platform",
      category: "Full-Stack · TDD · Systems",
      badgeNote: "Incubyte TDD Kata",
      image: "/images/eventra-ui.svg",
      imageAlt: "Eventra editorial plate featuring perforated ticket and booking grid",
      summary:
        "A full-stack event ticket booking SPA built with React, TypeScript, FastAPI, and PostgreSQL 17—featuring event-first row locking, role-based access control, historical price preservation, and 154 automated tests.",
      problem:
        "Event ticketing breaks silently under concurrent requests: two customers racing for the last seat, repeated cancellations restoring inventory twice, or floating-point rounding drift corrupting totals and historical bookings.",
      engineeringDecisions: [
        "Serialized inventory mutations with PostgreSQL SELECT FOR UPDATE event-first row locking inside SQLAlchemy Core transactions—checking the database clock after lock acquisition before debiting seats and inserting bookings atomically.",
        "Preserved booking integrity with foreign keys restricting deletion of events with booking history, plus database checks protecting roles, seats, quantities, statuses, and total capacity overflow limits.",
        "Secured sessions with Argon2id password hashing and signed 15-minute JWTs; isolated each user's TanStack Query cache and abort signal on sign-out, keeping role promotion strictly server-side.",
        "Calculated purchase totals using Python Decimal and PostgreSQL numeric (INR), displaying integer paise estimates on the React client while always rendering authoritative server-stored totals post-confirmation.",
        "Practiced incremental Red-Green-Refactor TDD backed by 107 backend tests (including multi-connection PostgreSQL contention checks), 42 frontend tests, and 5 Playwright Chrome end-to-end workflows.",
      ],
      architectureSummary:
        "Vite + React/TypeScript SPA (React Router, TanStack Query) communicates with FastAPI + Pydantic routes secured by Argon2id/JWT auth, executing SQLAlchemy Core transactions over psycopg into PostgreSQL 17 managed by Alembic migrations.",
      architectureStages: [
        {
          step: "01",
          title: "React + TS SPA",
          detail: "Router, TanStack Query, isolated session cache",
        },
        {
          step: "02",
          title: "FastAPI + Auth",
          detail: "Pydantic validation, Argon2id, 15-min JWTs",
        },
        {
          step: "03",
          title: "Atomic Locking",
          detail: "SQLAlchemy Core & SELECT FOR UPDATE",
        },
        {
          step: "04",
          title: "PostgreSQL 17",
          detail: "Alembic migrations, Decimal totals, constraints",
        },
      ],
      stack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Query",
        "FastAPI",
        "Pydantic",
        "SQLAlchemy Core",
        "psycopg",
        "PostgreSQL 17",
        "Alembic",
        "Argon2id",
        "JWT",
        "pytest",
        "Playwright",
        "Docker Compose",
      ],
      outcomes: [
        { value: "154", label: "Automated tests passing" },
        { value: "96.79%", label: "Backend statement coverage" },
        { value: "88.24%", label: "Backend branch coverage" },
      ],
      highlights: [
        "Event-first PostgreSQL SELECT FOR UPDATE locking verified with independent multi-connection contention tests.",
        "154 automated tests passing across pytest (107), frontend (42), and Playwright Chrome E2E (5) workflows.",
        "96.79% backend statement coverage and 88.24% branch coverage with green GitHub Actions CI.",
      ],
      links: {
        github: "https://github.com/RahullSainii/Eventra",
        ci: "https://github.com/RahullSainii/Eventra/actions/runs/49071467102",
      },
    },
    {
      id: "amazon-recommendation-system",
      index: "03",
      title: "Amazon Recommendation System",
      subtitle: "Full-Stack ML Search & Ranking Platform",
      period: "Oct 2025 – Dec 2025",
      category: "Machine Learning · Full-Stack",
      image: "/images/amazon-recsys.svg",
      imageAlt: "Minimalist ranking interface plate for the Amazon Recommendation System",
      summary:
        "A deployed recommendation platform trained on 95K real Amazon users and 815K interactions, combining collaborative and content-based filtering behind Flask APIs, PostgreSQL, and Redis caching.",
      problem:
        "Standard popularity baselines ignore individual buyer affinity across large catalogs, while repeatedly scoring collaborative and content-based recommendations directly from raw tables introduces retrieval latency.",
      engineeringDecisions: [
        "Paired collaborative filtering with content-based filtering in Python (Pandas, NumPy) and SQL across 95K users and 815K real Amazon interaction records.",
        "Measured ranking quality rigorously against a popularity baseline using NDCG@10, Precision@K, and Recall@K validated with non-overlapping 95% bootstrap confidence intervals.",
        "Added Redis caching alongside PostgreSQL behind Flask REST APIs to serve personalized recommendations with lower retrieval latency.",
        "Shipped a responsive React.js web interface on Vercel with reusable product UI components, interactive filtering, and client-side state management.",
      ],
      architectureSummary:
        "Offline Python/SQL ranking pipeline models 815K interactions into hybrid recommendations persisted in PostgreSQL, cached in Redis, served via Flask REST APIs, and rendered by a React.js frontend on Vercel.",
      architectureStages: [
        {
          step: "01",
          title: "React.js on Vercel",
          detail: "Reusable cards, filtering, client state",
        },
        {
          step: "02",
          title: "Flask REST APIs",
          detail: "Recommendation retrieval & ranking routes",
        },
        {
          step: "03",
          title: "PostgreSQL + Redis",
          detail: "Relational storage with low-latency caching",
        },
        {
          step: "04",
          title: "Hybrid ML Pipeline",
          detail: "Collaborative + content-based filtering",
        },
      ],
      stack: [
        "React.js",
        "JavaScript (ES6+)",
        "Python",
        "Pandas",
        "NumPy",
        "Flask",
        "PostgreSQL",
        "Redis",
        "SQL",
        "Vercel",
      ],
      outcomes: [
        { value: "3.5×", label: "NDCG@10 vs popularity baseline" },
        { value: "95K", label: "Real Amazon users" },
        { value: "815K", label: "Interaction records" },
      ],
      highlights: [
        "3.5× NDCG@10 lift over popularity baseline validated via non-overlapping 95% bootstrap confidence intervals.",
        "Evaluated across NDCG@10, Precision@K, and Recall@K metrics.",
        "Served through Flask REST APIs with PostgreSQL persistence and Redis caching.",
      ],
      links: {
        github: "https://github.com/RahullSainii/Amazon-Recommendation-system",
        liveDemo: "https://amazon-recommendation-system-j3tl.vercel.app",
      },
    },
    {
      id: "privacy-ops-openenv",
      index: "04",
      title: "Privacy-Ops-OpenEnv",
      subtitle: "AI Agent Benchmark for Privacy & Compliance Operations",
      category: "AI Agents · OpenEnv Benchmark",
      badgeNote: "Meta PyTorch OpenEnv Finalist",
      image: "/images/privacy-ops.svg",
      imageAlt: "Monochrome geometric plate representing Privacy-Ops-OpenEnv",
      summary:
        "A Meta PyTorch OpenEnv Hackathon finalist benchmark evaluating LLM agents on real-world data-subject requests—covering identity verification, policy compliance, sensitive field redaction, and selective deletion.",
      problem:
        "Most agent benchmarks test low-risk convenience tasks. Real privacy operations require balancing user requests against strict policy constraints, billing holds, and exempt third-party processor logs where destructive mistakes carry compliance risk.",
      engineeringDecisions: [
        "Implemented full OpenEnv compliance with typed Pydantic PrivacyAction, PrivacyObservation, and PrivacyState models, reset()/step(action)/state lifecycle, openenv.yaml, root server/app.py, and inference.py.",
        "Designed a deterministic trajectory grader (0.0–1.0) emitting delta-reward progress signals after every step—crediting classification, verification, retrieval, redaction, correction, and deletion while penalizing forbidden actions and policy violations.",
        "Authored three difficulty-tiered scenarios in task_bank.py: access_export_easy, deletion_hold_medium (refusing deletion under active billing dispute), and correction_deletion_hard (multi-intent update preserving exempt processor logs).",
        "Built deterministic temperature=0 model-backed inference via the OpenAI client with structured [START]/[STEP]/[END] logging, heuristic fallback, Docker packaging for Hugging Face Spaces, and passing openenv validate.",
      ],
      architectureSummary:
        "Agent interacts through OpenEnv reset() and step(action) endpoints served by FastAPI/Uvicorn in Docker, receiving typed PrivacyObservation updates and step-delta rewards computed by the deterministic compliance grader.",
      architectureStages: [
        {
          step: "01",
          title: "Ticket & Policy",
          detail: "Incoming DSR, records & policy snippets",
        },
        {
          step: "02",
          title: "Agent Actions",
          detail: "Verify, inspect, redact, hold, correct, delete",
        },
        {
          step: "03",
          title: "Delta Grader",
          detail: "Weighted 0.0–1.0 score & violation penalties",
        },
        {
          step: "04",
          title: "OpenEnv Server",
          detail: "Dockerized API, HF Spaces ready, validated",
        },
      ],
      stack: [
        "Python",
        "OpenEnv",
        "Pydantic",
        "FastAPI",
        "Uvicorn",
        "OpenAI Client",
        "Docker",
        "uv",
        "pytest",
        "Hugging Face Spaces",
      ],
      outcomes: [
        { value: "0.9597", label: "Avg deterministic baseline" },
        { value: "Top 800", label: "Among 31,000+ registrations" },
        { value: "3 Tiers", label: "Easy · Medium · Hard DSRs" },
      ],
      highlights: [
        "Local deterministic baseline scores: 0.98 (easy), 0.999 (medium), and 0.92 (hard).",
        "Validated via openenv validate for Meta PyTorch OpenEnv multi-mode deployment.",
        "Meta PyTorch OpenEnv Hackathon Finalist — Top 800 among 31,000+ registrations.",
      ],
      links: {
        github: "https://github.com/RahullSainii/Privacy-Ops-OpenEnv",
      },
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "bold-analytics",
      index: "01",
      role: "Data Analyst Intern",
      organization: "Bold Analytics",
      type: "Internship",
      period: "Apr 2026 – May 2026",
      summary:
        "Transformed structured datasets with Python and SQL to enforce data quality, benchmark performance metrics, and deliver stakeholder-ready visual reports.",
      highlights: [
        "Extracted, cleaned, and transformed structured datasets using Python and SQL to resolve inconsistencies, enforce data quality, and uncover analytical patterns supporting business planning.",
        "Built standardized documentation, summary reports, and data visualizations, presenting key trends and actionable recommendations to stakeholders during project reviews.",
        "Assisted in benchmarking performance metrics across segments, contributing to data-backed operational insights.",
      ],
      stack: ["Python", "SQL", "Data Cleaning", "Benchmarking", "Visualization", "Documentation"],
      certificateUrl:
        "https://drive.google.com/file/d/1ziwRuYt46V1C7JJX6zisPRYqXvi4pahL/view?usp=sharing",
    },
    {
      id: "bluestock-fintech",
      index: "02",
      role: "Software Development Engineer Intern",
      organization: "Bluestock Fintech",
      type: "Internship",
      period: "Jan 2026 – Feb 2026",
      summary:
        "Built and optimized fintech web features and REST APIs—cutting backend API latency by approximately 25% through SQL query optimization and Redis caching.",
      highlights: [
        "Developed and optimized responsive fintech web features and reusable UI components using React.js, JavaScript (ES6+), REST APIs, and relational databases in a cross-functional team.",
        "Performed root cause analysis on API logs and response times, implementing SQL query optimization and Redis caching strategies to reduce backend REST API latency by approximately 25%.",
        "Debugged client-server bottlenecks and validated API payloads, error handling, edge cases, and database integrations using Postman and Chrome DevTools.",
        "Collaborated across engineering and product teams via Git/GitHub code reviews, modular component design, API integration testing, and technical documentation.",
      ],
      stack: [
        "React.js",
        "JavaScript (ES6+)",
        "REST APIs",
        "SQL",
        "Redis",
        "Postman",
        "Chrome DevTools",
        "Git/GitHub",
      ],
    },
    {
      id: "urja-society",
      index: "03",
      role: "Executive Member",
      organization: "URJA Society",
      type: "Leadership",
      period: "2024 – Present",
      location: "TIET, Patiala",
      summary:
        "Coordinated university-scale events involving 2,200+ participants across cross-functional student teams.",
      highlights: [
        "Coordinated university-scale events with 2,200+ participants across cross-functional student teams.",
        "Handled budgeting, scheduling, logistics, and stakeholder communication.",
      ],
      stack: ["Event Operations", "Budgeting", "Scheduling", "Cross-Functional Coordination"],
    },
  ] satisfies ExperienceItem[],

  skills: [
    // AI & Search
    { name: "Hybrid RAG", category: "AI & Search", context: "NyayaAI" },
    { name: "Qdrant (Vector DB)", category: "AI & Search", context: "NyayaAI" },
    { name: "BM25 Retrieval", category: "AI & Search", context: "NyayaAI" },
    { name: "Cross-Encoder Reranking", category: "AI & Search", context: "NyayaAI" },
    { name: "Groq LLM & Generative AI", category: "AI & Search", context: "NyayaAI" },
    { name: "OpenEnv & Agent Benchmarks", category: "AI & Search", context: "Privacy-Ops-OpenEnv" },
    { name: "Semantic Embeddings", category: "AI & Search", context: "NyayaAI" },
    { name: "Prompt Engineering & Agentic Workflows", category: "AI & Search", context: "OpenAI Academy" },
    { name: "Collaborative & Content-Based Filtering", category: "AI & Search", context: "Amazon RecSys" },
    { name: "Scikit-learn", category: "AI & Search", context: "ML Coursework & Projects" },

    // Full-Stack
    { name: "TypeScript", category: "Full-Stack", context: "NyayaAI · Eventra · Portfolio" },
    { name: "JavaScript (ES6+)", category: "Full-Stack", context: "Bluestock · RecSys" },
    { name: "React.js & Hooks", category: "Full-Stack", context: "NyayaAI · Eventra · RecSys" },
    { name: "TanStack Query & Context API", category: "Full-Stack", context: "Eventra · NyayaAI" },
    { name: "Redux", category: "Full-Stack", context: "Frontend State Management" },
    { name: "Tailwind CSS & Bootstrap", category: "Full-Stack", context: "Responsive UI" },
    { name: "HTML5 / CSS3", category: "Full-Stack", context: "Web Foundations" },
    { name: "FastAPI & Pydantic", category: "Full-Stack", context: "NyayaAI · Eventra · OpenEnv" },
    { name: "Flask", category: "Full-Stack", context: "Amazon RecSys" },
    { name: "Node.js", category: "Full-Stack", context: "Backend Runtime" },
    { name: "RESTful APIs, Argon2id & JWT", category: "Full-Stack", context: "Bluestock · NyayaAI · Eventra" },

    // Data & Storage
    { name: "Python (Pandas, NumPy)", category: "Data & Storage", context: "Bold Analytics · RecSys" },
    { name: "SQL & Row-Level Locking", category: "Data & Storage", context: "Bold · Bluestock · Eventra" },
    { name: "PostgreSQL & SQLAlchemy", category: "Data & Storage", context: "NyayaAI · Eventra · RecSys" },
    { name: "Alembic Migrations", category: "Data & Storage", context: "Eventra" },
    { name: "Redis", category: "Data & Storage", context: "Bluestock · RecSys" },
    { name: "MySQL & MongoDB", category: "Data & Storage", context: "Relational & Document DBs" },
    { name: "Document Ingestion & ETL", category: "Data & Storage", context: "NyayaAI (35+ PDFs)" },
    { name: "Excel, Sheets & Visualization", category: "Data & Storage", context: "Bold Analytics" },

    // Tooling & DevOps
    { name: "Docker & Docker Compose", category: "Tooling & DevOps", context: "NyayaAI · Eventra · OpenEnv" },
    { name: "Git, GitHub & Actions CI", category: "Tooling & DevOps", context: "Code Reviews · Eventra CI" },
    { name: "pytest & Playwright", category: "Tooling & DevOps", context: "NyayaAI · Eventra (154 tests)" },
    { name: "Postman & Chrome DevTools", category: "Tooling & DevOps", context: "Bluestock API Validation" },
    { name: "Render, Vercel & Neon", category: "Tooling & DevOps", context: "Production Deployment" },
    { name: "uv, Figma & VS Code", category: "Tooling & DevOps", context: "OpenEnv & UI Tooling" },

    // Core CS
    { name: "C++ & C", category: "Core CS", context: "DSA & Systems" },
    { name: "Data Structures & Algorithms", category: "Core CS", context: "300+ LeetCode Problems" },
    { name: "Object-Oriented Programming", category: "Core CS", context: "Core CS" },
    { name: "DBMS", category: "Core CS", context: "Transactions & Optimization" },
    { name: "Operating Systems", category: "Core CS", context: "Concurrency & Core CS" },
    { name: "Computer Networks", category: "Core CS", context: "Core CS" },
  ] satisfies SkillItem[],

  skillCategories: [
    "All",
    "AI & Search",
    "Full-Stack",
    "Data & Storage",
    "Tooling & DevOps",
    "Core CS",
  ] satisfies SkillCategory[],

  achievements: [
    {
      index: "01",
      title: "Meta PyTorch OpenEnv Hackathon Finalist",
      subtitle: "Top 800 among 31,000+ registrations",
      detail:
        "Selected as a finalist in the Meta PyTorch OpenEnv Hackathon out of more than 31,000 registrations with Privacy-Ops-OpenEnv.",
      metric: "Top 800",
      featured: true,
      certificateUrl:
        "https://drive.google.com/file/d/1uUuGfNRfaY-IcCNXIrqDvMwUHkjUP2J-/view",
      certificateLabel: "View Certificate",
    },
    {
      index: "02",
      title: "OpenAI Academy: Agents and Workflows",
      subtitle: "Apply AI at Work Pathway · 80%+ assessment score",
      detail:
        "Completed training focused on agent task scoping, structured context gathering, and systematic output verification.",
      metric: "80%+",
      certificateUrl:
        "https://oaiacademy.credential.net/7d29e563-7777-47e0-a7db-1115b761ff94#acc.2rZPxJR7",
      certificateLabel: "View Certificate",
    },
    {
      index: "03",
      title: "Competitive Problem Solving",
      subtitle: "300+ DSA problems solved on LeetCode",
      detail:
        "Consistent practice across data structures, algorithms, complexity analysis, and problem solving.",
      metric: "300+",
      certificateUrl: "https://leetcode.com/u/Rahullsainii/",
      certificateLabel: "LeetCode Profile",
    },
    {
      index: "04",
      title: "District Chess Gold Medalist & Team Captain",
      subtitle: "Strategic leadership under pressure",
      detail:
        "Led the district team as captain and earned a gold medal in competitive chess.",
      metric: "Gold",
    },
    {
      index: "05",
      title: "Academic Excellence Award",
      subtitle: "5 Consecutive Years",
      detail:
        "Recognized for sustained academic performance across five consecutive years.",
      metric: "5×",
    },
  ] satisfies AchievementItem[],
};
