import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";

export const DATA = {
  name: "Nikhil Patil",
  initials: "NP",
  url: "https://nikhilpatil.vercel.app",
  location: "Vasai-Virar, Maharashtra",
  locationLink: "https://www.google.com/maps/place/Vasai-Virar,+Maharashtra",
  description:
    "Software developer building full-stack products, cloud applications and AI-powered tools.",
  summary:
    "B.E. Information Technology graduate from VCET (June 2026, CGPA 7.67/10). I build full-stack applications, browser-based products, AI integrations and cloud reliability projects. My work spans independent product development, hackathon team projects, real-time systems and open-source contributions.",
  avatarUrl: "/pfp.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Python", icon: Python },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "nikhilpatil29032005@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/nikkkhil2935",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nikhilpatil2935",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com",
        icon: Icons.x,
        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "https://youtube.com",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:nikhilpatil29032005@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "CodSoft",
      href: "https://codsoft.in",
      badges: ["Internship"],
      location: "Remote — Maharashtra, India",
      title: "Frontend Developer Intern",
      logoUrl: "/codsoft.svg", // logo added
      start: "June 2024",
      end: "July 2024",
      description:
        "Built responsive web pages, worked on frontend layout and cross-browser debugging, and practiced Git-based development workflows.",
    },
  ],

  education: [
    {
      school: "Vidyavardhini College of Engineering & Technology (VCET)",
      href: "https://vcet.edu.in",
      degree: "Bachelor of Engineering in Information Technology (B.E. IT) — CGPA: 7.67/10",
      logoUrl: "/vcet.svg", // logo added
      start: "2022",
      end: "2026",
    },
  ],

  projects: [
    { title: "Text to Handwriting", href: "https://texttohandwriting.me", dates: "2026", active: true, description: "Independent browser-based document editor and handwriting rendering engine with customizable paper, ink, procedural handwriting effects, automatic pagination and PDF export. **411,000+ HTTP requests in a 30-day period**, reported from Cloudflare analytics in October 2026 (requests, not unique visitors).", technologies: ["Astro","React","TypeScript","Canvas","Cloudflare"], links: [{ type: "Website", href: "https://texttohandwriting.me", icon: <Icons.globe className="size-3" /> }, { type: "Source", href: "https://github.com/nikkkhil2935/Text2handwriting", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "KubeGuard", href: "https://github.com/nikkkhil2935/KubeGuard", dates: "2026", active: true, description: "Team S8UL Kubernetes reliability engineering lab. FastAPI microservices, health probes, horizontal scaling, Prometheus/Grafana dashboards, Discord alerting and simulated pod failures demonstrate observability and recovery.", technologies: ["Kubernetes","Docker","Python","FastAPI","Prometheus","Grafana"], links: [{ type: "Source", href: "https://github.com/nikkkhil2935/KubeGuard", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    { title: "CollabCode", href: "https://github.com/nikkkhil2935/collaborative_IDE", dates: "2026", active: true, description: "Real-time collaborative browser IDE using Monaco and Yjs CRDTs for conflict-free editing, shared cursors, presence and language selection. Node.js and Socket.IO synchronize rooms with LevelDB persistence; containerized with Docker and deployed to AWS EC2 during development.", technologies: ["React","Node.js","Socket.IO","Yjs","Monaco","LevelDB","Docker","AWS EC2"], links: [{ type: "Source", href: "https://github.com/nikkkhil2935/collaborative_IDE", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "Jackpot Foods", href: "https://fish-sandy-sigma.vercel.app/", dates: "2026", active: true, description: "Mobile-first seafood ordering website prototype with a product catalogue, checkout and administrative order management.", technologies: ["Next.js","TypeScript","PostgreSQL","Tailwind CSS"], links: [{ type: "Website", href: "https://fish-sandy-sigma.vercel.app/", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    { title: "ColdChain Pro", href: "https://github.com/nikkkhil2935/ColdChain-Pro", dates: "2025", active: true, description: "Machine learning project exploring cold-chain monitoring and predictive analytics.", technologies: ["Python","Machine Learning"], links: [{ type: "Source", href: "https://github.com/nikkkhil2935/ColdChain-Pro", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    {
      title: "FlowReach AI",
      href: "https://coherence-26-s8ul.onrender.com/dashboard",
      dates: "2026",
      active: true,
      description:
        "An n8n-inspired visual workflow builder with drag-and-drop canvas, 22 node types (Triggers, AI, Communication, Logic), and multi-channel outreach across Email, Discord, Telegram, Slack & SMS. Integrates Groq LLaMA 3.3 70B for personalized message generation with a real-time Socket.io execution engine, live log streaming, blacklist enforcement, and daily rate limiting. **Coherence 2026 — Top 5 Finalist.**",
      technologies: [
        "React.js",
        "Express.js",
        "Supabase",
        "Groq LLaMA 3.3 70B",
        "Socket.io",
        "Tailwind CSS",
        "n8n",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "https://coherence-26-s8ul.onrender.com/dashboard",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/nikkkhil2935/FlowReachAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/flowreach.png", // ← add a screenshot as /public/projects/flowreach.png
      video: "",
    },
    {
      title: "Precision AI Scout (VC Scout)",
      href: "https://project-liart-omega-12.vercel.app/companies",
      dates: "2025",
      active: true,
      description:
        "A live AI enrichment pipeline using Gemini 1.5 Flash — scrapes company pages in parallel (Cheerio) to auto-generate summaries, signal bullets, and tag suggestions. Features drag-and-drop Kanban pipeline, faceted filters, Cmd+K command palette, SVG analytics, and 52 automated UI tests via TestSprite.",
      technologies: [
        "Next.js 14",
        "TypeScript",
        "Tailwind CSS",
        "Gemini 1.5 Flash",
        "Supabase",
        "Zustand",
        "Cheerio",
        "TestSprite",
      ],
      links: [
        {
          type: "Website",
          href: "https://project-liart-omega-12.vercel.app/companies",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/nikkkhil2935/VC-Scout",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/vcscout.png", // ← add a screenshot as /public/projects/vcscout.png
      video: "",
    },
    { title: "Lumio Photos (TeleDrive)", href: "https://telegram-drive-three.vercel.app", dates: "2026", active: true, description: "Personal photo and video library using the user's Telegram account as storage. Features timeline navigation, original-quality media, resumable transfers, duplicate detection and optional local vault encryption.", technologies: ["TypeScript","Telegram MTProto","Web Crypto"], links: [{ type: "Website", href: "https://telegram-drive-three.vercel.app", icon: <Icons.globe className="size-3" /> },{ type: "Source", href: "https://github.com/nikkkhil2935/TeleDrive", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "ResumeForge AI", href: "https://github.com/nikkkhil2935/ResumeForge-AI", dates: "2026", active: true, description: "Chrome Manifest V3 extension for extracting job descriptions, parsing résumé PDFs, generating AI-assisted tailoring suggestions and exporting a printable résumé. Uses Groq and local PDF parsing.", technologies: ["JavaScript","Chrome MV3","Groq","PDF.js"], links: [{ type: "Source", href: "https://github.com/nikkkhil2935/ResumeForge-AI", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "AI-Assisted Job Application Tracker", href: "https://ai-assisted-job-application-tracker-phi.vercel.app", dates: "2026", active: true, description: "Full-stack application tracker with a drag-and-drop Kanban pipeline, AI job-description extraction, follow-up reminders, dashboard statistics, CSV export and authenticated per-user data.", technologies: ["React","TypeScript","Express","MongoDB","Groq","JWT"], links: [{ type: "Website", href: "https://ai-assisted-job-application-tracker-phi.vercel.app", icon: <Icons.globe className="size-3" /> },{ type: "Source", href: "https://github.com/nikkkhil2935/AI-Assisted-Job-Application-Tracker", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "PhishGuard", href: "", dates: "2025–2026", active: true, description: "Final-year academic project exploring phishing-website detection using URL features, machine learning and browser integration. Developed as part of the engineering curriculum.", technologies: ["Python","Machine Learning","Browser Extension"], links: [], image: "", video: "" },
    { title: "AccuNode AI", href: "https://accunode.ai/", dates: "2026", active: true, description: "Independent AI web project. Visit the product website to explore the current experience.", technologies: [], links: [{ type: "Website", href: "https://accunode.ai/", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    { title: "Reeva Stays", href: "https://reevastays.vercel.app/", dates: "2026", active: true, description: "Hospitality website concept for a villa stay, showcasing the property and simplifying guest enquiries. Portfolio demo, not a claim of a commissioned or launched client engagement.", technologies: ["Web Development"], links: [{ type: "Website", href: "https://reevastays.vercel.app/", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    { title: "Swagat Villa", href: "https://swagatvilla.vercel.app/", dates: "2026", active: true, description: "Responsive villa hospitality website concept with property presentation and enquiry-focused navigation. Portfolio demo.", technologies: ["Web Development"], links: [{ type: "Website", href: "https://swagatvilla.vercel.app/", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    { title: "Studio La Vie", href: "https://studio-phi-pink-75.vercel.app/", dates: "2026", active: true, description: "Website concept for an art studio and candle-bar experience with responsive layouts and scroll-driven interactions. Portfolio demo.", technologies: ["Next.js","React","TypeScript","Tailwind CSS","GSAP"], links: [{ type: "Website", href: "https://studio-phi-pink-75.vercel.app/", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
    {
      title: "FitFusion — Fitness Tracker",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Full-stack fitness tracking web application with a React.js, Tailwind CSS, and Framer Motion frontend, backed by Node.js, Express.js, and MongoDB. Integrated third-party Nutrition API and Exercise Database API to deliver personalised fitness insights and recommendations. Frontend deployed on Vercel, backend on Render with continuous integration and deployment.",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Nutrition API",
        "Exercise API",
        "Vercel",
        "Render",
      ],
      links: [
        {
          type: "Website",
          href: "",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/fitfusion.png", // ← add screenshot as /public/projects/fitfusion.png
      video: "",
    },
    {
      title: "Bot Detection System",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Behaviour-based bot detection system using ML algorithms — Random Forest, XGBoost, SVM, KNN, and Logistic Regression. Built a real-time frontend interface to visualise detection results and enhance user interaction. Trained and evaluated models on a large dataset, improving detection accuracy and reducing false positives.",
      technologies: [
        "Python",
        "Random Forest",
        "XGBoost",
        "SVM",
        "KNN",
        "Logistic Regression",
        "scikit-learn",
        "React.js",
      ],
      links: [
        {
          type: "Source",
          href: "",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/botdetection.png", // ← add screenshot as /public/projects/botdetection.png
      video: "",
    },
    {
      title: "Smart AID — Smart Blind Stick",
      href: "",
      dates: "2024",
      active: true,
      description:
        "Multi-sensor smart blind stick built on a PIC16F877A microcontroller to assist visually impaired individuals in safe navigation. Integrated ultrasonic, moisture, fire, and LDR sensors to detect obstacles, water hazards, fire, and low-light conditions in real time. Implemented a voice alerts and buzzer feedback system for real-time hazard guidance.",
      technologies: [
        "PIC16F877A",
        "Embedded C",
        "Ultrasonic Sensor",
        "Moisture Sensor",
        "Fire Sensor",
        "LDR Sensor",
        "Voice Alert Module",
        "IoT",
      ],
      links: [
        {
          type: "Source",
          href: "",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/smartaid.png", // ← add a photo as /public/projects/smartaid.png
      video: "",
    },
    {
      title: "CareerBridge AI (MEGAHACK 2026)",
      href: "https://github.com/nikkkhil2935/CareerBridge-AI",
      dates: "2026",
      active: true,
      description:
        "Built for MEGAHACK 2026 by Team S8UL. An AI-Powered Career Command Center featuring Live AI Voice Interviews, Semantic Job Matching, Personalized Learning Roadmaps, and Gamification. Integrates ElevenLabs TTS and Groq Whisper.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "Groq LLaMA 3.3",
        "Supabase",
        "Tailwind CSS",
        "Socket.io",
        "Vite"
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/nikkkhil2935/CareerBridge-AI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/megahack.svg",
      video: "",
    },
  ],

  hackathons: [
    {
      title: "Coherence 2026",
      dates: "2026",
      location: "VCET, Vasai, Maharashtra",
      description:
        "Top 5 Finalist. Built FlowReach AI — a production-grade platform with a visual workflow builder, AI-powered message generation using Groq LLaMA 3.3 70B, and a real-time multi-channel execution engine (Email, Discord, Telegram, Slack, SMS).",
      image: "/coherence.svg",
      win: "Top 5 Finalist",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/atharva101010/COHERENCE-26_S8UL",
        },
      ],
    },
    {
      title: "VCET DevOps Hackathon 2026",
      dates: "2026",
      location: "VCET, Vasai, Maharashtra",
      description:
        "Track 3: DevOps & Observability. Engineered a full microservices observability stack: Kubernetes deployments with Horizontal Pod Autoscaler (HPA), Prometheus scraping and alerting rules, and AlertManager with Discord webhook integration for real-time incident notifications.",
      image: "/vcet.svg",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nikkkhil2935/KubeGuard",
        },
      ],
    },
    {
      title: "MEGAHACK 2026",
      dates: "2026",
      location: "Team S8UL",
      description:
        "Built CareerBridge AI — an AI-Powered Career Command Center featuring Live AI Voice Interviews, Semantic Job Matching, and Personalized Roadmaps. Integrated ElevenLabs TTS and Groq LLMs.",
      image: "/megahack.svg",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nikkkhil2935/CareerBridge-AI",
        },
      ],
    },
  ],
} as const;