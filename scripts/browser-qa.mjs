import { createRequire } from "node:module";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const require=createRequire(resolve(process.env.QA_TOOLS||".","package.json"));
const {chromium}=require("playwright");
const AxeBuilder=require("@axe-core/playwright").default;
const browser=await chromium.launch();
try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const context=await browser.newContext({viewport,reducedMotion:"reduce"});
  const page=await context.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const path of ["/","/works","/about","/resources","/blog","/resume","/work/text-to-handwriting","/work/kubeguard"]){
   const r=await page.goto("http://localhost:3000"+path);
   assert.equal(r?.status(),200,path);assert.equal(await page.locator("h1").count(),1,path);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+" horizontal overflow");
  }
  await page.goto("http://localhost:3000/");
  assert.equal(await page.locator(".bento-tile").count(),10);
  for(const selector of [".bento-portrait",".bento-island-avatar"]){
   const portrait=page.locator(selector);
   await portrait.evaluate(img=>img.decode());
   const photo=await portrait.evaluate(img=>({source:new URL(img.currentSrc).pathname,width:img.naturalWidth,height:img.naturalHeight,filter:getComputedStyle(img).filter,fit:getComputedStyle(img).objectFit,opacity:getComputedStyle(img).opacity}));
   assert.deepEqual(photo,{source:"/me.png",width:768,height:1344,filter:"none",fit:"cover",opacity:"1"},selector);
  }
  assert.equal(await page.locator(".bento-photo").evaluate(e=>getComputedStyle(e).backgroundImage),"none");
  await page.getByRole("button",{name:"Open portfolio menu"}).click();
  assert.equal(await page.getByRole("navigation").getByRole("link",{name:"Works",exact:true}).count(),1);
  await page.getByRole("button",{name:"Close menu"}).click();
  await page.getByRole("button",{name:"Switch to dark mode"}).click();
  assert.equal(await page.locator(".bento-home").getAttribute("data-mode"),"dark");
  for(const selector of [".bento-portrait",".bento-island-avatar"]){
   assert.equal(await page.locator(selector).evaluate(e=>getComputedStyle(e).filter),"none",selector+" dark mode");
  }
  await page.getByRole("button",{name:"Switch to light mode"}).click();
  const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
  assert.deepEqual(result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[]);
  assert.deepEqual(errors,[]);
  await context.close();
 }
 const c=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const p=await c.newPage();
 await p.goto("http://localhost:3000/");assert.equal(await p.locator(".bento-tile").count(),10);
 assert.ok(await p.locator(".bento-intro h1").evaluate(e=>getComputedStyle(e).visibility!=="hidden"&&e.getBoundingClientRect().height>0));await c.close();
 for(const path of ["/robots.txt","/sitemap.xml"])assert.equal((await fetch("http://localhost:3000"+path)).status,200);
}finally{await browser.close();}
