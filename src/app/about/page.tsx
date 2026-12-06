import type { Metadata } from "next";
import Link from "next/link";
import { DATA } from "@/data/resume";
import HackathonsSection from "@/components/section/hackathons-section";
import WorkSection from "@/components/section/work-section";
export const metadata: Metadata = {title:"About",alternates:{canonical:"/about"}};
export default function About(){return <main id="main-content" className="space-y-10"><Link href="/" className="text-sm underline">← Home</Link><header className="space-y-3"><p className="font-mono text-xs text-muted-foreground">{"// my story"}</p><h1 className="text-4xl font-semibold tracking-tight">Building, learning and shipping.</h1><p className="text-muted-foreground">{DATA.summary}</p></header><section className="space-y-3"><h2 className="text-xl font-semibold">01 · Education</h2>{DATA.education.map(e=><div key={e.school}><p>{e.school}</p><p className="text-sm text-muted-foreground">{e.degree} · {e.start}–{e.end}</p></div>)}</section><section className="space-y-4"><h2 className="text-xl font-semibold">02 · Experience</h2><WorkSection/></section><section className="space-y-4"><h2 className="text-xl font-semibold">03 · Hackathons</h2><HackathonsSection/></section><Link href="/resume" className="underline">View résumé</Link></main>;}
