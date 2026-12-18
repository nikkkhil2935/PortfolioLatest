"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { usePortfolioClock } from "@/components/portfolio-island";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Moon, Plus, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { DATA } from "@/data/resume";

const subscribeMounted=()=>()=>{};
const mountedSnapshot=()=>true;
const serverMounted=()=>false;
const Arrow = () => <span className="bento-arrow" aria-hidden="true"><ArrowUpRight size={15}/></span>;
const Social = ({href,label,children}:{href:string;label:string;children:React.ReactNode}) => <a className="bento-social" href={href} aria-label={label} target={href.startsWith("mailto:")?undefined:"_blank"} rel={href.startsWith("mailto:")?undefined:"noopener noreferrer"}>{children}</a>;

export default function BentoPortfolio() {
  const {time,day}=usePortfolioClock();
  const {resolvedTheme,setTheme}=useTheme();
  const mounted=useSyncExternalStore(subscribeMounted,mountedSnapshot,serverMounted);
  const dark=mounted&&resolvedTheme==="dark";
  const github=DATA.contact.social.GitHub;
  const linkedin=DATA.contact.social.LinkedIn;
  return (
    <main id="main-content" className="bento-home" data-mode={dark?"dark":"light"}>
      <section className="bento-grid" aria-label="Portfolio overview">
        <article className="bento-tile bento-intro">
          <div className="bento-intro-top"><Link href="/" aria-label="Nikhil Patil — home" className="bento-logo"><BrandLogo size={36} /></Link><div className="bento-date"><span>{day}</span><strong className="bento-dot-font">{time}</strong></div></div>
          <div className="bento-intro-body">
            <h1 className="bento-headline bento-dot-font">HELLO: I&apos;M NIKHIL <span className="bento-emoji">👋</span><br/>FULL-STACK + CLOUD<br/>&amp; SOFTWARE DEVELOPER.</h1>
            <p className="bento-intro-bio">{DATA.description}</p>
            <div className="bento-intro-actions">
              <ul className="bento-socials" aria-label="Social links">
                <li><Social href={github.url} label={github.name}><github.icon className="size-3.5"/></Social></li>
                <li><Social href={linkedin.url} label={linkedin.name}><linkedin.icon className="size-3.5"/></Social></li>
                <li><Social href={DATA.contact.social.email.url} label="Email"><Mail size={14}/></Social></li>
                <li><Link className="bento-social" href="/resume" aria-label="Résumé"><FileText size={14}/></Link></li>
              </ul>
              <Link href="/projects" className="bento-intro-cta">Explore {DATA.projects.length} projects <ArrowUpRight size={14}/></Link>
            </div>
          </div>
        </article>
        <div className="bento-tile bento-photo"><div className="bento-photo-frame"><div className="bento-portrait-window"><picture><source media="(min-width: 640px)" srcSet="/portrait-wide.png"/><img src="/portrait-light.webp" alt="Portrait of Nikhil Patil" loading="eager" fetchPriority="high" className="bento-portrait"/></picture></div></div></div>
        <div className="bento-tile bento-status"><div className="bento-status-main"><p className="bento-label">Status</p><p className="bento-status-text"><span className="bento-online-dot"/>AVAILABLE</p></div><span className="bento-status-note">Full-time · Freelance</span><a href={DATA.contact.social.email.url} aria-label="Hire me — email Nikhil" className="bento-arrow"><Plus size={17}/></a></div>
        <button type="button" className="bento-tile bento-theme" aria-label={dark?"Switch to light mode":"Switch to dark mode"} aria-pressed={dark} onClick={()=>setTheme(dark?"light":"dark")}>
          <div className="bento-theme-top"><span className="bento-theme-badge">{dark?<Moon size={16}/>:<Sun size={16}/>}{dark?"DARK":"LIGHT"}</span><span className="bento-theme-pill" aria-hidden="true"><i/></span></div>
          <div className="bento-theme-copy"><strong className="bento-dot-font">{dark?"DARK":"LIGHT"} MODE</strong><span>SWITCH TO {dark?"LIGHT":"DARK"} MODE.</span></div>
        </button>
        <Link className="bento-tile bento-link bento-works" href="/projects" aria-label="Works — view my work">
          <div className="bento-works-head"><div><p className="bento-label">Works</p><h2>VIEW MY WORK</h2></div><span className="bento-works-count bento-dot-font">{String(DATA.projects.length).padStart(2,"0")}</span></div>
          <ul className="bento-works-list" aria-hidden="true">
            {[["KubeGuard","K8s"],["CollabCode","IDE"],["FlowReach AI","AI"]].map(([title,tag])=><li key={title}><span>{title}</span><small>{tag}</small></li>)}
          </ul>
          <Arrow/>
        </Link>
        <a className="bento-tile bento-link bento-hello" href={DATA.contact.social.email.url}>
          <div className="bento-hello-head"><div className="bento-hello-top"><p className="bento-label">Say Hello <span aria-hidden="true">👋</span></p><span className="bento-hello-hint">Reply &lt; 24h</span></div><h2>LET&apos;S WORK TOGETHER</h2><p className="bento-hello-sub">Open for software engineering roles and product builds.</p></div>
          <div className="bento-ticker-row"><span className="bento-ticker bento-dot-font" aria-hidden="true"><span className="bento-ticker-track">{[0,1].map(copy=><span className="bento-ticker-unit" key={copy}><span>LET&apos;S BUILD SOMETHING</span><span className="bento-ticker-separator">✦</span><span>OPEN TO WORK</span><span className="bento-ticker-separator">✦</span><span>FREELANCE</span><span className="bento-ticker-separator">✦</span><span>FULL-TIME</span><span className="bento-ticker-separator">✦</span></span>)}</span></span><Arrow/></div>
        </a>
        <Link className="bento-tile bento-link bento-about" href="/story" aria-label="About me — my story"><p className="bento-label">About</p><div className="bento-ticker-row"><span className="bento-about-scroll" aria-hidden="true"><span className="bento-ticker-track">{[0,1].map(copy=><span className="bento-about-unit" key={copy}>{["MY STORY · 2022–NOW","VASAI · IST","FULL-STACK","CLOUD & DEVOPS","REACT","TYPESCRIPT","DOCKER"].map(label=><span className="bento-about-chip" key={label}>{label}</span>)}</span>)}</span></span><Arrow/></div></Link>
        <Link className="bento-tile bento-link bento-journal" href="/content" aria-label="Journal — thoughts, tutorials and process"><div className="bento-journal-top"><div><p className="bento-label">Journal</p><h2>THOUGHTS,<br/>TUTORIALS &amp; PROCESS.</h2></div><Arrow/></div><div className="bento-journal-covers" aria-hidden="true"><div className="bento-cover cover-a"><span>BUILD.</span><small>Design systems</small><i className="cover-graphic" aria-hidden="true"><i/><i/><i/><i/></i></div><div className="bento-cover cover-b"><span>SHIP.</span><small>Next.js performance</small><svg className="cover-graphic" viewBox="0 0 120 60" fill="none" aria-hidden="true"><path d="M2 53H118M2 53V2M3 42L24 31 44 39 62 17 80 22 117 4" stroke="currentColor" strokeWidth="2"/><circle cx="117" cy="4" r="3" fill="currentColor"/></svg></div><div className="bento-cover cover-c"><span>LEARN.</span><small>TypeScript</small><i className="cover-graphic cover-code" aria-hidden="true">TS<span> &lt;/&gt;</span></i></div></div></Link>
        <Link className="bento-tile bento-link bento-resources" href="/resources"><div><p className="bento-label">Resources</p><h2>OPEN SOURCE RESOURCES</h2></div><div className="bento-resource-text" aria-hidden="true">{[["OPEN SOURCE ON GITHUB","TEXT TO HANDWRITING","KUBEGUARD","PUBLIC REPOSITORIES"],["SOURCE CODE","PROJECT DOCUMENTATION","CONTRIBUTIONS","FREE RESOURCES"]].map((labels,i)=><div className="resource-line" key={i}><div className="bento-ticker-track">{[0,1].map(copy=><span className="bento-ticker-unit" key={copy}>{labels.map(label=><span className="resource-token" key={label}>{label}<span className="resource-separator">{i===0?"✦":"·"}</span></span>)}</span>)}</div></div>)}</div><Arrow/></Link>
        <Link className="bento-tile bento-link bento-tools" href="/tools">
          <div className="bento-tools-head"><div><p className="bento-label">Tools I Use</p><h2>MY DAILY STACK</h2></div><Arrow/></div>
          <div className="bento-tools-rows" aria-hidden="true">
            <div className="bento-stack-icons"><div className="bento-stack-track">{[0,1].map(copy=><div className="bento-stack-group" key={copy}>{DATA.skills.map(({name,icon:Icon})=><span key={name} title={name}><Icon className="size-6"/></span>)}</div>)}</div></div>
            <div className="bento-stack-labels"><div className="bento-ticker-track">{[0,1].map(copy=><div className="bento-stack-label-group" key={copy}>{DATA.skills.map(({name})=><span key={name}>{name}</span>)}</div>)}</div></div>
          </div>
        </Link>
      </section>
    </main>
  );
}
