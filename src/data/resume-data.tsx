import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Anurag Bhardwaj",
  initials: "AB",
  location: "Gurugram, India",
  locationLink: "https://www.google.com/maps/place/Gurugram",
  role: "Software Engineer",
  about:
    "Backend engineer on business lending at Freecharge by day. I also build and ship small products for clients and friends.",
  summary:
    "I work on the business-loan origination platform at FreechargeBiz: event-driven Java and Spring services where a faster workflow means a small business gets its money days sooner. Before that I spent two years at Smiota shipping across Spring Boot, Next.js and MongoDB, including an internal RAG chatbot. Outside work I take on freelance builds end to end: design, code, deploy and hand-off. Most of them are still live and still used by the people I built them for.",
  avatarUrl: "https://avatars.githubusercontent.com/u/65033601?v=4",
  contact: {
    email: "a4anurag13@gmail.com",
    tel: "+917494870643",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/anuragbhardwaj13",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anuragbhardwaj13/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/anuragbh13",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "Chandigarh Group of Colleges, Landran",
      degree: "B.Tech, Computer Science and Engineering",
      start: "2019",
      end: "2023",
    },
  ],
  work: [
    {
      company: "FreechargeBiz",
      link: "https://www.freecharge.in/",
      badges: ["Gurugram"],
      title: "Software Development Engineer 1",
      start: "Jun 2025",
      end: null,
      description:
        "Backend engineer on the business-loan origination platform (Java, Spring Boot, Spring WebFlux, Kafka, Redis). Parallelised back-office workflows to cut disbursement time from 5 to 3 days, built Invalid PAN recovery that saves ~150 applications (~INR 7.5 Cr) a month, cut orchestration startup from 320s to 30s, and built a two-layer Redis cache and an internal MCP tool for AI-assisted test case generation.",
      highlights: [
        "Parallelised Field Investigation and Underwriting in the loan origination workflow, cutting loan disbursement time from 5 days to 3 days.",
        "Built Invalid PAN recovery: applicants fix their details in Finacle via a self-service portal and return to the same step with their session intact, saving ~150 applications (≈ INR 7.5 Cr in loans) a month that used to drop off.",
        "Cut orchestration service startup from 320s to 30s by memoising a recursive config-tree walk in workflow branching, speeding up deploys and rollbacks.",
        "Event-driven microservices in Java, Spring Boot, WebFlux and Kafka for onboarding and collateral-free loan eligibility.",
        "Two-layer cache (in-memory + Redis) behind a shared Spring cache starter, taking repeat DB lookups off the read path.",
        "Built an internal MCP tool that generates test cases from business requirement documents.",
        "Own production issues on live lending flows from triage to hotfix, within regulatory constraints.",
      ],
    },
    {
      company: "Smiota Labs",
      link: "https://smiota.com/",
      badges: ["Remote"],
      title: "Software Engineer 1",
      start: "Jul 2023",
      end: "Jun 2025",
      description:
        "Full-stack engineer across Spring Boot, Next.js and MongoDB. Built the DayUse Service APIs and an Asset Management microservice on Snipe-IT, a Customer Success dashboard for locker faults, and a RAG chatbot over the internal knowledge base. Reviewed code and mentored junior developers.",
      highlights: [
        "Built Spring Boot REST APIs for the DayUse Service and shipped an Asset Management microservice on Snipe-IT.",
        "Built a Next.js Customer Success dashboard that shows locker faults in one view, replacing manual log digging by support.",
        "Built a RAG chatbot over the internal knowledge base so support and engineering could ask the docs questions instead of searching them.",
        "Owned features end to end across Spring Boot, Next.js and MongoDB, from API design to UI.",
        "Reviewed code, mentored junior developers and kept API docs current; set the team's review standards.",
      ],
    },
    {
      company: "Nokia Networks",
      link: "https://www.nokia.com/",
      badges: ["Bengaluru", "Internship"],
      title: "Student Intern",
      start: "Sep 2022",
      end: "Jun 2023",
      description:
        "Automated Kubernetes cluster installation and environment setup with Jenkins CI/CD pipelines and Bash, replacing manual provisioning.",
      highlights: [
        "Automated Kubernetes cluster installation and environment setup with Jenkins pipelines and Bash, replacing manual provisioning.",
      ],
    },
  ],
  skills: [
    "Java",
    "Kotlin",
    "JavaScript",
    "TypeScript",
    "Python",
    "Dart",
    "Spring Boot",
    "Spring WebFlux",
    "Kafka",
    "Redis",
    "Node.js",
    "Express",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "React",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Flutter",
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure",
    "Cloudflare",
    "Jenkins",
    "Linux",
    "Git",
    "Maven",
    "Selenium",
  ],
  skillGroups: [
    {
      label: "Languages",
      items: ["Java", "Kotlin", "TypeScript", "JavaScript", "Python", "Dart"],
    },
    {
      label: "Backend",
      items: [
        "Spring Boot",
        "Spring WebFlux",
        "Kafka",
        "Redis",
        "Node.js",
        "Express",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      label: "Frontend & mobile",
      items: ["React", "Next.js", "Redux", "Tailwind CSS", "Flutter"],
    },
    {
      label: "Infra",
      items: [
        "Docker",
        "Kubernetes",
        "AWS",
        "GCP",
        "Azure",
        "Cloudflare",
        "Jenkins",
        "Linux",
        "Git",
        "Maven",
        "Selenium",
      ],
    },
  ],
  projects: [
    {
      title: "Teesri Aankh",
      image: "/work/teesri-aankh.jpg",
      kind: "Product",
      year: "2026",
      featured: true,
      tagline: "An old phone that keeps watch for you",
      techStack: [
        "JavaScript",
        "Workers AI",
        "Durable Objects",
        "WebSockets",
        "Telegram Bot API",
      ],
      description:
        "Prop up an old phone and tell it in Hinglish what to look for: “tell me when the milk boils over”, “the courier, not the milkman”. A vision model watches the camera, and when it happens you get a photo on Telegram. Reply to a false alarm and it learns.",
      link: {
        label: "Try Teesri Aankh",
        href: "https://teesri-aankh.a4anurag13.workers.dev/",
      },
      architecture: {
        label: "Architecture (PDF)",
        href: "https://teesri-aankh.a4anurag13.workers.dev/architecture.pdf",
      },
    },
    {
      title: "doc",
      image: "/work/doc.jpg",
      kind: "Product",
      year: "2026",
      featured: true,
      tagline: "A shared text editor where the link is the document",
      techStack: [
        "TypeScript",
        "CodeMirror 6",
        "Yjs",
        "Durable Objects",
        "Cloudflare Pages",
      ],
      description:
        "Real-time collaborative editor with no sign-up: open any address, start typing, and everyone on that link types with you. Edits merge through CRDTs and keep working offline, with live cursors, syntax highlighting and vim mode. Each document is its own Cloudflare Durable Object backed by SQLite.",
      link: {
        label: "doc.anuragb.dev",
        href: "https://doc.anuragb.dev/",
      },
      architecture: {
        label: "Architecture (PDF)",
        href: "https://drive.google.com/file/d/1t0UjBVTIUF-jnUOT8sJW2qeVSg2ec1MF/view?usp=sharing",
      },
    },
    {
      title: "DevTools",
      image: "/work/tools.jpg",
      kind: "Product",
      featured: true,
      tagline: "52 dev & QA tools that run in the browser",
      techStack: ["JavaScript", "ES Modules", "Service Worker", "HTML", "CSS"],
      description:
        "Log viewer, JSON diff and type generation, JWT, regex, cURL converter, test data and more, all client-side and offline-capable, with no build step.",
      link: {
        label: "tools.anuragb.dev",
        href: "https://tools.anuragb.dev/",
      },
    },
    {
      title: "The Mango Travel",
      image: "/work/mango.jpg",
      kind: "Client",
      year: "2026",
      featured: true,
      tagline: "Website for a boutique tour company in Varanasi",
      techStack: [
        "Next.js 16",
        "TypeScript",
        "Sanity CMS",
        "next-intl",
        "Cloudflare Workers",
      ],
      description:
        "Multilingual (EN/ES/FR) website for a boutique travel company in Varanasi, with a headless Sanity CMS the owner uses to edit tours, prices and reviews, an enquiry flow with spam protection, and a fully prerendered site that redeploys on every CMS publish.",
      link: {
        label: "mango-travel.a4anurag13.workers.dev",
        href: "https://mango-travel.a4anurag13.workers.dev/",
      },
    },
    {
      title: "BarberBook",
      image: "/work/barberbook.jpg",
      kind: "Product",
      year: "2026",
      featured: true,
      tagline: "A client book that remembers every haircut",
      techStack: ["React", "TypeScript", "Vite", "PWA", "Supabase"],
      description:
        "Installable PWA that remembers every client's haircut, with notes and photos, running on iPhone, Android and desktop from one codebase. Supabase backend with row-level security, Google sign-in, and an offline demo mode backed by IndexedDB.",
      link: {
        label: "barberbook-ai9.pages.dev",
        href: "https://barberbook-ai9.pages.dev/",
      },
    },
    {
      title: "Master Miller",
      image: "/work/mastermiller.jpg",
      kind: "Client",
      featured: true,
      tagline: "Online store for an organic fresh-milling shop",
      techStack: ["Next.js 15", "TypeScript", "Firebase", "Cloudinary"],
      description:
        "Bilingual (English & Hindi) e-commerce store for an organic fresh-milling shop in Gurugram, with cart, WhatsApp checkout, and a Firebase-authenticated admin panel to manage the product catalog and images.",
      link: {
        label: "mastermillerstore.com",
        href: "https://www.mastermillerstore.com/",
      },
    },
    {
      title: "QuizMaster AI",
      image: "/work/quiz.jpg",
      kind: "Product",
      year: "2025",
      featured: true,
      tagline: "Exam-pattern MCQs from a topic or a PDF",
      techStack: ["Next.js 14", "PostgreSQL", "Prisma", "Groq LLM"],
      description:
        "AI quiz platform for Indian school and competitive exams (JEE, NEET, UPSC, SSC) that generates exam-pattern MCQs from a topic or uploaded PDF, with curriculum-aligned questions, robust LLM output parsing with retries, and scheduled email jobs via Resend.",
      link: {
        label: "quiz.anuragb.dev",
        href: "https://quiz.anuragb.dev/",
      },
    },
    {
      title: "Yathartha Khabar",
      kind: "Client",
      featured: false,
      tagline: "Short-video news app for independent journalists",
      techStack: ["Flutter", "Firebase", "Mux HLS"],
      description:
        "Short video app for independent journalists to share news videos, with HLS streaming through Mux.",
      link: {
        label: "App Store",
        href: "https://apps.apple.com/us/app/yathartha-khabar/id6741046566",
      },
    },
    {
      title: "Saransa",
      kind: "Client",
      featured: false,
      tagline: "News app in English and Nepali",
      techStack: ["Flutter", "Firebase"],
      description:
        "News app with custom categories, social login, Firebase push notifications, Play Install Referrer and English & Nepali support.",
      link: {
        label: "App Store",
        href: "https://apps.apple.com/us/app/saransa/id6572288287",
      },
    },
    {
      title: "ZapVault",
      kind: "Personal",
      featured: false,
      tagline: "Wallet and payment gateway",
      techStack: ["Spring Boot", "Next.js", "PostgreSQL", "AWS"],
      description:
        "Full-stack wallet and payment gateway with auth, wallet balance and transaction history, deployed on AWS EC2 and RDS with Docker.",
      link: {
        label: "zapvault.in",
        href: "https://www.zapvault.in/",
      },
    },
    {
      title: "Spring Boot CMS",
      kind: "Personal",
      featured: false,
      tagline: "Content backend with roles and approvals",
      techStack: ["Spring Boot", "MongoDB", "Kubernetes", "GCP"],
      description:
        "CMS backend with JWT auth, role-based access and a content approval flow, deployed on GCP with Kubernetes.",
      link: {
        label: "GitHub",
        href: "https://github.com/anuragbhardwaj13/springboot-cms",
      },
    },
    {
      title: "Crypx",
      kind: "Personal",
      featured: false,
      tagline: "Live crypto prices and charts",
      techStack: ["React", "Chakra UI", "Chart.js"],
      description:
        "Real-time cryptocurrency tracker on the CoinGecko API with interactive charts.",
      link: {
        label: "crypx-five.vercel.app",
        href: "https://crypx-five.vercel.app/",
      },
    },
    {
      title: "wc-js",
      kind: "Personal",
      featured: false,
      tagline: "The Unix wc tool, rewritten in Node",
      techStack: ["Node.js"],
      description:
        "CLI that reports line, word, character and byte counts for a file.",
      link: {
        label: "GitHub",
        href: "https://github.com/anuragbhardwaj13/wc-js",
      },
    },
    {
      title: "SRX Cleaning",
      kind: "Client",
      featured: false,
      tagline: "Landing page for a cleaning company",
      techStack: ["HTML", "CSS", "JavaScript"],
      description: "Responsive landing page for a cleaning services company.",
      link: {
        label: "GitHub",
        href: "https://github.com/anuragbhardwaj13/srx-cleaning",
      },
    },
  ],
} as const;
