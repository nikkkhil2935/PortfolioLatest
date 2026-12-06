import type { Metadata } from "next";
import Link from "next/link";
import ProjectsSection from "@/components/section/projects-section";
export const metadata: Metadata = {title:"Works",alternates:{canonical:"/works"}};
export default function Works(){return <main id="main-content" className="space-y-8"><Link href="/" className="text-sm underline">← Home</Link><h1 className="text-4xl font-semibold tracking-tight">Selected works</h1><ProjectsSection/></main>;}
