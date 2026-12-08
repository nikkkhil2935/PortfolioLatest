import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
import { projects } from "@/lib/projects";
import { allPosts } from "content-collections";
export default function sitemap():MetadataRoute.Sitemap {
 return ["/","/resume","/content","/projects","/story","/resources","/tools",...projects.map(p=>"/work/"+p.slug),...allPosts.map(p=>"/blog/"+p._meta.path.replace(/\.mdx$/,""))].map(path=>({url:new URL(path,DATA.url).toString()}));
}
