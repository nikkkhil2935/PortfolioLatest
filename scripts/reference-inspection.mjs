import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
const require = createRequire(resolve(process.env.REFERENCE_TOOLS,'package.json'));
const { chromium } = require('playwright');
await mkdir('reference-evidence',{recursive:true});
const browser=await chromium.connectOverCDP('http://127.0.0.1:9222');
const context=browser.contexts()[0];
const page=context.pages()[0];
const url='https://kartiksabale.com/';
for(const [name,viewport] of [['mobile',{width:390,height:844}],['desktop',{width:1440,height:900}]]){
 await page.setViewportSize(viewport);
 const response=name==='mobile'?await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000}):null;
 if(name==='mobile')await page.waitForTimeout(6500);
 await page.waitForTimeout(800);
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'reference-evidence/'+name+'.png',fullPage:true,animations:'disabled',timeout:15000});
 const data=await page.evaluate(()=>{
  const pick=el=>{const c=getComputedStyle(el),r=el.getBoundingClientRect();return {tag:el.tagName,id:el.id||undefined,cls:typeof el.className==='string'?el.className.slice(0,150):undefined,text:(el.innerText||'').trim().replace(/\s+/g,' ').slice(0,100),rect:[r.x,r.y,r.width,r.height].map(Math.round),font:c.fontFamily,size:c.fontSize,weight:c.fontWeight,line:c.lineHeight,color:c.color,bg:c.backgroundColor,display:c.display,position:c.position,padding:c.padding,gap:c.gap,radius:c.borderRadius,border:c.borderTop,grid:c.gridTemplateColumns}};
  return {title:document.title,url:location.href,body:pick(document.body),height:document.documentElement.scrollHeight,cards:[...document.querySelectorAll('.bento-card')].map(pick),headings:[...document.querySelectorAll('h1,h2,h3')].filter(e=>e.getBoundingClientRect().height>0).slice(0,35).map(pick),sections:[...document.querySelectorAll('header,nav,main,section,article,footer,aside')].filter(e=>e.getBoundingClientRect().height>0).slice(0,45).map(pick),top:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>30&&r.height>15&&r.y>=0&&r.y<850&&['block','flex','grid','inline-flex'].includes(getComputedStyle(e).display)}).slice(0,45).map(pick)};
 });
 await writeFile('reference-evidence/'+name+'.json',JSON.stringify(data,null,2));
 console.log('REFERENCE_LAYOUT '+name+' HTTP '+response?.status()+' '+JSON.stringify({...data,top:data.top.slice(0,20)}));
}
await browser.close();
