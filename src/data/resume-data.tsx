import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Anurag Bhardwaj",
  initials: "AB",
  location: "Gurugram, India",
  locationLink: "https://www.google.com/maps/place/Gurugram",
  role: "Software Engineer",
  about:
    "Backend engineer at Freecharge by day. I also build and ship small products for clients and friends.",
  summary:
    "I work on Kotlin microservices for fintech onboarding at Freecharge. Before that I spent two years at Smiota building Spring Boot services on GCP and running DevOps through a company restructuring. Outside work I take on freelance builds end to end: design, code, deploy and hand-off. Most of them are still live and still used by the people I built them for.",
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
      company: "Freecharge",
      link: "https://www.freecharge.in/",
      badges: ["Gurugram"],
      title: "Software Development Engineer 1",
      start: "Jun 2025",
      end: null,
      description:
        "Implemented Kotlin-based microservices leveraging reactive programming (Project Reactor), increasing request throughput and reducing API response latency by 15%. Refactored and optimized request/response schemas to align with evolving business rules, resolving 20+ production defects and meeting fintech regulatory standards. Utilized Kafka to process asynchronous steps, enabling smooth application and customer onboarding.",
      highlights: [
        "Kotlin microservices on Project Reactor; cut API response latency by 15% and raised throughput.",
        "Reworked request/response schemas for changing business rules, closing 20+ production defects and keeping onboarding within fintech regulation.",
        "Moved asynchronous onboarding steps onto Kafka.",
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
        "Developed RESTful APIs using Spring Boot for the DayUse Service, wrote comprehensive unit tests achieving 95% code coverage, fixed issues using SonarQube to enhance code quality, deployed services on Google Cloud Platform using Kubernetes for high availability and scalability, and optimized infrastructure costs by 20% through effective resource management. Led the DevOps team during a major company restructuring, overseeing CI/CD pipelines, improving deployment automation, and ensuring seamless service migration and uptime throughout the transition period.",
      highlights: [
        "Built the DayUse service REST APIs in Spring Boot, with 95% unit test coverage and SonarQube clean-up.",
        "Ran services on GKE and cut infrastructure cost by 20%.",
        "Led DevOps through a company restructuring: CI/CD, deploy automation, and service migration with no downtime.",
      ],
    },
    {
      company: "Nokia Networks",
      link: "https://www.nokia.com/",
      badges: ["Bengaluru"],
      title: "Student Intern",
      start: "Sep 2022",
      end: "Jun 2023",
      description:
        "Developed CI/CD pipelines and automated test cases for Kubernetes Cluster Installation at Nokia Networks, ensuring high-quality assurance and smooth production transition",
      highlights: [
        "CI/CD pipelines and automated tests for Kubernetes cluster installation.",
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
    "Project Reactor",
    "Kafka",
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
        "Project Reactor",
        "Kafka",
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
        "Linux",
        "Git",
        "Maven",
        "Selenium",
      ],
    },
  ],
  projects: [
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
      title: "DevTools",
      kind: "Personal",
      featured: false,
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
