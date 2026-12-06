// Public professional profile, based on the published project READMEs and latest résumé.
export const skillGroups = [
 {name:"Frontend",skills:["React","Next.js","Astro","JavaScript","TypeScript","HTML","CSS","Tailwind CSS"]},
 {name:"Backend & data",skills:["Node.js","Express","REST APIs","Socket.IO","PostgreSQL","MongoDB","Supabase","LevelDB"]},
 {name:"Cloud & DevOps",skills:["Linux","Git","GitHub Actions","Docker","Kubernetes","AWS EC2","Vercel","Cloudflare","Prometheus","Grafana"]},
 {name:"AI & ML",skills:["Python (foundations)","LLM integrations","Groq","Gemini","Machine learning projects","Browser extension development"]}
] as const;
export const milestones = [
 {value:"411K+",label:"HTTP requests in 30 days",detail:"Text to Handwriting, Cloudflare-reported October 2026 historical milestone; not unique users."},
 {value:"7.67/10",label:"Engineering CGPA",detail:"B.E. Information Technology, VCET; graduated June 2026."},
 {value:"Top 5",label:"Coherence 2026 finalist",detail:"FlowReach AI, team workflow automation project."}
] as const;
export const leadership = [
 {title:"PR Head & Coding Club leadership",description:"College club involvement and coordination, as listed in the latest professional résumé."},
 {title:"VCET DevOps Hackathon 2026",description:"Team Kubernetes reliability and observability lab with Prometheus alerting and Discord notifications."}
] as const;
export const contributionAreas = [
 {name:"Optics Framework",description:"Public issue and pull-request work covering test execution, reporting, validation and visual regression tooling. See GitHub for current review and merge status.",href:"https://github.com/mozarkai/optics-framework/pulls?q=is%3Apr+author%3Anikkkhil2935"},
 {name:"Public repositories",description:"Explore the source code and development activity for my independent projects.",href:"https://github.com/nikkkhil2935?tab=repositories"}
] as const;
export const projectGroups = [
 {name:"Featured engineering projects",titles:["Text to Handwriting","KubeGuard","CollabCode","FlowReach AI","ColdChain Pro"]},
 {name:"AI & developer tools",titles:["ResumeForge AI","AI-Assisted Job Application Tracker","Precision AI Scout (VC Scout)","CareerBridge AI (MEGAHACK 2026)","AccuNode AI"]},
 {name:"Independent products",titles:["Lumio Photos (TeleDrive)","FitFusion — Fitness Tracker"]},
 {name:"Business website concepts",titles:["Jackpot Foods","Reeva Stays","Swagat Villa","Studio La Vie"]},
 {name:"Academic & hardware",titles:["PhishGuard","Bot Detection System","Smart AID — Smart Blind Stick"]}
] as const;
