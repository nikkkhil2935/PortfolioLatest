"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileText, Mail, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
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
const routes=[["Home","/"],["Projects","/projects"],["Content","/content"],["Story","/story"],["Resources","/resources"],["Tools","/tools"]];
const mountedSubscribe=()=>()=>{};
const mountedClient=()=>true;
const mountedServer=()=>false;
function isActive(path:string,href:string){
 return path===href||(href==="/projects"&&path.startsWith("/work/"))||(href==="/content"&&path.startsWith("/blog/"));
}
export default function PortfolioIsland(){
 const pathname=usePathname();
 // Next may retain a visible scroll position on client-side navigation.
 // Reset only on a path change without a fragment; explicit chapter links stay intact.
 const previousPath=useRef(pathname);
 useEffect(()=>{
  if(previousPath.current===pathname)return;
  previousPath.current=pathname;
  if(window.location.hash)return;
  const frame=window.requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:"instant"}));
  return ()=>window.cancelAnimationFrame(frame);
 },[pathname]);
 const {time}=usePortfolioClock();
 const {resolvedTheme,setTheme}=useTheme();
 const mounted=useSyncExternalStore(mountedSubscribe,mountedClient,mountedServer);
 const dark=mounted&&resolvedTheme==="dark";
 const section=pathname==="/"?"Available":pathname.startsWith("/work/")?"Projects":pathname.startsWith("/blog/")?"Content":routes.find(([,href])=>href===pathname)?.[0]??(pathname==="/resume"?"Résumé":"Available");
 const [openPath,setOpenPath]=useState<string|null>(null);
 const [hoverPath,setHoverPath]=useState<string|null>(null);
 const open=openPath===pathname||hoverPath===pathname;
 const hoverSuppressed=useRef(false);
 const [closingPath,setClosingPath]=useState<string|null>(null);
 const closeTimer=useRef<number|undefined>(undefined);
 const visualOpen=open||closingPath===pathname;
 const closing=!open&&visualOpen;
 const beginExit=useCallback(()=>{
  window.clearTimeout(closeTimer.current);
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setClosingPath(null);return;}
  setClosingPath(pathname);
  closeTimer.current=window.setTimeout(()=>setClosingPath(null),110);
 },[pathname]);
 const close=()=>{if(open)beginExit();hoverSuppressed.current=true;setOpenPath(null);setHoverPath(null);};
 useEffect(()=>()=>window.clearTimeout(closeTimer.current),[]);
 const nav=useRef<HTMLElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const reset=(e:PointerEvent)=>{if(e.target instanceof Node&&!nav.current?.contains(e.target))hoverSuppressed.current=false;};
  document.addEventListener("pointermove",reset);
  return ()=>document.removeEventListener("pointermove",reset);
 },[]);
 useEffect(()=>{
  if(!open)return;
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!nav.current?.contains(e.target)){beginExit();setOpenPath(null);setHoverPath(null);}};
  document.addEventListener("pointerdown",outside);
  return ()=>document.removeEventListener("pointerdown",outside);
 },[open,beginExit]);
 return <header className="bento-island-wrap">
  <nav ref={nav} aria-label="Main navigation" className="bento-island" data-expanded={open} data-visible={visualOpen} data-closing={closing} onPointerEnter={e=>{if(!hoverSuppressed.current&&e.pointerType==="mouse"&&window.matchMedia("(min-width: 640px) and (hover: hover) and (pointer: fine)").matches)setHoverPath(pathname);}} onPointerMove={e=>{if(!hoverSuppressed.current&&e.pointerType==="mouse"&&window.matchMedia("(min-width: 640px) and (hover: hover) and (pointer: fine)").matches)setHoverPath(pathname);}} onPointerLeave={()=>{hoverSuppressed.current=false;if(open&&openPath!==pathname)beginExit();setHoverPath(null);}} onKeyDown={e=>{if(e.key==="Escape"&&open){e.preventDefault();close();trigger.current?.focus();}}}>
   <div className="island-header">
   <button ref={trigger} type="button" className="bento-island-button" aria-expanded={open} aria-controls="bento-menu" aria-label={openPath===pathname?"Close menu":open?"Keep menu open":"Open portfolio menu"} onClick={()=>{if(openPath===pathname)close();else setOpenPath(pathname);}}>
    <Image src="/avatar-light.webp" alt="" width={44} height={44} unoptimized className="bento-island-avatar"/>
    {visualOpen?<span className="island-profile-text"><span className="bento-dot-font">{DATA.name}</span><span className="island-profile-meta"><i/>Open to work · Vasai {time}</span></span>:<><span className="bento-dot-font">{section}</span><span className="bento-island-divider" aria-hidden="true"/><span className="bento-island-clock">{time}</span><span className="bento-signal" aria-hidden="true"><i/><i/><i/><i/></span></>}
   </button>
   {visualOpen&&<button inert={!open} type="button" className="island-theme-control" aria-label={dark?"Menu: switch to light mode":"Menu: switch to dark mode"} onClick={()=>setTheme(dark?"light":"dark")}>{dark?<Moon size={20}/>:<Sun size={20}/>}</button>}
   </div>
   <div id="bento-menu" className="bento-menu" hidden={!visualOpen} inert={!open} aria-hidden={!open}>
    <div className="island-shortcuts">
     <a href={DATA.contact.social.email.url} onClick={close}><Mail size={18}/>Email</a>
     <Link href="/resume" onClick={close}><FileText size={18}/>Résumé</Link>
     <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" onClick={close}><DATA.contact.social.GitHub.icon className="size-[18px]"/>GitHub</a>
    </div>
    <div className="island-route-grid">
     {routes.map(([label,href])=><Link key={href} href={href} aria-current={isActive(pathname,href)?"page":undefined} onClick={close}>{label}<ArrowUpRight size={15}/></Link>)}
     <a href={DATA.contact.social.email.url} onClick={close}>Contact<ArrowUpRight size={15}/></a>
    </div>
   </div>
  </nav>
 </header>;
}
