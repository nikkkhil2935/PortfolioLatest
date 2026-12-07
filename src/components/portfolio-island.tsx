"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowRight, Mail, X } from "lucide-react";
import { DATA } from "@/data/resume";

const subscribe=(callback:()=>void)=>{
  const timer=window.setInterval(callback,1000);
  return ()=>window.clearInterval(timer);
};
const clockSnapshot=()=>Math.floor(Date.now()/60000);
const serverClock=()=>0;
export function usePortfolioClock(){
  const minute=useSyncExternalStore(subscribe,clockSnapshot,serverClock);
  const date=new Date(minute*60000);
  return minute?{
    time:new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(date),
    day:new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",weekday:"long"}).format(date),
  }:{time:"--:--",day:"India"};
}
const routes=[["Home","/"],["Works","/projects"],["About","/story"],["Journal","/content"],["Resources","/resources"],["Résumé","/resume"]];
function isActive(path:string,href:string){
 return path===href||(href==="/projects"&&path.startsWith("/work/"))||(href==="/content"&&path.startsWith("/blog/"));
}
export default function PortfolioIsland(){
 const pathname=usePathname();
 const {time}=usePortfolioClock();
 const [openPath,setOpenPath]=useState<string|null>(null);
 const open=openPath===pathname;
 const nav=useRef<HTMLElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  if(!open)return;
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!nav.current?.contains(e.target))setOpenPath(null);};
  document.addEventListener("pointerdown",outside);
  return ()=>document.removeEventListener("pointerdown",outside);
 },[open]);
 return <header className="bento-island-wrap">
  <nav ref={nav} aria-label="Main navigation" className="bento-island" onKeyDown={e=>{if(e.key==="Escape"&&open){e.preventDefault();setOpenPath(null);trigger.current?.focus();}}}>
   <button ref={trigger} type="button" className="bento-island-button" aria-expanded={open} aria-controls="bento-menu" aria-label={open?"Close menu":"Open portfolio menu"} onClick={()=>setOpenPath(open?null:pathname)}>
    <Image src="/me.png" alt="" width={32} height={32} unoptimized className="bento-island-avatar"/>
    <span className="bento-dot-font">AVAILABLE</span><span className="bento-island-divider" aria-hidden="true"/><span className="bento-island-clock">{time}</span>
    {open?<X size={15}/>:<span className="bento-signal" aria-hidden="true"><i/><i/><i/><i/></span>}
   </button>
   <div id="bento-menu" className="bento-menu" hidden={!open}>
    {routes.map(([label,href])=><Link key={href} href={href} aria-current={isActive(pathname,href)?"page":undefined} onClick={()=>setOpenPath(null)}>{label}<ArrowRight size={14}/></Link>)}
    <a href={DATA.contact.social.email.url} onClick={()=>setOpenPath(null)}>Contact<Mail size={14}/></a>
    <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" onClick={()=>setOpenPath(null)}>GitHub<ArrowUpRight size={14}/></a>
   </div>
  </nav>
 </header>;
}
