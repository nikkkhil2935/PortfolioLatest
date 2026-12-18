"use client";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { DATA } from "@/data/resume";
import { usePortfolioClock } from "@/components/portfolio-island";

const links=[["Home","/"],["Projects","/projects"],["Content","/content"],["Story","/story"],["Resources","/resources"],["Tools","/tools"],["Résumé","/resume"]];
export default function PortfolioFooter(){
 const {time}=usePortfolioClock();
 return <footer className="archive-footer">
  <a className="archive-card archive-footer-cta" href={DATA.contact.social.email.url}><p className="archive-eyebrow">Let&apos;s connect</p><h2 className="bento-dot-font">HAVE AN IDEA?<br/>LET&apos;S BUILD IT.</h2><div><span>{DATA.contact.email} · OPEN TO WORK</span><ArrowUpRight size={20}/></div></a>
  <section className="archive-card archive-footer-nav"><p className="archive-eyebrow">Navigate</p>{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</section>
  <section className="archive-card archive-footer-connect"><p className="archive-eyebrow">Connect</p><div className="archive-footer-socials">{[DATA.contact.social.GitHub,DATA.contact.social.LinkedIn].map(s=><a key={s.name} aria-label={s.name} href={s.url} target="_blank" rel="noopener noreferrer"><s.icon className="size-4"/></a>)}<a aria-label="Email" href={DATA.contact.social.email.url}><Mail size={16}/></a></div><a className="archive-footer-email" href={DATA.contact.social.email.url}><Mail size={14}/>{DATA.contact.email}</a></section>
  <div className="archive-card archive-footer-bottom"><span className="archive-footer-copyright"><BrandLogo size={18} className="inline-block align-middle mr-1.5" />© {new Date().getFullYear()} {DATA.name}</span><span className="archive-footer-location">Vasai {time} IST</span><button type="button" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}><ArrowUp size={16}/></button></div>
 </footer>;
}
