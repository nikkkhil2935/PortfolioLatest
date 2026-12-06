"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, FileText, Mail, Moon, Plus, Sun, X } from "lucide-react";
import { DATA } from "@/data/resume";

const subscribe = (callback: () => void) => {
  const timer = window.setInterval(callback, 1000);
  return () => window.clearInterval(timer);
};
const clockSnapshot = () => Math.floor(Date.now() / 60000);
const serverClock = () => 0;
function useClock() {
  const minute = useSyncExternalStore(subscribe, clockSnapshot, serverClock);
  const date = new Date(minute * 60000);
  return minute ? { time: new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(date),day:new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",weekday:"long"}).format(date) } : {time:"--:--",day:"India"};
}
const Arrow = () => <span className="bento-arrow" aria-hidden="true"><ArrowUpRight size={15}/></span>;
const Social = ({href,label,children}:{href:string;label:string;children:React.ReactNode}) => <a className="bento-social" href={href} aria-label={label} target={href.startsWith("mailto:")?undefined:"_blank"} rel={href.startsWith("mailto:")?undefined:"noopener noreferrer"}>{children}</a>;

export default function BentoPortfolio() {
  const {time,day}=useClock();
  const [dark,setDark]=useState(false);
  const [menu,setMenu]=useState(false);
  const [available,setAvailable]=useState(true);
  const github=DATA.contact.social.GitHub;
  const linkedin=DATA.contact.social.LinkedIn;
  return (
    <main id="main-content" className="bento-home" data-mode={dark?"dark":"light"}>
      <header className="bento-island-wrap">
        <nav aria-label="Main navigation" className="bento-island">
          <button type="button" className="bento-island-button" aria-expanded={menu} aria-controls="bento-menu" aria-label={menu?"Close menu":"Open portfolio menu"} onClick={()=>setMenu(!menu)}>
            <Image src={DATA.avatarUrl} alt="" width={96} height={96} sizes="32px" className="bento-island-avatar"/>
            <span className="bento-dot-font">AVAILABLE</span><span className="bento-island-divider"/><span className="bento-island-clock">{time}</span>
            {menu?<X size={15}/>:<span className="bento-signal" aria-hidden="true"><i/><i/><i/><i/></span>}
          </button>
          {menu&&<div id="bento-menu" className="bento-menu">{[["Home","/"],["Works","/works"],["About","/about"],["Journal","/blog"],["Résumé","/resume"],["Resources","/resources"]].map(([label,href])=><Link href={href} onClick={()=>setMenu(false)} key={href}>{label}<ArrowRight size={13}/></Link>)}<a href={DATA.contact.social.email.url}>Contact<Mail size={13}/></a></div>}
        </nav>
      </header>
      <section className="bento-grid" aria-label="Portfolio overview">
        <article className="bento-tile bento-intro">
          <div className="bento-intro-top"><Link href="/" aria-label="Nikhil Patil — home" className="bento-logo"><svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M5 39V5L23 39V5H39V22H23"/></svg></Link><div className="bento-date"><span>{day}</span><strong className="bento-dot-font">{time}</strong></div></div>
          <div><h1 className="bento-headline bento-dot-font">HELLO: I&apos;M NIKHIL <span className="bento-emoji">👋</span><br/>FULL-STACK + CLOUD<br/>&amp; SOFTWARE DEVELOPER.</h1>
            <ul className="bento-socials" aria-label="Social links">
              <li><Social href={github.url} label={github.name}><github.icon className="size-3.5"/></Social></li>
              <li><Social href={linkedin.url} label={linkedin.name}><linkedin.icon className="size-3.5"/></Social></li>
              <li><Social href={DATA.contact.social.email.url} label="Email"><Mail size={14}/></Social></li>
              <li><Link className="bento-social" href="/resume" aria-label="Résumé"><FileText size={14}/></Link></li>
            </ul>
          </div>
        </article>
        <div className="bento-tile bento-photo"><Image src={DATA.avatarUrl} alt="Portrait of Nikhil Patil" fill sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 30vw" preload className="bento-portrait"/></div>
        <div className="bento-tile bento-status"><div><p className="bento-label">Status</p><p className="bento-status-text"><span className="bento-online-dot"/>AVAILABLE</p></div><button type="button" aria-label="Availability details" aria-expanded={!available} onClick={()=>setAvailable(!available)} className="bento-arrow"><Plus size={17}/></button>{!available&&<div className="bento-status-pop"><p>Open to software engineering and freelance opportunities.</p><a href={DATA.contact.social.email.url}>Get in touch</a></div>}</div>
        <button type="button" className="bento-tile bento-theme" aria-label={dark?"Switch to light mode":"Switch to dark mode"} aria-pressed={dark} onClick={()=>setDark(!dark)}>{dark?<Moon size={20}/>:<Sun size={20}/>}<span>SWITCH TO {dark?"LIGHT":"DARK"} MODE.</span></button>
        <Link className="bento-tile bento-link bento-works" href="/works"><div><p className="bento-label">Works</p><h2>VIEW MY WORK</h2></div><Arrow/></Link>
        <a className="bento-tile bento-link bento-hello" href={DATA.contact.social.email.url}><div><p className="bento-label">Say Hello</p><h2>LET&apos;S WORK TOGETHER</h2></div><div className="bento-ticker-row"><span className="bento-ticker bento-dot-font"><span>LET&apos;S BUILD SOMETHING ✦ OPEN TO WORK ✦ </span><span aria-hidden="true">LET&apos;S BUILD SOMETHING ✦ OPEN TO WORK ✦ </span></span><Arrow/></div></a>
        <Link className="bento-tile bento-link bento-about" href="/about"><p className="bento-label">About</p><div className="bento-ticker-row"><span className="bento-about-chip">MY STORY · 2022–NOW</span><Arrow/></div></Link>
        <Link className="bento-tile bento-link bento-journal" href="/blog"><div className="bento-journal-top"><div><p className="bento-label">Journal</p><h2>THOUGHTS,<br/>TUTORIALS &amp; PROCESS.</h2></div><Arrow/></div><div className="bento-journal-covers" aria-hidden="true"><div className="bento-cover cover-a"><span>BUILD.</span><small>Design systems</small></div><div className="bento-cover cover-b"><span>SHIP.</span><small>Next.js performance</small></div><div className="bento-cover cover-c"><span>LEARN.</span><small>TypeScript</small></div></div></Link>
        <Link className="bento-tile bento-link bento-resources" href="/resources"><div><p className="bento-label">Resources</p><h2>OPEN SOURCE &amp; TOOLS</h2></div><div className="bento-resource-text" aria-hidden="true"><span>GITHUB ✦ KUBERNETES ✦ ASTRO</span><span>REACT · TYPESCRIPT · DOCKER</span></div><Arrow/></Link>
        <Link className="bento-tile bento-link bento-tools" href="/resources#stack"><div><p className="bento-label">Tools I Use</p><h2>MY DAILY STACK</h2></div><div className="bento-stack-icons" aria-hidden="true">{DATA.skills.slice(0,4).map(({name,icon:Icon})=><span key={name}><Icon className="size-6"/></span>)}</div></Link>
      </section>
    </main>
  );
}
