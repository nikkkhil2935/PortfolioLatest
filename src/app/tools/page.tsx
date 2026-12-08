import type { Metadata } from "next";
import PortfolioFooter from "@/components/portfolio-footer";
import { DATA } from "@/data/resume";
import { skillGroups } from "@/data/profile-details";
export const metadata: Metadata={title:"Tools I Use",alternates:{canonical:"/tools"}};
export default function Tools(){
 return <main id="main-content" className="project-archive portfolio-section-page tools-page">
  <section className="archive-hero-grid" aria-label="Tools index">
   <header className="archive-card archive-hero section-hero"><p className="archive-eyebrow">Tools I Use · {DATA.name}</p><div className="archive-hero-copy"><h1 className="bento-dot-font">MY DAILY<br/>STACK.</h1><p>Languages, frameworks, cloud platforms and developer tools I use to build software.</p></div></header>
   <aside className="archive-card archive-count"><p className="archive-eyebrow">Stack</p><div><strong className="bento-dot-font">{String(skillGroups.length).padStart(2,"0")}</strong><p>TECHNOLOGY GROUPS</p></div><p className="archive-eyebrow">FRONTEND · BACKEND · CLOUD · AI</p></aside>
  </section>
  <section id="stack" className="resource-skill-grid" aria-label="My daily stack">
   <div className="archive-card resource-section-title"><h2>My daily stack</h2><span className="archive-eyebrow">01</span></div>
   {skillGroups.map(group=><article key={group.name} className="archive-card"><h3>{group.name}</h3><p className="archive-description">{group.skills.join(" · ")}</p></article>)}
  </section>
  <div className="archive-card resource-icons">{DATA.skills.map(({name,icon:Icon})=><div key={name}><Icon className="size-6"/>{name}</div>)}</div>
  <PortfolioFooter/>
 </main>;
}
