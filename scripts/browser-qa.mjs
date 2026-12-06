import { createRequire } from "node:module";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const require = createRequire(resolve(process.env.QA_TOOLS || ".", "package.json"));
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const browser=await chromium.launch();
try {
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const context=await browser.newContext({viewport,reducedMotion:"reduce"});
  const page=await context.newPage();
  for(const path of ["/","/blog","/resume","/work/text-to-handwriting","/work/kubeguard"]){
   const response=await page.goto("http://localhost:3000"+path);
   assert.equal(response?.status(),200,path);
   assert.equal(await page.locator("h1").count(),1,path+" H1");
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+" horizontal overflow");
  }
  await page.goto("http://localhost:3000/");
  await page.getByRole("link",{name:"Home",exact:true}).click();
  await page.getByRole("button",{name:"Toggle color theme"}).click();
  const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
  assert.deepEqual(result.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})),[],"Homepage accessibility");
  await context.close();
 }
 // Test actual visual visibility, not merely DOM existence. A blank page
 // caused by zero-opacity animation wrappers must fail this regression check.
 for(const javaScriptEnabled of [true,false]){
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3,javaScriptEnabled,reducedMotion:"no-preference"});
  const page=await context.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const response=await page.goto("http://localhost:3000/");
  assert.equal(response?.status(),200);
  for(const selector of ["#hero h1","#about h2","#work h2","#education h2","#skills h2","#projects h2","#hackathons h2","#contact h2"]){
   const locator=page.locator(selector);
   assert.equal(await locator.count(),1,selector);
   assert.ok(await locator.evaluate(node=>{
    for(let el=node;el;el=el.parentElement){
     const style=getComputedStyle(el);
     if(Number(style.opacity)===0||style.visibility==="hidden"||style.display==="none")return false;
    }
    return node.getBoundingClientRect().height>0;
   }),selector+" invisible with JavaScript="+javaScriptEnabled);
  }
  assert.deepEqual(errors,[],"Unhandled browser errors");
  await context.close();
 }
 for(const path of ["/robots.txt","/sitemap.xml"]){const res=await fetch("http://localhost:3000"+path);assert.equal(res.status,200);}
} finally {await browser.close();}
