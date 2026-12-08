import { createRequire } from "node:module";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const require=createRequire(resolve(process.env.QA_TOOLS||".","package.json"));
const {chromium,webkit}=require("playwright");
const AxeBuilder=require("@axe-core/playwright").default;
const browser=await chromium.launch();
try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const context=await browser.newContext({viewport,reducedMotion:"reduce"});
  const page=await context.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const path of ["/","/projects","/story","/resources","/tools","/content","/resume","/work/text-to-handwriting","/work/kubeguard","/blog/typescript-best-practices"]){
   const r=await page.goto("http://localhost:3000"+path);
   assert.equal(r?.status(),200,path);assert.equal(await page.locator("h1").count(),1,path);
   if(path==="/resources"){assert.equal(await page.locator(".resource-archive-grid").count(),2);assert.equal(await page.locator(".archive-hero-grid .archive-card").count(),2);}
   if(path==="/tools"){assert.equal(await page.locator(".resource-skill-grid").count(),1);assert.equal(await page.locator(".resource-archive-grid").count(),0);}
   if(path==="/resources")assert.equal(await page.locator(".resource-skill-grid").count(),0);
   if(path==="/story"){assert.equal(await page.locator(".story-hero-grid .archive-card").count(),2);assert.equal(await page.locator(".story-index a").count(),5);}
   if(path.startsWith("/blog/"))assert.equal(await page.locator(".archive-footer").count(),1,"Journal articles share the site footer");
   if(path.startsWith("/work/"))assert.equal(await page.locator("main img").count(),0,"Project details must have no images");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+" horizontal overflow");
  }
  await page.goto("http://localhost:3000/");
  assert.equal(await page.locator(".bento-tile").count(),10);
  for(const [selector,source,width,height] of [[".bento-portrait","/portrait-light.webp",948,1446],[".bento-island-avatar","/avatar-light.webp",160,160]]){
   const image=page.locator(selector);await image.evaluate(img=>img.decode());
   const photo=await image.evaluate(img=>({source:new URL(img.currentSrc).pathname,width:img.naturalWidth,height:img.naturalHeight,filter:getComputedStyle(img).filter,mask:getComputedStyle(img).maskImage,fit:getComputedStyle(img).objectFit}));
   assert.deepEqual(photo,{source,width,height,filter:"none",mask:"none",fit:"cover"},selector);
  }
  assert.equal(await page.locator(".bento-ticker-unit").first().evaluate(e=>parseFloat(getComputedStyle(e).gap)>=9),true);
  const resourceFonts=await page.locator(".resource-line").evaluateAll(lines=>lines.map(line=>[...line.querySelectorAll(".resource-token")].map(token=>getComputedStyle(token).fontFamily)));
  assert.ok(resourceFonts.every(line=>new Set(line).size===1),"Resource ticker must not alternate fonts");
  const resourceGeometry=await page.locator(".bento-resources").evaluate(card=>{const rail=card.querySelector(".bento-resource-text"),h=card.querySelector("h2"),arrow=card.querySelector(".bento-arrow"),a=card.getBoundingClientRect(),b=rail.getBoundingClientRect();return {fullWidth:Math.abs(a.width-b.width)<2,center:(b.top+b.height/2-a.top)/a.height,titleClear:h.getBoundingClientRect().bottom<=b.top,arrowClear:b.bottom<=arrow.getBoundingClientRect().top,mask:getComputedStyle(rail).maskImage,fonts:[...rail.querySelectorAll(".resource-line")].map(e=>getComputedStyle(e).fontFamily),separators:[...rail.querySelectorAll(".resource-line")].map(e=>e.querySelector(".resource-separator").textContent)};});
  assert.ok(resourceGeometry.fullWidth&&resourceGeometry.center>=.5&&resourceGeometry.center<=.6&&resourceGeometry.titleClear&&resourceGeometry.arrowClear,"Resource card rail spacing");
  assert.ok(resourceGeometry.mask.includes("linear-gradient")&&resourceGeometry.fonts[0]!==resourceGeometry.fonts[1]);
  assert.deepEqual(resourceGeometry.separators,["✦","·"]);
  assert.equal(await page.locator(".bento-about-unit").count(),2);
  await page.mouse.move(2,2);
  await page.locator(".bento-island-button").focus();
  await page.locator(".bento-island-button").press("Enter");
  await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="true");
  assert.equal(await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Projects",exact:true}).count(),1);
  assert.equal(await page.locator(".island-shortcuts a").count(),3);
  assert.equal(await page.locator(".island-route-grid a").count(),7);
  const menuGeometry=await page.evaluate(()=>{const theme=document.querySelector(".island-theme-control").getBoundingClientRect(),header=document.querySelector(".island-header").getBoundingClientRect(),shortcuts=document.querySelector(".island-shortcuts").getBoundingClientRect();return {contained:theme.top>=header.top&&theme.bottom<=header.bottom&&theme.right<=header.right,clearance:shortcuts.top-theme.bottom};});
  assert.ok(menuGeometry.contained&&menuGeometry.clearance>=0,"Theme button must stay in header, not overlap GitHub");
  if(viewport.width>=640){
   await page.keyboard.press("Escape");
   await page.mouse.move(2,2);
   await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="false");
   await page.locator(".bento-island-avatar").hover();
   await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="true");
   await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Projects",exact:true}).hover();
   assert.notEqual(await page.locator(".island-route-grid a[href='/projects'] svg").evaluate(e=>getComputedStyle(e).transform),"none");
   await page.locator(".island-shortcuts a").last().hover();
   assert.notEqual(await page.locator(".island-shortcuts a").last().locator("svg").evaluate(e=>getComputedStyle(e).transform),"none");
   await page.mouse.move(2,2);
   await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="false");
  }
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("button",{name:"Open portfolio menu"}).getAttribute("aria-expanded"),"false");
  assert.equal(await page.locator(".bento-status a").getAttribute("href"),"mailto:nikhilpatil29032005@gmail.com");
  assert.equal(await page.locator(".bento-works").getAttribute("href"),"/projects");
  assert.equal(await page.locator(".bento-about").getAttribute("href"),"/story");
  assert.equal(await page.locator(".bento-tools").getAttribute("href"),"/tools");
  assert.equal(await page.locator(".bento-socials a[aria-label=LinkedIn]").getAttribute("href"),"https://www.linkedin.com/in/nikhilpatil2935");
  assert.equal(await page.locator(".bento-journal").getAttribute("href"),"/content");
  await page.mouse.move(2,2);
  await page.getByRole("button",{name:"Switch to dark mode",exact:true}).click();
  assert.equal(await page.locator(".bento-home").getAttribute("data-mode"),"dark");
  assert.equal(await page.locator(".bento-photo-frame").evaluate(e=>getComputedStyle(e).backgroundImage.includes("radial-gradient")),true,"The light portrait background remains in dark mode");
  for(const [selector,source,width,height] of [[".bento-portrait","/portrait-light.webp",948,1446],[".bento-island-avatar","/avatar-light.webp",160,160]]){
   const image=page.locator(selector);await image.evaluate(img=>img.decode());
   assert.deepEqual(await image.evaluate(img=>({source:new URL(img.currentSrc).pathname,width:img.naturalWidth,height:img.naturalHeight,filter:getComputedStyle(img).filter,mask:getComputedStyle(img).maskImage})),{source,width,height,filter:"none",mask:"none"},selector+" dark mode");
  }
  await page.locator(".bento-works").click();
  await page.waitForURL("**/projects");
  assert.ok(await page.locator(".archive-project").count()>0);
  assert.equal(await page.locator(".archive-project img").count(),0,"Works must have no project thumbnails");
  assert.equal(await page.locator(".archive-index-links a").count(),await page.locator(".archive-project").count());
  assert.equal(await page.locator(".archive-footer").count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Project archive must not overflow");
  assert.ok(await page.locator("html").evaluate(e=>e.classList.contains("dark")),"Theme persists across routes");
  await page.mouse.move(2,2);
  await page.locator(".bento-island-button").focus();
  await page.locator(".bento-island-button").press("Enter");
  await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="true");
  assert.equal(await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Projects",exact:true}).getAttribute("aria-current"),"page");
  await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Home",exact:true}).click();
  await page.waitForURL("http://localhost:3000/");
  await page.getByRole("button",{name:"Switch to light mode",exact:true}).click();
  const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
  assert.deepEqual(result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[]);
  assert.deepEqual(errors,[]);
  await context.close();
 }
 // Verify the portrait is visible on the initial mobile screen, including short browser viewports.
 for(const viewport of [{width:320,height:568},{width:390,height:660},{width:430,height:740}]){
  const context=await browser.newContext({viewport,reducedMotion:"reduce"});
  const page=await context.newPage();
  await page.goto("http://localhost:3000/");
  const layout=await page.evaluate(()=>{
   const rect=selector=>document.querySelector(selector).getBoundingClientRect();
   const intro=rect(".bento-intro"), photo=rect(".bento-photo"), island=rect(".bento-island");
   return {introHeight:intro.height,introWidth:intro.width,introBottom:intro.bottom,photoTop:photo.top,photoHeight:photo.height,photoBottom:photo.bottom,islandTop:island.top,headlineBottom:rect(".bento-headline").bottom,socialBottom:rect(".bento-socials").bottom,topContentBottom:rect(".bento-intro-top").bottom,headlineTop:rect(".bento-headline").top};
  });
  assert.ok(layout.introHeight<=layout.introWidth*.82, "Mobile intro should be compact");
  assert.ok(layout.headlineTop>=layout.topContentBottom && layout.headlineBottom<=layout.socialBottom && layout.socialBottom<=layout.introBottom, "Intro content should not overlap or clip");
  assert.ok(layout.photoTop<=layout.introBottom+9,"Portrait immediately follows intro");
  assert.ok(Math.min(layout.photoBottom,layout.islandTop)-layout.photoTop>=layout.photoHeight*.8,"At least 80% of portrait should appear before floating navigation");
  await page.locator(".bento-portrait").evaluate(img=>img.decode());
  const visible=await page.locator(".bento-portrait").evaluate(img=>{const r=img.getBoundingClientRect(),scale=Math.max(r.width/img.naturalWidth,r.height/img.naturalHeight);return {height:r.height/scale/img.naturalHeight,width:r.width/scale/img.naturalWidth};});
  assert.ok(visible.height>=.65&&visible.width>=.65,"Mobile portrait must preserve head and chin");
  await context.close();
 }
 for(const [viewport,expectedColumns,expectedRows] of [[{width:768,height:1024},4,6],[{width:1024,height:768},5,6],[{width:1280,height:600},5,6],[{width:1366,height:650},5,6],[{width:1440,height:900},5,6],[{width:1640,height:798},5,6],[{width:1920,height:900},5,6],[{width:2560,height:1080},5,6]]){
  const context=await browser.newContext({viewport,reducedMotion:"reduce"});
  const page=await context.newPage();await page.goto("http://localhost:3000/");
  const grid=await page.locator(".bento-grid").evaluate(e=>{const c=getComputedStyle(e);return {columns:c.gridTemplateColumns.split(" ").length,rows:c.gridTemplateRows.split(" ").length,overflow:document.documentElement.scrollWidth>innerWidth+1};});
  assert.deepEqual(grid,{columns:expectedColumns,rows:expectedRows,overflow:false},"Responsive grid "+viewport.width);
  const clearance=await page.evaluate(()=>{
   const island=document.querySelector(".bento-island").getBoundingClientRect();
   const tiles=[...document.querySelectorAll(".bento-tile")].map(el=>el.getBoundingClientRect());
   return Math.min(...tiles.map(rect=>rect.top))-island.bottom;
  });
  const portrait=await page.locator(".bento-portrait").evaluate(e=>{const r=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();return {width:r.width,height:r.height,parentWidth:p.width,parentHeight:p.height};});
  assert.equal(portrait.width,portrait.parentWidth,"Portrait fills its framing window");
  assert.equal(portrait.height,portrait.parentHeight,"Portrait fills its framing window height");
  const framing=await page.locator(".bento-portrait").evaluate(img=>{const r=img.getBoundingClientRect(),frame=img.closest(".bento-photo-frame").getBoundingClientRect();const scale=Math.max(r.width/img.naturalWidth,r.height/img.naturalHeight);return {visibleSourceHeight:r.height/scale/img.naturalHeight,visibleSourceWidth:r.width/scale/img.naturalWidth,center:Math.abs((r.left+r.right-frame.left-frame.right)/2),headroom:r.top-frame.top,bottomGap:frame.bottom-r.bottom,width:r.width,frameHeight:frame.height};});
  assert.ok(framing.visibleSourceHeight>=.65&&framing.visibleSourceWidth>=.65&&framing.center<=1&&framing.headroom>=0&&Math.abs(framing.bottomGap)<=1&&framing.width<=framing.frameHeight*.96+1,`Face and chin framing at ${viewport.width}px: ${JSON.stringify(framing)}`);
  const blend=await page.locator(".bento-portrait-window").evaluate(el=>{const frame=el.parentElement.getBoundingClientRect(),r=el.getBoundingClientRect();return {frameRatio:frame.width/frame.height,sideGap:(frame.width-r.width)/2,mask:getComputedStyle(el).maskImage};});
  if(blend.frameRatio>=.96&&blend.sideGap>1)assert.ok(blend.mask.includes("linear-gradient"),"Wide portrait shoulder edges blend into the backdrop");
  if(viewport.width>=1024){
   const geometry=await page.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect(),intro=r(".bento-intro"),photo=r(".bento-photo"),status=r(".bento-status"),island=r(".bento-island"),clock=r(".bento-date"),grid=r(".bento-grid");return {intro:intro.width/grid.width,photo:photo.width/grid.width,status:status.width/grid.width,clockClear:clock.right<=island.left||clock.top>=island.bottom,top:Math.abs(intro.top-photo.top)};});
   assert.ok(Math.abs(geometry.intro-.455)<.035&&Math.abs(geometry.photo-.30)<.035&&Math.abs(geometry.status-.235)<.035&&geometry.clockClear&&geometry.top<1,"Desktop reference proportions and clock clearance");
   const screen=await page.evaluate(()=>{const photo=document.querySelector(".bento-photo").getBoundingClientRect(),island=document.querySelector(".bento-island").getBoundingClientRect(),tiles=[...document.querySelectorAll(".bento-tile")].map(el=>el.getBoundingClientRect());return {height:document.documentElement.scrollHeight,viewport:innerHeight,top:Math.min(...tiles.map(r=>r.top)),bottom:Math.max(...tiles.map(r=>r.bottom)),overlap:Math.min(photo.right,island.right)-Math.max(photo.left,island.left),islandTop:island.top,photoTop:photo.top};});
   assert.ok(screen.height<=screen.viewport+1&&screen.top<=14&&screen.bottom<=screen.viewport&&screen.overlap>0&&Math.abs(screen.islandTop-screen.photoTop)<=6,`Single-screen desktop grid and portrait island: ${viewport.width}x${viewport.height} ${JSON.stringify(screen)}`);
  }else assert.ok(clearance>=8,`Desktop/tablet navigation must not cover cards (${viewport.width}px, clearance ${clearance}px)`);
  await page.getByRole("button",{name:"Switch to dark mode",exact:true}).click();
  await page.locator(".bento-portrait").evaluate(e=>e.decode());
  assert.equal(await page.locator(".bento-portrait").evaluate(e=>new URL(e.currentSrc).pathname),"/portrait-light.webp");
  await context.close();
 }
 const c=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const p=await c.newPage();
 await p.goto("http://localhost:3000/");assert.equal(await p.locator(".bento-tile").count(),10);
 assert.ok(await p.locator(".bento-intro h1").evaluate(e=>getComputedStyle(e).visibility!=="hidden"&&e.getBoundingClientRect().height>0));await c.close();
 for(const [oldPath,newPath] of [["/works","/projects"],["/about","/story"],["/blog?page=2","/content?page=2"]]){const response=await fetch("http://localhost:3000"+oldPath,{redirect:"manual"});assert.equal(response.status,308);const redirected=new URL(response.headers.get("location"),"http://localhost:3000");assert.equal(redirected.pathname+redirected.search,newPath);}
 for(const path of ["/robots.txt","/sitemap.xml"])assert.equal((await fetch("http://localhost:3000"+path)).status,200);
}finally{await browser.close();}

/* iPhone regression: verify every project card encloses every action,
   including after font loading and switching theme in WebKit. */
const safari=await webkit.launch();
try {
 for(const width of [320,390,430]){
  const context=await safari.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3,reducedMotion:"reduce"});
  try {
   const page=await context.newPage();
   await page.goto("http://localhost:3000/projects");
   await page.evaluate(()=>document.fonts.ready);
   for(const theme of ["light","dark"]){
    await page.evaluate(theme=>{document.documentElement.classList.toggle("dark",theme==="dark");},theme);
    const failures=await page.locator(".archive-project").evaluateAll(cards=>cards.flatMap(card=>{
     const r=card.getBoundingClientRect(),actions=card.querySelector(".archive-actions"),a=actions.getBoundingClientRect();
     const children=[...card.children,...actions.querySelectorAll("a")];
     const invalid=children.filter(el=>{const b=el.getBoundingClientRect();return b.top<r.top-1||b.bottom>r.bottom-12||b.left<r.left-1||b.right>r.right+1;});
     return invalid.length||r.bottom-a.bottom<16? [{id:card.id,bottom:r.bottom,actionsBottom:a.bottom,invalid:invalid.map(el=>el.className)}]:[];
    }));
    assert.deepEqual(failures,[],`WebKit ${width}px ${theme}: project card content stays inside its padding`);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"WebKit project page horizontal overflow");
   }
  } finally {await context.close();}
 }
} finally {await safari.close();}

/* Exercise moving rails, route transitions and card/footer geometry on mobile WebKit. */
const mobile=await webkit.launch();
try{
 for(const width of [320,390,430]){
  const ctx=await mobile.newContext({viewport:{width,height:740},isMobile:true,hasTouch:true,deviceScaleFactor:3,reducedMotion:"no-preference"});
  try{
   const page=await ctx.newPage();
   await page.goto("http://localhost:3000/");
   await page.evaluate(()=>document.fonts.ready);
   const tracks=page.locator(".bento-hello .bento-ticker-track,.bento-about .bento-ticker-track,.bento-resources .bento-ticker-track,.bento-stack-track");
   assert.equal(await tracks.count(),5);
   const getPositions=()=>tracks.evaluateAll(els=>els.map(el=>({x:new DOMMatrix(getComputedStyle(el).transform).m41,state:getComputedStyle(el).animationPlayState,loop:getComputedStyle(el).animationIterationCount,groups:[...el.children].map(e=>e.getBoundingClientRect().width)})));
   const first=await getPositions();await page.waitForTimeout(300);const second=await getPositions();
   for(let i=0;i<first.length;i++){
    assert.equal(second[i].state,"running");
    assert.equal(second[i].loop,"infinite");
    assert.ok(Math.abs(second[i].x-first[i].x)>.1,"Marquee moves on WebKit");
    assert.ok(Math.abs(second[i].groups[0]-second[i].groups[1])<1,"Equal loop groups");
   }
   for(const [selector,path] of [[".bento-tools","/tools"],[".bento-resources","/resources"],[".bento-about","/story"],[".bento-works","/projects"],[".bento-journal","/content"]]){
    await page.goto("http://localhost:3000/");
    await page.locator(selector).click();
    await page.waitForURL("**"+path);
    await page.waitForFunction(()=>window.scrollY<2);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(300);
    const problems=await page.locator(".archive-hero-grid>.archive-card,.archive-footer-bottom").evaluateAll(cards=>cards.flatMap(card=>{
     const r=card.getBoundingClientRect();
     return [...card.children].filter(el=>{const b=el.getBoundingClientRect();return b.top<r.top+8||b.bottom>r.bottom-8||b.left<r.left+7||b.right>r.right-7;}).map(el=>({card:card.className,child:el.className}));
    }));
    assert.deepEqual(problems,[],width+" "+path+" card geometry");
   }
  }finally{await ctx.close();}
 }
}finally{await mobile.close();}

/* Real finite motion budgets, not just reduced-motion screenshots. */
for(const engine of [chromium,webkit]){
 const motionBrowser=await engine.launch();
 try{
  const ctx=await motionBrowser.newContext({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
  const page=await ctx.newPage();
  await page.goto("http://localhost:3000/");
  await page.evaluate(()=>document.fonts.ready);
  await page.mouse.move(2,2);
  await page.locator(".bento-island-button").focus();
  await page.locator(".bento-island-button").press("Enter");
  await page.waitForFunction(()=>document.querySelector(".bento-island")?.getAttribute("data-expanded")==="true");
  const enter=await page.locator(".bento-menu").evaluate(el=>parseFloat(getComputedStyle(el).animationDuration)*1000);
  assert.ok(enter>0&&enter<300,"Menu entrance under 300ms");
  await page.waitForTimeout(190);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".bento-island").getAttribute("data-expanded"),"false");
  assert.equal(await page.locator(".bento-menu").getAttribute("inert"),"");
  const exit=await page.locator(".bento-menu").evaluate(el=>parseFloat(getComputedStyle(el).animationDuration)*1000);
  assert.ok(exit>0&&enter+exit<300,"Combined menu entry and exit under 300ms");
  await page.waitForFunction(()=>document.querySelector(".bento-menu")?.hidden===true);
  const finite=await page.evaluate(()=>[...document.querySelectorAll(".bento-tile,.bento-arrow,.bento-social,.bento-cover")].flatMap(el=>getComputedStyle(el).transitionDuration.split(",").map(s=>parseFloat(s)*1000)));
  assert.ok(finite.every(ms=>ms<300),"All card interaction durations under 300ms");
  await page.locator(".bento-works").click();
  await page.waitForURL("**/projects");
  await page.waitForFunction(()=>!document.documentElement.hasAttribute("data-portfolio-transition"));
  assert.equal(await page.locator("h1").count(),1);
  assert.ok(await page.locator(".archive-project").count()>0);
  await page.goBack();
  await page.waitForURL("http://localhost:3000/");
  assert.equal(await page.locator(".bento-tile").count(),10);
  await ctx.close();
 }finally{await motionBrowser.close();}
}
