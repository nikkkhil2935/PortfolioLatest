import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { projectGroups } from "@/data/profile-details";
import { DATA } from "@/data/resume";
import PortfolioFooter from "@/components/portfolio-footer";

export const metadata: Metadata={title:"Works",alternates:{canonical:"/projects"}};
const pad=(n:number)=>String(n).padStart(2,"0");
const grouped=projectGroups.flatMap(group=>group.titles.map(title=>({project:projects.find(p=>p.title===title),group:group.name}))).filter(entry=>entry.project!==undefined);
const included=new Set(grouped.map(e=>e.project?.slug));
const entries=[...grouped,...projects.filter(p=>!included.has(p.slug)).map(project=>({project,group:"More projects"}))].flatMap(({project,group})=>project?[{project,group}]:[]);
const websiteCount=entries.filter(({project})=>project.links.some(l=>l.type==="Website")).length;
const palette=["#22c8e5","#39aef0","#f3aa27","#e6c43c","#ad91f0","#35d3a2","#fc7792"];
const themes=new Set([1,6,11,16]);

export default function Works(){
 return <main id="main-content" className="project-archive">
  <section className="archive-hero-grid" aria-label="Project index">
   <div className="archive-card archive-hero">
    <p className="archive-eyebrow">Projects · {DATA.name}</p>
    <div className="archive-hero-copy"><h1 className="bento-dot-font">THINGS I&apos;VE<br/>BUILT.</h1><p>Independent products, team projects, academic work and business website concepts.</p></div>
    <nav className="archive-index-links" aria-label="Jump to project">{entries.map(({project},i)=><a href={"#"+project.slug} key={project.slug}><span>{pad(i+1)}</span> {project.title}</a>)}</nav>
   </div>
   <div className="archive-card archive-count"><p className="archive-eyebrow">Index</p><div><strong className="bento-dot-font">{pad(entries.length)}</strong><p>{entries.length} PROJECTS · {pad(websiteCount)} WEBSITE LINKS</p></div><p className="archive-eyebrow">FULL-STACK · CLOUD · AI · OPEN SOURCE</p></div>
  </section>
  <section className="archive-project-grid" aria-label="All projects">
   {entries.map(({project:p,group},i)=>{
    const hasWebsite=p.links.some(l=>l.type==="Website"),hasSource=p.links.some(l=>l.type==="Source");
    return <article id={p.slug} key={p.slug} className={"archive-card archive-project"+(themes.has(i)?" archive-inverted":"")} style={{"--project-accent":palette[i%palette.length]} as React.CSSProperties}>
      <div className="archive-project-top"><p className="archive-eyebrow"><i/>{pad(i+1)} / {pad(entries.length)} · {group}</p><span className="bento-dot-font">{pad(i+1)}</span></div>
      <div className="archive-project-copy"><h2 className="bento-dot-font">{p.title}</h2><p className="archive-project-subtitle">{group}</p><p className="archive-description">{p.description.replace(/\*\*/g,"")}</p></div>
      {p.image&&<Link className="archive-preview" href={"/work/"+p.slug} aria-label={p.title+" project details"}><Image src={p.image} alt={p.title+" preview"} width={640} height={360} sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" className="archive-preview-image"/></Link>}
      <div className="archive-facts">{[["Year",p.dates],["Stack",p.technologies[0]??"—"],["Access",hasWebsite?"Website":hasSource?"Source":"Overview"]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="archive-tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>
      <div className="archive-actions">{p.links.map(l=><a className={l.type==="Website"?"archive-primary":""} key={l.type+l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.type==="Source"?<DATA.contact.social.GitHub.icon className="size-3.5"/>:<ExternalLink size={14}/>} {l.type==="Website"?"Website":l.type}</a>)}<Link href={"/work/"+p.slug}>Details <ArrowUpRight size={14}/></Link></div>
    </article>;
   })}
   <a className="archive-card archive-more" href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer"><p className="archive-eyebrow">More</p><h2 className="bento-dot-font">MORE ON<br/>GITHUB</h2><div><span>@nikkkhil2935</span><ArrowUpRight size={20}/></div></a>
  </section>
  <PortfolioFooter/>
 </main>;
}
