import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Nikhil Patil",
  initials: "NP",
  url: "https://nikhilpatil.vercel.app",
  location: "Vasai-Virar, Maharashtra",
  locationLink: "https://www.google.com/maps/place/Vasai-Virar,+Maharashtra",
  description:
    "Software developer building full-stack products, cloud applications and AI-powered tools.",
  summary:
    "B.E. Information Technology graduate from VCET (2026). I build and deploy web applications, workflow automation tools and practical cloud projects. I am interested in full-stack software engineering and DevOps, and enjoy turning ideas into working products.",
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
        url: "https://linkedin.com/in/nikhilpatil",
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
        "Designed and deployed 3 responsive web applications using React.js and Tailwind CSS, using optimized component structure and lazy loading. Worked with Git and Vercel deployment workflows.",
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
    { title: "Text to Handwriting", href: "https://texttohandwriting.me", dates: "2026", active: true, description: "Browser-based handwriting converter with customizable paper, fonts, ink and PDF export. Built and deployed as an independent web product.", technologies: ["Astro","TypeScript","Cloudflare"], links: [{ type: "Website", href: "https://texttohandwriting.me", icon: <Icons.globe className="size-3" /> }, { type: "Source", href: "https://github.com/nikkkhil2935/Text2handwriting", icon: <Icons.github className="size-3" /> }], image: "", video: "" },
    { title: "KubeGuard", href: "https://github.com/nikkkhil2935/KubeGuard", dates: "2026", active: true, description: "Hackathon project exploring Kubernetes workload recovery, Prometheus monitoring, alerting and chaos testing.", technologies: ["Kubernetes","Docker","Prometheus","Grafana"], links: [{ type: "Source", href: "https://github.com/nikkkhil2935/KubeGuard", icon: <Icons.globe className="size-3" /> }], image: "", video: "" },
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
      href: "https://github.com/nikkkhil2935/MEGAHACK-2026_TEAM_S8UL",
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
          href: "https://github.com/nikkkhil2935/MEGAHACK-2026_TEAM_S8UL",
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
          href: "https://github.com/nikkkhil2935/MEGAHACK-2026_TEAM_S8UL",
        },
      ],
    },
  ],
} as const;