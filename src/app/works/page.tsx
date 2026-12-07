import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { projectGroups } from "@/data/profile-details";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {title:"Works",alternates:{canonical:"/projects"}};
const groupedTitles = new Set<string>(projectGroups.flatMap(g=>[...g.titles]));
const groups = [...projectGroups.map(g=>({name:g.name,items:projects.filter(p=>(g.titles as readonly string[]).includes(p.title))})),{name:"More projects",items:projects.filter(p=>!groupedTitles.has(p.title))}].filter(g=>g.items.length);

export default function Works() {
 return <main id="main-content" className="space-y-10"><Link href="/" className="text-sm underline">← Home</Link><header className="space-y-3"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Project archive</p><h1 className="text-4xl font-semibold tracking-tight">Selected works</h1><p className="text-muted-foreground">Independent products, team projects, academic work and business website concepts. {projects.length} projects, with source or live links where available.</p></header>
 {groups.map(group=><section className="space-y-4" key={group.name}><h2 className="text-xl font-semibold">{group.name}</h2><div className="grid gap-3 sm:grid-cols-2">{group.items.map(p=><article key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
 {p.image&&<Image src={p.image} width={640} height={360} alt={p.title+" preview"} sizes="(max-width: 640px) 100vw, 320px" className="aspect-video w-full border-b bg-muted object-contain"/>}
 <div className="flex flex-1 flex-col gap-3 p-4"><p className="text-xs text-muted-foreground">{p.dates}</p><h3 className="font-semibold leading-tight">{p.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{p.description.replace(/\*\*/g,"")}</p><div className="flex flex-wrap gap-1.5">{p.technologies.map(t=><span key={t} className="rounded-md border px-2 py-1 text-xs">{t}</span>)}</div><div className="mt-auto flex flex-wrap gap-3 pt-3 text-sm"><Link href={"/work/"+p.slug} className="inline-flex min-h-11 items-center gap-1 font-medium underline underline-offset-4">Details <ArrowUpRight size={13}/></Link>{p.links.map(l=><a key={l.type+l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4">{l.type}<ArrowUpRight size={13}/></a>)}</div></div></article>)}</div></section>)}
 </main>;
}
