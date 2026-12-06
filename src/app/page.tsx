import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import ProjectsSection from "@/components/section/projects-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ContactSection from "@/components/section/contact-section";
import { ArrowUpRight, Download } from "lucide-react";

export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  const person = {"@context":"https://schema.org","@type":"Person",name:DATA.name,url:DATA.url,jobTitle:"Software Developer",sameAs:[DATA.contact.social.GitHub.url,DATA.contact.social.LinkedIn.url]};
  return (
    <main id="main-content" className="space-y-20 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}} />
      <section id="hero" className="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
        <div className="space-y-5">
          <p className="text-sm font-medium text-muted-foreground">Software engineering · Mumbai, India</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Nikhil Patil<span className="text-muted-foreground">.</span></h1>
          <p className="max-w-xl text-xl leading-relaxed text-muted-foreground">{DATA.description}</p>
          <div className="flex flex-wrap gap-3">
            <Link className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 font-medium text-primary-foreground" href="/resume">View résumé <Download className="ml-2 size-4" aria-hidden="true" /></Link>
            <Link className="inline-flex min-h-11 items-center rounded-lg border px-4 font-medium hover:bg-muted" href="#projects">Selected work <ArrowUpRight className="ml-2 size-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <Image src={DATA.avatarUrl} alt={DATA.name} width={144} height={144} sizes="144px" preload className="size-32 rounded-2xl border object-cover sm:size-36" />
      </section>
      <section id="about" className="space-y-4 border-t pt-8">
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="max-w-3xl leading-relaxed text-muted-foreground">{DATA.summary}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[[ "2026","Engineering graduate"],["7.67/10","CGPA"],["Top 5","Coherence 2026 finalist"]].map(([value,label])=><div key={label} className="rounded-xl border p-4"><p className="text-2xl font-semibold">{value}</p><p className="text-sm text-muted-foreground">{label}</p></div>)}
        </div>
      </section>
      <ProjectsSection />
      <section id="skills" className="space-y-4 border-t pt-8">
        <h2 className="text-2xl font-semibold">Technical skills</h2>
        <div className="flex flex-wrap gap-2">{DATA.skills.map(skill=><span key={skill.name} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"><skill.icon className="size-4" />{skill.name}</span>)}</div>
      </section>
      <section id="experience" className="grid gap-8 border-t pt-8 md:grid-cols-2">
        <div className="space-y-4"><h2 className="text-2xl font-semibold">Experience</h2>{DATA.work.map(work=><article key={work.company} className="space-y-2"><h3 className="font-medium">{work.title} · {work.company}</h3><p className="text-sm text-muted-foreground">{work.start} – {work.end}</p><p className="leading-relaxed text-muted-foreground">{work.description}</p></article>)}</div>
        <div className="space-y-4"><h2 className="text-2xl font-semibold">Education</h2>{DATA.education.map(item=><article key={item.school} className="space-y-2"><h3 className="font-medium">{item.school}</h3><p className="text-muted-foreground">{item.degree}</p><p className="text-sm text-muted-foreground">{item.start} – {item.end}</p></article>)}</div>
      </section>
      <HackathonsSection />
      <section id="open-source" className="space-y-4 border-t pt-8">
        <h2 className="text-2xl font-semibold">Open source</h2><p className="text-muted-foreground">Explore my repositories and public contribution activity. Pull requests and their merge status are available directly on GitHub.</p>
        <div className="flex flex-wrap gap-3"><a className="rounded-lg border px-4 py-3 text-sm" href="https://github.com/nikkkhil2935" target="_blank" rel="noopener noreferrer">GitHub profile ↗</a><a className="rounded-lg border px-4 py-3 text-sm" href="https://github.com/mozarkai/optics-framework/pulls?q=is%3Apr+author%3Anikkkhil2935" target="_blank" rel="noopener noreferrer">Optics Framework contributions ↗</a></div>
      </section>
      <ContactSection />
    </main>
  );
}
