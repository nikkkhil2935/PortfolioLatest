import { projects } from "@/lib/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const p=projects.find(item=>item.slug===slug);
 return p?{title:p.title,description:p.description.replace(/\*\*/g,""),alternates:{canonical:"/work/"+p.slug},openGraph:{title:p.title,description:p.description.replace(/\*\*/g,""),url:"/work/"+p.slug}}:{};
}
export default async function Project({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=projects.find(item=>item.slug===slug);if(!p)notFound();
 return <main id="main-content" className="max-w-3xl space-y-8"><Link href="/projects" className="underline underline-offset-4">← All projects</Link><header className="space-y-3"><p className="text-sm text-muted-foreground">{p.dates} · Project overview</p><h1 className="text-4xl font-semibold tracking-tight">{p.title}</h1><p className="text-lg leading-relaxed text-muted-foreground">{p.description.replace(/\*\*/g,"")}</p></header>{p.image&&<Image src={p.image} alt={p.title+" preview"} width={960} height={540} sizes="(max-width: 768px) 100vw, 768px" className="w-full rounded-xl border object-contain"/>}{p.technologies.length>0&&<section className="space-y-3"><h2 className="text-2xl font-semibold">Technology</h2><div className="flex flex-wrap gap-2">{p.technologies.map(t=><span key={t} className="rounded-md border px-3 py-2 text-sm">{t}</span>)}</div></section>}<div className="flex flex-wrap gap-3">{p.links.map(link=><a key={link.type+link.href} className="rounded-lg border px-4 py-3" href={link.href} target="_blank" rel="noopener noreferrer">{link.type} ↗</a>)}</div></main>;
}
