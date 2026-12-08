import PortfolioFooter from "@/components/portfolio-footer";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { contributionAreas } from "@/data/profile-details";
export const metadata: Metadata={title:"Resources",alternates:{canonical:"/resources"}};
const repositories=DATA.projects.flatMap(p=>p.links.filter(l=>l.type==="Source"&&l.href).map(l=>({title:p.title,href:l.href})));
export default function Resources(){
 return <main id="main-content" className="project-archive portfolio-section-page resources-page">
  <section className="archive-hero-grid" aria-label="Resources index">
   <header className="archive-card archive-hero section-hero">
    <p className="archive-eyebrow">Resources · {DATA.name}</p>
    <div className="archive-hero-copy"><h1 className="bento-dot-font">OPEN SOURCE<br/>RESOURCES.</h1><p>Open-source contributions, public project repositories and source code.</p></div>
    <nav className="archive-index-links" aria-label="Resources sections"><a href="#open-source">01 OPEN SOURCE</a><a href="#repositories">02 REPOSITORIES</a></nav>
   </header>
   <aside className="archive-card archive-count"><p className="archive-eyebrow">Index</p><div><strong className="bento-dot-font">{String(repositories.length).padStart(2,"0")}</strong><p>PROJECT REPOSITORY LINKS</p></div><p className="archive-eyebrow">GITHUB · OPEN SOURCE · ENGINEERING</p></aside>
  </section>
  <section id="open-source" className="resource-archive-grid" aria-label="Open source">
   <div className="archive-card resource-section-title"><h2>Open source</h2><span className="archive-eyebrow">01</span></div>
   {contributionAreas.map((item,i)=><a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={"archive-card resource-card"+(i===1?" archive-inverted":"")}><p className="archive-eyebrow">0{i+1} · Contributions</p><h3 className="bento-dot-font">{item.name}</h3><p className="archive-description">{item.description}</p><div className="resource-card-link">VIEW ON GITHUB <ArrowUpRight size={20}/></div></a>)}
  </section>
  <section id="repositories" className="resource-archive-grid repositories" aria-label="Project repositories">
   <div className="archive-card resource-section-title"><h2>Project repositories</h2><span className="archive-eyebrow">02</span></div>
   {repositories.map((p,i)=><a key={p.title+p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="archive-card resource-card resource-repository"><p className="archive-eyebrow">{String(i+1).padStart(2,"0")} · Source</p><h3 className="bento-dot-font">{p.title}</h3><div className="resource-card-link">SOURCE CODE <ArrowUpRight size={18}/></div></a>)}
  </section>
  <PortfolioFooter/>
 </main>;
}
