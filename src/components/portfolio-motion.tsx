"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

// One budget for finite route motion. Slow network responses never wait for an animation.
const ENTER=180;
const PREPARE_LIMIT=80;
const easeOut="cubic-bezier(0.2, 0, 0, 1)";
type Pending={transition?:ViewTransition;release:()=>void;timer:number;skipped:boolean;cancelled:boolean};

export default function PortfolioMotion(){
 const pathname=usePathname();
 const router=useRouter();
 const pending=useRef<Pending|null>(null);
 const previous=useRef<string|null>(null);

 useLayoutEffect(()=>{
  if(previous.current===pathname)return;
  previous.current=pathname;
  const current=pending.current;
  if(current&&!current.cancelled&&!current.skipped){
   window.clearTimeout(current.timer);
   current.release();
   return;
  }
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const main=document.querySelector<HTMLElement>(".portfolio-original-shell > main");
  // Keep content readable throughout and avoid holding the initial paint.
  const animation=main?.animate([{opacity:.92,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:ENTER,easing:easeOut});
  return ()=>animation?.cancel();
 },[pathname]);

 useEffect(()=>{
  const abort=()=>{
   const old=pending.current;
   if(!old)return;
   old.cancelled=true;
   old.skipped=true;
   window.clearTimeout(old.timer);
   old.transition?.skipTransition();
   old.release();
   pending.current=null;
   delete document.documentElement.dataset.portfolioTransition;
  };
  const click=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const link=event.target instanceof Element?event.target.closest<HTMLAnchorElement>("a[href]"):null;
   if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
   const url=new URL(link.href,window.location.href);
   if(url.origin!==location.origin||url.pathname===location.pathname||url.hash||!/^https?:$/.test(url.protocol))return;
   if(pending.current){abort();return;}
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof document.startViewTransition!=="function")return;
   // Let Next handle prefetching, modified clicks, anchors, external URLs and unsupported browsers.
   event.preventDefault();
   const href=url.pathname+url.search;
   let release!:()=>void;
   const commit=new Promise<void>(resolve=>{release=resolve;});
   const state:Pending={release,timer:0,skipped:false,cancelled:false};
   pending.current=state;
   document.documentElement.dataset.portfolioTransition="true";
   try{
    const transition=document.startViewTransition(()=>{
     if(state.cancelled)return;
     state.timer=window.setTimeout(()=>{
      state.skipped=true;
      state.transition?.skipTransition();
      release();
     },PREPARE_LIMIT);
     router.push(href);
     return commit;
    });
    state.transition=transition;
    // A rejected ready promise is expected when the transition is intentionally skipped.
    void transition.ready.catch(()=>{});
    const finish=()=>{
     window.clearTimeout(state.timer);
     if(pending.current===state){
      pending.current=null;
      delete document.documentElement.dataset.portfolioTransition;
     }
    };
    void transition.finished.then(finish,finish);
   }catch{
    abort();
    router.push(href);
   }
  };
  document.addEventListener("click",click,true);
  window.addEventListener("popstate",abort);
  return ()=>{document.removeEventListener("click",click,true);window.removeEventListener("popstate",abort);abort();};
 },[router]);
 return null;
}
