import {createRequire} from "node:module";
import {resolve} from "node:path";
import {mkdir,writeFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
const {chromium}=createRequire(resolve(process.env.REFERENCE_TOOLS,"package.json"))("playwright");
const origin="https://kartiksabale.com";
const out="reference-experience";
await mkdir(out,{recursive:true});
const browser=await chromium.connectOverCDP("http://127.0.0.1:9222");
const page=browser.contexts()[0].pages()[0];
const errors=[];
const snapshots=[];
const save=async(name,data)=>{await writeFile(out+"/"+name+".json",JSON.stringify(data,null,2));};
const settle=async()=>{await page.waitForTimeout(800);await page.evaluate(()=>document.fonts.ready);};
const read=()=>page.evaluate(()=>{
 const pick=e=>{
  const c=getComputedStyle(e),r=e.getBoundingClientRect();
  return {tag:e.tagName,cls:typeof e.className==="string"?e.className.slice(0,180):"",label:(e.getAttribute("aria-label")||e.innerText||"").trim().replace(/\s+/g," ").slice(0,70),rect:[r.x+scrollX,r.y+scrollY,r.width,r.height].map(x=>Math.round(x*10)/10),font:c.fontFamily,size:c.fontSize,weight:c.fontWeight,line:c.lineHeight,color:c.color,bg:c.backgroundColor,background:c.backgroundImage,padding:c.padding,gap:c.gap,radius:c.borderRadius,shadow:c.boxShadow,grid:c.gridTemplateColumns,rows:c.gridTemplateRows,transform:c.transform,transition:c.transition,animation:c.animationName,animationDuration:c.animationDuration,animationTiming:c.animationTimingFunction,objectFit:c.objectFit,objectPosition:c.objectPosition};
 };
 const shown=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden"};
 const links=[...document.querySelectorAll("a[href]")].filter(shown).map(e=>({label:(e.getAttribute("aria-label")||e.innerText||e.title||"").trim().slice(0,80),href:e.href,target:e.target,rel:e.rel}));
 const buttons=[...document.querySelectorAll("button,[role=button]")].filter(shown).map(e=>({...pick(e),expanded:e.getAttribute("aria-expanded"),pressed:e.getAttribute("aria-pressed")}));
 return {url:location.href,title:document.title,viewport:[innerWidth,innerHeight],height:document.documentElement.scrollHeight,fonts:[...document.fonts].map(f=>({family:f.family,status:f.status,weight:f.weight})),grid:[...document.querySelectorAll(".bento-grid")].map(pick),cards:[...document.querySelectorAll(".bento-card")].filter(shown).map(pick),structure:[...document.querySelectorAll("main,header,nav,section,article,h1,h2,h3,footer")].filter(shown).map(pick),links,buttons,animations:document.getAnimations().slice(0,40).map(a=>({target:a.effect?.target?.className?.toString().slice(0,120),timing:a.effect?.getTiming(),keyframes:a.effect?.getKeyframes()?.slice(0,8)}))};
});
async function capture(name){
 await settle(); const data=await read(); snapshots.push({name,url:data.url});
 await save(name,data);await page.screenshot({path:out+"/"+name+".png",fullPage:true,timeout:15000});
 console.log("REFERENCE_CAPTURE "+name+" "+JSON.stringify({url:data.url,viewport:data.viewport,height:data.height,grid:data.grid,cards:data.cards.map(({cls,label,rect,font,size,radius,background,shadow,transition,animation})=>({cls,label,rect,font,size,radius,background,shadow,transition,animation})),links:data.links,buttons:data.buttons.map(({label,cls,rect,expanded,pressed})=>({label,cls,rect,expanded,pressed})),headings:data.structure.filter(e=>/^H[123]$/.test(e.tag)).map(({label,rect,font,size})=>({label,rect,font,size}))}));
 return data;
}
async function rea(name){
 try{
  const targets=await fetch("http://127.0.0.1:9222/json/list").then(r=>r.json());
  const target=targets.find(t=>t.type==="page"&&t.url===page.url());
  if(!target)throw Error("Reference target not found");
  const result=execFileSync("npx",["--yes","rea-agents@6.4.0","inspect-web-page","http://127.0.0.1:9222",target.id,"--observation-ms","1000","--include-accessibility-text","--json"],{encoding:"utf8",timeout:90000,maxBuffer:24*1024*1024});
  await writeFile(out+"/rea-"+name+".json",result);
  const j=JSON.parse(result);console.log("REA_CAPTURE "+name+" "+JSON.stringify({id:j.evidence_id,operation:j.operation,completeness:j.normalized_result?.completeness?.status,target:j.normalized_result?.target?.url}));
 }catch(e){errors.push({name:"rea-"+name,error:String(e)});}
}
async function checkPage(){if(!page.url().startsWith(origin)||await page.locator("body").innerText().then(t=>/Checking your browser|Access Denied|Verify you are human/i.test(t)))throw Error("Reference page unavailable or browser challenge; no attempt to bypass");}
try{
 await page.setViewportSize({width:390,height:660});
 const response=await page.goto(origin,{waitUntil:"domcontentloaded",timeout:30000});
 if(!response?.ok())throw Error("Reference HTTP "+response?.status());
 await page.waitForSelector(".bento-grid",{timeout:20000});await checkPage();
 const home=await capture("mobile-home");await rea("home");
 const urls=new Set(home.links.filter(l=>l.href.startsWith(origin+"/")&&new URL(l.href).pathname!=="/").map(l=>l.href));
 const island=page.locator("header nav button").first();
 if(await island.count()){await island.click();const open=await capture("mobile-menu-open");for(const l of open.links)if(l.href.startsWith(origin+"/")&&new URL(l.href).pathname!=="/")urls.add(l.href);await page.keyboard.press("Escape");if(await island.getAttribute("aria-expanded")==="true")await island.click();}
 const theme=page.getByRole("button",{name:/switch to dark|switch to light|theme/i}).first();
 if(await theme.count()){await theme.click();await capture("mobile-theme-toggled");await theme.click();}
 const status=page.getByRole("button",{name:/status|availability|available/i}).filter({hasNot:page.locator("header button")}).first();
 if(await status.count()&&await status.isVisible()){try{await status.click({timeout:2000});await capture("mobile-status-interaction");}catch(e){errors.push({name:"status",error:String(e)});}}
 for(const [name,width,height] of [["tablet",768,1024],["desktop",1440,900]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await checkPage();
  await capture(name+"-home");
  if(name==="desktop"){const tile=page.locator(".bento-card a,.bento-card button,a.bento-card").first();if(await tile.count()){await tile.hover();await capture("desktop-hover");}}
 }
 await page.setViewportSize({width:390,height:660});
 for(const url of [...urls].slice(0,10)){
  const slug=new URL(url).pathname.replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"")||"home";
  try{const r=await page.goto(url,{waitUntil:"domcontentloaded",timeout:20000});if(!r?.ok())throw Error("HTTP "+r?.status());await checkPage();await capture("mobile-route-"+slug);}catch(e){errors.push({name:slug,error:String(e)});}
 }
}catch(e){errors.push({name:"inspection",error:String(e)});}
finally{await save("summary",{snapshots,errors});console.log("REFERENCE_SUMMARY "+JSON.stringify({snapshots,errors}));await browser.close();}
if(!snapshots.length)process.exitCode=1;
